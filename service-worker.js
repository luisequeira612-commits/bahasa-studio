/// <reference lib="webworker" />

importScripts('./language-manager.js');
/** @type {ServiceWorkerGlobalScope} */
const worker = /** @type {ServiceWorkerGlobalScope} */ (/** @type {unknown} */ (self));

const CACHE_NAME = 'bahasa-studio-v3.8.190';
// Force a worker update whenever the cache policy changes.
const AUDIO_CACHE_NAME = 'guardi-audio-v2';
const MAX_APP_CACHE_ENTRIES = 100;
const MAX_AUDIO_CACHE_ENTRIES_PER_LANGUAGE = 100;
const AUDIO_LANGUAGES = new Set(LanguageManager.list().map(({ code }) => code));
function audioLanguageFromRequest(request) {
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return null;
    const match = /\/audio\/([a-z]{2}(?:-[A-Z]{2})?)\/[^/]+\.(?:mp3|opus)$/i.exec(url.pathname);
    if (!match) return null;
    const requestedLanguage = match[1];
    // URL matching is case-insensitive; resolve to the canonical catalog code
    // so pt-BR always selects the same metadata path and cache namespace.
    return [...AUDIO_LANGUAGES].find((language) =>
        language.toLowerCase() === requestedLanguage.toLowerCase()
    ) || null;
}

function audioCacheName(language) {
    return AUDIO_CACHE_NAME + '-' + language;
}
const ASSETS = [];

const inFlightAudioFetches = new Map();

function isAudioClipRequest(request) {
    return audioLanguageFromRequest(request) !== null;
}

function withoutRangeHeader(request) {
    if (!request.headers || !request.headers.has('range')) return request;
    const headers = new Headers(request.headers);
    headers.delete('range');
    return new Request(request, { headers });
}

function fetchAudioOnce(request) {
    const key = request.url;
    let pending = inFlightAudioFetches.get(key);
    if (!pending) {
        pending = fetch(request, { cache: 'no-cache' }).finally(() => {
            inFlightAudioFetches.delete(key);
        });
        inFlightAudioFetches.set(key, pending);
    }
    return pending.then((response) => response.clone());
}

function parseByteRange(header, size) {
    if (typeof header !== 'string') return { type: 'ignore' };
    const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
    if (!match || (!match[1] && !match[2])) return { type: 'ignore' };

    if (size === 0) return { type: 'unsatisfiable' };

    if (!match[1]) {
        const suffixLength = Number(match[2]);
        if (!Number.isSafeInteger(suffixLength)) return { type: 'ignore' };
        if (suffixLength === 0) return { type: 'unsatisfiable' };
        return {
            type: 'range',
            start: Math.max(0, size - suffixLength),
            end: size - 1
        };
    }

    const start = Number(match[1]);
    if (!Number.isSafeInteger(start)) return { type: 'ignore' };
    if (start >= size) return { type: 'unsatisfiable' };

    let end = size - 1;
    if (match[2]) {
        const requestedEnd = Number(match[2]);
        if (!Number.isSafeInteger(requestedEnd)) return { type: 'ignore' };
        if (requestedEnd < start) return { type: 'ignore' };
        end = Math.min(requestedEnd, size - 1);
    }
    return { type: 'range', start, end };
}

function rangeNotSatisfiable(size, contentType) {
    const headers = new Headers({
        'Accept-Ranges': 'bytes',
        'Content-Range': `bytes */${size}`,
        'Content-Length': '0'
    });
    if (contentType) headers.set('Content-Type', contentType);
    return new Response(null, { status: 416, statusText: 'Range Not Satisfiable', headers });
}

async function createRangeResponse(response, rangeHeader, request) {
    if (!rangeHeader || !response || response.status !== 200) return response;
    const bytes = await response.clone().arrayBuffer();
    const parsed = parseByteRange(rangeHeader, bytes.byteLength);
    if (parsed.type === 'ignore') return response;
    const contentType = audioContentType(request);
    if (parsed.type === 'unsatisfiable') return rangeNotSatisfiable(bytes.byteLength, contentType);

    const partial = bytes.slice(parsed.start, parsed.end + 1);
    const headers = new Headers(response.headers);
    // Fetch exposes decoded bytes; don't forward encoding/length metadata for the
    // complete response into a newly constructed partial response.
    headers.delete('Content-Encoding');
    headers.delete('Content-Length');
    headers.delete('Content-Range');
    headers.delete('Transfer-Encoding');
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Content-Type', contentType);
    headers.set('Content-Range', `bytes ${parsed.start}-${parsed.end}/${bytes.byteLength}`);
    headers.set('Content-Length', String(partial.byteLength));
    return new Response(partial, { status: 206, statusText: 'Partial Content', headers });
}

const audioMetadataRequest = (language) => new Request(new URL('./audio/' + language + '/metadata.json', self.location.href).href);

async function trimCache(cache, maxEntries) {
    try {
        const requests = await cache.keys();
        const excess = requests.length - Math.max(0, Number(maxEntries) || 0);
        for (let index = 0; index < excess; index++) {
            await cache.delete(requests[index]);
        }
    } catch (_) {
        // Cache trimming is best-effort and must not block online playback.
    }
}

async function putBoundedCache(cache, request, response, maxEntries) {
    let previous = null;
    try {
        if (typeof cache.match === 'function') previous = await cache.match(request);
    } catch (_) {
        // A missing previous entry is fine; the network response can still be cached.
    }
    try {
        // Delete before put so a refreshed resource moves to the newest position.
        if (typeof cache.delete === 'function') {
            try { await cache.delete(request); } catch (_) {}
        }
        await cache.put(request, response.clone());
        await trimCache(cache, maxEntries);
        return true;
    } catch (_) {
        // Restore the previous response when replacing it fails (for example, quota).
        if (previous) {
            try { await cache.put(request, previous.clone()); } catch (_) {}
        }
        // Cache failure must never break online playback.
        return false;
    }
}

async function readAudioHashes(cache, language = 'pt-BR', fetchIfMissing = true) {
    try {
        const request = audioMetadataRequest(language);
        let response = await cache.match(request);
        let fetched = false;
        if ((!response || response.status !== 200) && fetchIfMissing) {
            response = await fetch(request, { cache: 'no-cache' });
            fetched = true;
        }
        if (!response || response.status !== 200) return null;
        const metadata = await response.clone().json();
        const hashes = metadata && metadata.audio_hashes;
        if (!hashes || typeof hashes !== 'object' || !Object.keys(hashes).length) return null;
        if (fetched) {
            try {
                await putBoundedCache(cache, request, response, MAX_APP_CACHE_ENTRIES);
            } catch (_) {
                // Playback must continue even if the metadata cache is full.
            }
        }
        return hashes;
    } catch (_) {
        return null;
    }
}

function isValidAudioHash(value) {
    return typeof value === 'string' && /^[a-f0-9]{64}$/i.test(value);
}

async function sha256Hex(bytes) {
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function audioClipIdFromRequest(request) {
    const match = new URL(request.url).pathname.match(/\/audio\/[a-z]{2}(?:-[A-Z]{2})?\/([a-f0-9]{12})\.(?:mp3|opus)$/i);
    return match ? match[1].toLowerCase() : null;
}

function audioContentType(request) {
    return new URL(request.url).pathname.toLowerCase().endsWith('.opus')
        ? 'audio/ogg; codecs=opus'
        : 'audio/mpeg';
}

async function normalizeAudioResponse(response, request) {
    if (!response || response.status !== 200) return response;
    const headers = Object.fromEntries(
        Array.from(response.headers.entries()).filter(([key]) => key.toLowerCase() !== 'content-type')
    );
    headers['Content-Type'] = audioContentType(request);
    return new Response(response.clone().body, {
        status: response.status,
        statusText: response.statusText,
        headers
    });
}

async function hasValidAudioHash(response, expectedHash) {
    if (!response || response.status !== 200 || !isValidAudioHash(expectedHash)) return false;
    try {
        const bytes = await response.clone().arrayBuffer();
        return bytes.byteLength > 0 && await sha256Hex(bytes) === expectedHash.toLowerCase();
    } catch (_) {
        return false;
    }
}

async function migrateLegacyAudioCache() {
    let migrationComplete = true;
    let appCache;
    let legacyNames;
    const hashesByLanguage = new Map();
    const audioCaches = new Map();

    try {
        appCache = await caches.open(CACHE_NAME);
        const keys = await caches.keys();
        legacyNames = keys.filter((name) => name.startsWith('bahasa-studio-') && name !== CACHE_NAME);
        for (const language of AUDIO_LANGUAGES) {
            const name = audioCacheName(language);
            if (!keys.includes(name)) continue;
            const audioCache = await caches.open(name);
            audioCaches.set(language, audioCache);
            hashesByLanguage.set(language, await readAudioHashes(appCache, language, false));
        }
    } catch (_) {
        return false;
    }

    // Validate every existing language cache against the matching language inventory.
    for (const [language, audioCache] of audioCaches) {
        const currentHashes = hashesByLanguage.get(language);
        if (!currentHashes) {
            // If the current cache already contains audio, keep legacy sources until
            // an inventory is available to verify (and, if needed, replace) those bytes.
            try {
                const unverifiedRequests = await audioCache.keys();
                if (unverifiedRequests.some((request) => audioLanguageFromRequest(request) === language)) {
                    migrationComplete = false;
                }
            } catch (_) {
                return false;
            }
            continue;
        }
        let cachedRequests;
        let cacheFullyVerified = true;
        try {
            cachedRequests = await audioCache.keys();
        } catch (_) {
            return false;
        }
        for (const request of cachedRequests) {
            const requestLanguage = audioLanguageFromRequest(request);
            if (requestLanguage !== language) continue;
            const match = new URL(request.url).pathname.match(/\/audio\/[a-z]{2}(?:-[A-Z]{2})?\/([a-f0-9]{12})\.(?:mp3|opus)$/i);
            if (!match) {
                cacheFullyVerified = false;
                continue;
            }
            const id = match[1].toLowerCase();
            try {
                const response = await audioCache.match(request);
                const expectedHash = currentHashes[id];
                if (!response || response.status !== 200) {
                    await audioCache.delete(request);
                    continue;
                }
                if (!isValidAudioHash(expectedHash)) {
                    // Missing or malformed fingerprints are unavailable evidence, not proof
                    // that cached bytes are corrupt. Preserve the bytes and legacy sources.
                    migrationComplete = false;
                    cacheFullyVerified = false;
                    continue;
                }
                const bytes = await response.clone().arrayBuffer();
                if (!bytes.byteLength || await sha256Hex(bytes) !== expectedHash.toLowerCase()) {
                    await audioCache.delete(request);
                }
            } catch (_) {
                migrationComplete = false;
                cacheFullyVerified = false;
            }
        }
        if (cacheFullyVerified) await trimCache(audioCache, MAX_AUDIO_CACHE_ENTRIES_PER_LANGUAGE);
    }

    for (const name of legacyNames) {
        let source;
        let requests;
        try {
            source = await caches.open(name);
            requests = await source.keys();
        } catch (_) {
            migrationComplete = false;
            continue;
        }

        for (const request of requests) {
            const language = audioLanguageFromRequest(request);
            if (!language) continue;
            try {
                let audioCache = audioCaches.get(language);
                if (!audioCache) {
                    audioCache = await caches.open(audioCacheName(language));
                    audioCaches.set(language, audioCache);
                    hashesByLanguage.set(language, await readAudioHashes(appCache, language, false));
                }
                if (await audioCache.match(request)) continue;
                const response = await source.match(request);
                if (!response || response.status !== 200) continue;
                const bytes = await response.clone().arrayBuffer();
                if (!bytes.byteLength) continue;

                const currentHashes = hashesByLanguage.get(language);
                if (!currentHashes) {
                    // Without the matching inventory, do not move an unverified clip
                    // or delete the only legacy copy during cache cleanup.
                    migrationComplete = false;
                    continue;
                }
                const match = new URL(request.url).pathname.match(/\/audio\/[a-z]{2}(?:-[A-Z]{2})?\/([a-f0-9]{12})\.(?:mp3|opus)$/i);
                const expectedHash = match ? currentHashes[match[1].toLowerCase()] : null;
                if (!isValidAudioHash(expectedHash)) {
                    // Missing or malformed fingerprints cannot verify the legacy copy.
                    // Keep the source cache until a valid inventory is available.
                    migrationComplete = false;
                    continue;
                }
                if (await sha256Hex(bytes) !== expectedHash.toLowerCase()) continue;
                if (!await putBoundedCache(audioCache, request, response, MAX_AUDIO_CACHE_ENTRIES_PER_LANGUAGE)) {
                    migrationComplete = false;
                }
            } catch (_) {
                // Keep every legacy cache if any eligible audio entry could not be copied.
                migrationComplete = false;
            }
        }
    }

    if (!migrationComplete) return false;

    // Delete old app caches only after eligible audio clips have been copied.
    for (const name of legacyNames) {
        try {
            await caches.delete(name);
        } catch (_) {
            // A failed delete is harmless; the next activation retries it.
        }
    }
    return true;
}

// No install-time prefetch: same-origin assets enter the cache only when requested.
self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', (e) => {
    e.waitUntil((async () => {
        try {
            await migrateLegacyAudioCache();
        } catch (_) {
            // Activation must remain available even if storage migration fails.
        }
        // Remove only per-language audio caches whose language is no longer supported.
        // Keep every retained language cache intact while pruning unsupported caches.
        try {
            const audioCachePrefix = AUDIO_CACHE_NAME + '-';
            const cacheNames = await caches.keys();
            for (const name of cacheNames) {
                if (!name.startsWith(audioCachePrefix)) continue;
                const language = name.slice(audioCachePrefix.length);
                if (!AUDIO_LANGUAGES.has(/** @type {GuardiLanguageCode} */ (language))) await caches.delete(name);
            }
            // Start the new voice library without reusing old unnamespaced Piper caches.
            await caches.delete(AUDIO_CACHE_NAME);
            await caches.delete('guardi-audio-v1');
        } catch (_) {
            // Retry cleanup on the next activation.
        }
        await self.clients.claim();
    })());
});

// Stale-while-revalidate. MP3 and Ogg Opus use persistent caches and byte ranges.
self.addEventListener('fetch', (e) => {
    const req = e.request;
    const requestUrl = new URL(req.url);
    if (req.method !== 'GET' || requestUrl.origin !== self.location.origin) return;
    // Temporary voice-comparison media is online-only and must never enter the app's offline cache.
    if (/\/audio-samples\/multilingual(?:\/|$)/.test(requestUrl.pathname)) {
        e.respondWith(fetch(req, { cache: 'no-store' }));
        return;
    }
    // Curriculum blocks are online-only and must never enter the app's opportunistic cache.
    if (/\/languages\/[^/]+\/curriculum\//.test(requestUrl.pathname)) {
        e.respondWith(fetch(req, { cache: 'no-store' }));
        return;
    }
    const audioLanguage = audioLanguageFromRequest(req);
    const audioRequest = audioLanguage !== null;
    const targetCacheName = audioRequest ? audioCacheName(audioLanguage) : CACHE_NAME;
    const cacheRequest = audioRequest ? withoutRangeHeader(req) : req;
    const rangeHeader = audioRequest ? req.headers.get('range') : null;

    /** @type {(value?: void | PromiseLike<void>) => void} */
    let finishCacheUpdate = () => {};
    const cacheUpdateLifetime = new Promise((resolve) => {
        finishCacheUpdate = resolve;
    });
    try {
        e.waitUntil(cacheUpdateLifetime);
    } catch (_) {
        finishCacheUpdate();
    }

    e.respondWith(
        caches.open(targetCacheName).then(async (cache) => {
            let expectedHash = null;
            if (audioRequest) {
                const clipId = audioClipIdFromRequest(cacheRequest);
                try {
                    const appCache = await caches.open(CACHE_NAME);
                    const hashes = await readAudioHashes(appCache, audioLanguage);
                    expectedHash = clipId && hashes ? hashes[clipId] : null;
                } catch (_) {
                    // Playback may continue online, but audio without an inventory
                    // fingerprint must never be trusted or persisted as offline-ready.
                }
            }

            let cached = await cache.match(cacheRequest);
            if (cached && audioRequest) {
                if (await hasValidAudioHash(cached, expectedHash)) {
                    // A cache hit is trusted only when its bytes match the active inventory.
                    cached = await normalizeAudioResponse(cached, cacheRequest);
                } else {
                    if (isValidAudioHash(expectedHash)) {
                        try { await cache.delete(cacheRequest); } catch (_) {}
                    }
                    cached = null;
                }
            }

            if (!cached && audioRequest) {
                try {
                    const keys = await caches.keys();
                    for (const name of keys) {
                        if (!name.startsWith('bahasa-studio-') || name === CACHE_NAME) continue;
                        const legacy = await caches.open(name);
                        const candidate = await legacy.match(cacheRequest);
                        if (candidate && await hasValidAudioHash(candidate, expectedHash)) {
                            cached = await normalizeAudioResponse(candidate, cacheRequest);
                            break;
                        }
                    }
                } catch (_) {
                    // Continue to network if legacy lookup is unavailable.
                }
            }

            const fetchFresh = audioRequest
                ? fetchAudioOnce(cacheRequest)
                : fetch(cacheRequest, { cache: 'no-cache' });
            const network = fetchFresh.then(async (res) => {
                if (audioRequest) {
                    res = await normalizeAudioResponse(res, cacheRequest);
                    if (res && res.status === 200 && isValidAudioHash(expectedHash)) {
                        const verified = await hasValidAudioHash(res, expectedHash);
                        if (!verified) {
                            finishCacheUpdate();
                            return null;
                        }
                        try {
                            Promise.resolve(putBoundedCache(cache, cacheRequest, res, MAX_AUDIO_CACHE_ENTRIES_PER_LANGUAGE))
                                .finally(finishCacheUpdate);
                        } catch (_) {
                            finishCacheUpdate();
                        }
                    } else if (res && res.status === 200) {
                        // Missing or malformed inventory/hash: allow online playback,
                        // but do not trust or persist the clip as available offline.
                        finishCacheUpdate();
                    } else {
                        finishCacheUpdate();
                    }
                } else if (res && res.status === 200) {
                    try {
                        Promise.resolve(putBoundedCache(cache, cacheRequest, res, MAX_APP_CACHE_ENTRIES))
                            .finally(finishCacheUpdate);
                    } catch (_) {
                        finishCacheUpdate();
                    }
                } else {
                    finishCacheUpdate();
                }
                return res;
            }).catch(() => {
                finishCacheUpdate();
                return null;
            });

            if (cached) {
                if (rangeHeader) return createRangeResponse(cached, rangeHeader, cacheRequest);
                return cached;
            }

            const res = await network;
            if (res) {
                if (rangeHeader) return createRangeResponse(res, rangeHeader, cacheRequest);
                return res;
            }
            if (req.mode === 'navigate') return cache.match('./index.html');
            return Response.error();
        }).catch((error) => {
            finishCacheUpdate();
            throw error;
        })
    );
});
