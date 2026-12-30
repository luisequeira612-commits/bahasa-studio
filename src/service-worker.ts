/// <reference lib="webworker" />

importScripts('./language-manager.js');

interface ServiceWorkerLanguageManager {
    list(): ReadonlyArray<{ code: string }>;
}

declare const LanguageManager: ServiceWorkerLanguageManager;

const worker = self as unknown as ServiceWorkerGlobalScope;

const CACHE_NAME = 'bahasa-studio-v3.8.197';
// Force a worker update whenever the cache policy changes.
const AUDIO_CACHE_NAME = 'guardi-audio-v2';
const MAX_APP_CACHE_ENTRIES = 100;
const MAX_AUDIO_CACHE_ENTRIES_PER_LANGUAGE = 100;
const AUDIO_LANGUAGES = new Set<string>(LanguageManager.list().map(({ code }) => code));
const ASSETS: readonly string[] = [];

function audioLanguageFromRequest(request: Request): string | null {
    const url = new URL(request.url);
    if (url.origin !== worker.location.origin) return null;
    const match = /\/audio\/([a-z]{2}(?:-[A-Z]{2})?)\/[^/]+\.(?:mp3|opus)$/i.exec(url.pathname);
    if (!match) return null;
    const requestedLanguage = match[1];
    return [...AUDIO_LANGUAGES].find((language) =>
        language.toLowerCase() === requestedLanguage.toLowerCase()
    ) || null;
}

function audioCacheName(language: string): string {
    return AUDIO_CACHE_NAME + '-' + language;
}

const inFlightAudioFetches = new Map<string, Promise<Response>>();

function withoutRangeHeader(request: Request): Request {
    if (!request.headers || !request.headers.has('range')) return request;
    const headers = new Headers(request.headers);
    headers.delete('range');
    return new Request(request, { headers });
}

function fetchAudioOnce(request: Request): Promise<Response> {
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

type ByteRangeResult =
    | { type: 'ignore' }
    | { type: 'unsatisfiable' }
    | { type: 'range'; start: number; end: number };

function parseByteRange(header: string | null, size: number): ByteRangeResult {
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

function rangeNotSatisfiable(size: number, contentType: string): Response {
    const headers = new Headers({
        'Accept-Ranges': 'bytes',
        'Content-Range': `bytes */${size}`,
        'Content-Length': '0'
    });
    if (contentType) headers.set('Content-Type', contentType);
    return new Response(null, { status: 416, statusText: 'Range Not Satisfiable', headers });
}

async function createRangeResponse(response: Response, rangeHeader: string, request: Request): Promise<Response> {
    if (!rangeHeader || !response || response.status !== 200) return response;
    const bytes = await response.clone().arrayBuffer();
    const parsed = parseByteRange(rangeHeader, bytes.byteLength);
    if (parsed.type === 'ignore') return response;
    const contentType = audioContentType(request);
    if (parsed.type === 'unsatisfiable') return rangeNotSatisfiable(bytes.byteLength, contentType);

    const partial = bytes.slice(parsed.start, parsed.end + 1);
    const headers = new Headers(response.headers);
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

const audioMetadataRequest = (language: string): Request =>
    new Request(new URL('./audio/' + language + '/metadata.json', worker.location.href).href);

async function trimCache(cache: Cache, maxEntries: number): Promise<void> {
    try {
        const requests = await cache.keys();
        const excess = requests.length - Math.max(0, Number(maxEntries) || 0);
        for (let index = 0; index < excess; index++) {
            await cache.delete(requests[index]);
        }
    } catch {
        // Cache trimming is best-effort and must not block online playback.
    }
}

async function putBoundedCache(cache: Cache, request: Request, response: Response, maxEntries: number): Promise<boolean> {
    let previous: Response | undefined;
    try {
        if (typeof cache.match === 'function') previous = await cache.match(request);
    } catch {
        // A missing previous entry is fine; the network response can still be cached.
    }
    try {
        if (typeof cache.delete === 'function') {
            try { await cache.delete(request); } catch {}
        }
        await cache.put(request, response.clone());
        await trimCache(cache, maxEntries);
        return true;
    } catch {
        if (previous) {
            try { await cache.put(request, previous.clone()); } catch {}
        }
        return false;
    }
}

async function readAudioHashes(cache: Cache, language = 'pt-BR', fetchIfMissing = true): Promise<Record<string, unknown> | null> {
    try {
        const request = audioMetadataRequest(language);
        let response = await cache.match(request);
        let fetched = false;
        if ((!response || response.status !== 200) && fetchIfMissing) {
            response = await fetch(request, { cache: 'no-cache' });
            fetched = true;
        }
        if (!response || response.status !== 200) return null;
        const metadata = await response.clone().json() as { audio_hashes?: unknown } | null;
        const hashes = metadata && metadata.audio_hashes;
        if (!hashes || typeof hashes !== 'object' || !Object.keys(hashes).length) return null;
        if (fetched) {
            try {
                await putBoundedCache(cache, request, response, MAX_APP_CACHE_ENTRIES);
            } catch {
                // Playback must continue even if the metadata cache is full.
            }
        }
        return hashes as Record<string, unknown>;
    } catch {
        return null;
    }
}

function isValidAudioHash(value: unknown): value is string {
    return typeof value === 'string' && /^[a-f0-9]{64}$/i.test(value);
}

async function sha256Hex(bytes: ArrayBuffer): Promise<string> {
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function audioClipIdFromRequest(request: Request): string | null {
    const match = new URL(request.url).pathname.match(/\/audio\/[a-z]{2}(?:-[A-Z]{2})?\/([a-f0-9]{12})\.(?:mp3|opus)$/i);
    return match ? match[1].toLowerCase() : null;
}

function audioContentType(request: Request): string {
    return new URL(request.url).pathname.toLowerCase().endsWith('.opus')
        ? 'audio/ogg; codecs=opus'
        : 'audio/mpeg';
}

async function normalizeAudioResponse(response: Response, request: Request): Promise<Response> {
    if (!response || response.status !== 200) return response;
    const headers: Record<string, string> = {};
    response.headers.forEach((value, key) => {
        if (key.toLowerCase() !== 'content-type') headers[key] = value;
    });
    headers['Content-Type'] = audioContentType(request);
    return new Response(response.clone().body, {
        status: response.status,
        statusText: response.statusText,
        headers
    });
}

async function hasValidAudioHash(response: Response | null | undefined, expectedHash: unknown): Promise<boolean> {
    if (!response || response.status !== 200 || !isValidAudioHash(expectedHash)) return false;
    try {
        const bytes = await response.clone().arrayBuffer();
        return bytes.byteLength > 0 && await sha256Hex(bytes) === expectedHash.toLowerCase();
    } catch {
        return false;
    }
}

async function migrateLegacyAudioCache(): Promise<boolean> {
    let migrationComplete = true;
    let appCache: Cache;
    let legacyNames: string[];
    const hashesByLanguage = new Map<string, Record<string, unknown> | null>();
    const audioCaches = new Map<string, Cache>();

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
    } catch {
        return false;
    }

    for (const [language, audioCache] of audioCaches) {
        const currentHashes = hashesByLanguage.get(language);
        if (!currentHashes) {
            try {
                const unverifiedRequests = await audioCache.keys();
                if (unverifiedRequests.some((request) => audioLanguageFromRequest(request) === language)) {
                    migrationComplete = false;
                }
            } catch {
                return false;
            }
            continue;
        }
        let cachedRequests: readonly Request[];
        let cacheFullyVerified = true;
        try {
            cachedRequests = await audioCache.keys();
        } catch {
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
                    migrationComplete = false;
                    cacheFullyVerified = false;
                    continue;
                }
                const bytes = await response.clone().arrayBuffer();
                if (!bytes.byteLength || await sha256Hex(bytes) !== expectedHash.toLowerCase()) {
                    await audioCache.delete(request);
                }
            } catch {
                migrationComplete = false;
                cacheFullyVerified = false;
            }
        }
        if (cacheFullyVerified) await trimCache(audioCache, MAX_AUDIO_CACHE_ENTRIES_PER_LANGUAGE);
    }

    for (const name of legacyNames) {
        let source: Cache;
        let requests: readonly Request[];
        try {
            source = await caches.open(name);
            requests = await source.keys();
        } catch {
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
                    migrationComplete = false;
                    continue;
                }
                const match = new URL(request.url).pathname.match(/\/audio\/[a-z]{2}(?:-[A-Z]{2})?\/([a-f0-9]{12})\.(?:mp3|opus)$/i);
                const expectedHash = match ? currentHashes[match[1].toLowerCase()] : null;
                if (!isValidAudioHash(expectedHash)) {
                    migrationComplete = false;
                    continue;
                }
                if (await sha256Hex(bytes) !== expectedHash.toLowerCase()) continue;
                if (!await putBoundedCache(audioCache, request, response, MAX_AUDIO_CACHE_ENTRIES_PER_LANGUAGE)) {
                    migrationComplete = false;
                }
            } catch {
                migrationComplete = false;
            }
        }
    }

    if (!migrationComplete) return false;

    for (const name of legacyNames) {
        try {
            await caches.delete(name);
        } catch {
            // A failed delete is harmless; the next activation retries it.
        }
    }
    return true;
}

// No install-time prefetch: same-origin assets enter the cache only when requested.
worker.addEventListener('install', () => {
    worker.skipWaiting();
});

worker.addEventListener('activate', (e: ExtendableEvent) => {
    e.waitUntil((async () => {
        try {
            await migrateLegacyAudioCache();
        } catch {
            // Activation must remain available even if storage migration fails.
        }
        try {
            const audioCachePrefix = AUDIO_CACHE_NAME + '-';
            const cacheNames = await caches.keys();
            for (const name of cacheNames) {
                if (!name.startsWith(audioCachePrefix)) continue;
                const language = name.slice(audioCachePrefix.length);
                if (!AUDIO_LANGUAGES.has(language)) await caches.delete(name);
            }
            await caches.delete(AUDIO_CACHE_NAME);
            await caches.delete('guardi-audio-v1');
        } catch {
            // Retry cleanup on the next activation.
        }
        await worker.clients.claim();
    })());
});

// Stale-while-revalidate. MP3 and Ogg Opus use persistent caches and byte ranges.
worker.addEventListener('fetch', (e: FetchEvent) => {
    const req = e.request;
    const requestUrl = new URL(req.url);
    if (req.method !== 'GET' || requestUrl.origin !== worker.location.origin) return;
    if (/\/audio-samples\/multilingual(?:\/|$)/.test(requestUrl.pathname)) {
        e.respondWith(fetch(req, { cache: 'no-store' }));
        return;
    }
    if (/\/languages\/[^/]+\/curriculum\//.test(requestUrl.pathname)) {
        e.respondWith(fetch(req, { cache: 'no-store' }));
        return;
    }
    const audioLanguage = audioLanguageFromRequest(req);
    const audioRequest = audioLanguage !== null;
    const targetCacheName = audioRequest ? audioCacheName(audioLanguage) : CACHE_NAME;
    const cacheRequest = audioRequest ? withoutRangeHeader(req) : req;
    const rangeHeader = audioRequest ? req.headers.get('range') : null;

    let finishCacheUpdate: () => void = () => {};
    const cacheUpdateLifetime = new Promise<void>((resolve) => {
        finishCacheUpdate = resolve;
    });
    try {
        e.waitUntil(cacheUpdateLifetime);
    } catch {
        finishCacheUpdate();
    }

    e.respondWith(
        caches.open(targetCacheName).then(async (cache): Promise<Response> => {
            let expectedHash: unknown = null;
            if (audioRequest) {
                const clipId = audioClipIdFromRequest(cacheRequest);
                try {
                    const appCache = await caches.open(CACHE_NAME);
                    const hashes = await readAudioHashes(appCache, audioLanguage);
                    expectedHash = clipId && hashes ? hashes[clipId] : null;
                } catch {
                    // Playback may continue online, but audio without an inventory
                    // fingerprint must never be trusted or persisted as offline-ready.
                }
            }

            let cached: Response | null | undefined = await cache.match(cacheRequest);
            if (cached && audioRequest) {
                if (await hasValidAudioHash(cached, expectedHash)) {
                    cached = await normalizeAudioResponse(cached, cacheRequest);
                } else {
                    if (isValidAudioHash(expectedHash)) {
                        try { await cache.delete(cacheRequest); } catch {}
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
                } catch {
                    // Continue to network if legacy lookup is unavailable.
                }
            }

            const fetchFresh = audioRequest
                ? fetchAudioOnce(cacheRequest)
                : fetch(cacheRequest, { cache: 'no-cache' });
            const network = fetchFresh.then(async (res): Promise<Response | null> => {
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
                        } catch {
                            finishCacheUpdate();
                        }
                    } else if (res && res.status === 200) {
                        finishCacheUpdate();
                    } else {
                        finishCacheUpdate();
                    }
                } else if (res && res.status === 200) {
                    try {
                        Promise.resolve(putBoundedCache(cache, cacheRequest, res, MAX_APP_CACHE_ENTRIES))
                            .finally(finishCacheUpdate);
                    } catch {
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
            if (req.mode === 'navigate') {
                const shell = await cache.match('./index.html');
                if (shell) return shell;
            }
            return Response.error();
        }).catch((error) => {
            finishCacheUpdate();
            throw error;
        })
    );
});
