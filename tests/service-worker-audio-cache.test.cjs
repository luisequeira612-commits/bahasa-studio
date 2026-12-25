const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { createHash, webcrypto } = require('node:crypto');
const hash = value => createHash('sha256').update(value).digest('hex');

const source = fs.readFileSync(path.join(__dirname, '..', 'service-worker.js'), 'utf8');
const languageManagerSource = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');
const CURRENT_CACHE_NAME = source.match(/const CACHE_NAME = '([^']+)'/)[1];
const ORIGIN = 'https://example.test';

class MemoryCache {
    constructor(entries = [], options = {}) {
        this.entries = new Map(entries.map(([url, response]) => [url, response.clone()]));
        this.failPut = options.failPut || false;
        this.putCalls = 0;
    }

    async match(request) {
        const url = typeof request === 'string' ? new URL(request, ORIGIN).href : request.url;
        const response = this.entries.get(url);
        return response ? response.clone() : null;
    }

    async put(request, response) {
        this.putCalls++;
        if (this.failPut) throw new Error('simulated quota failure');
        this.entries.set(request.url, response.clone());
    }

    async delete(request) {
        const url = typeof request === 'string' ? new URL(request, ORIGIN).href : request.url;
        return this.entries.delete(url);
    }

    async keys() {
        return [...this.entries.keys()].map(url => new Request(url));
    }
}

function createWorker(initialCaches = new Map(), fetchImpl = async () => new Response('network audio', {
    status: 200,
    headers: { 'Content-Type': 'audio/mpeg' }
}), currentHashes = null) {
    const handlers = {};
    const cacheStore = new Map(initialCaches);
    if (currentHashes) {
        const currentName = CURRENT_CACHE_NAME;
        if (!cacheStore.has(currentName)) cacheStore.set(currentName, new MemoryCache());
        cacheStore.get(currentName).entries.set(
            ORIGIN + '/bahasa-studio/audio/pt-BR/metadata.json',
            new Response(JSON.stringify({ audio_hashes: currentHashes }))
        );
    }
    let claimCalls = 0;
    const caches = {
        open: async name => {
            if (!cacheStore.has(name)) cacheStore.set(name, new MemoryCache());
            return cacheStore.get(name);
        },
        keys: async () => [...cacheStore.keys()],
        delete: async name => cacheStore.delete(name)
    };
    const self = {
        location: { origin: ORIGIN, href: ORIGIN + '/bahasa-studio/' },
        addEventListener: (name, handler) => { handlers[name] = handler; },
        skipWaiting: () => {},
        clients: { claim: async () => { claimCalls++; } }
    };
    const sandbox = { self, caches, fetch: fetchImpl, Response, Request, Promise, URL, crypto: webcrypto };
    sandbox.importScripts = script => {
        assert.equal(script, './language-manager.js');
        vm.runInNewContext(languageManagerSource, sandbox);
    };
    vm.runInNewContext(source, sandbox);
    return {
        handlers,
        cacheStore,
        supportedAudioLanguages: sandbox.LanguageManager.list().map(language => language.code),
        cacheLimits: {
            app: vm.runInNewContext('MAX_APP_CACHE_ENTRIES', sandbox),
            audio: vm.runInNewContext('MAX_AUDIO_CACHE_ENTRIES_PER_LANGUAGE', sandbox)
        },
        trimCache: vm.runInNewContext('trimCache', sandbox),
        putBoundedCache: vm.runInNewContext('putBoundedCache', sandbox),
        get claimCalls() { return claimCalls; }
    };
}

function audioUrl(id, language = 'pt-BR') {
    return `${ORIGIN}/bahasa-studio/audio/${language}/${id}.mp3`;
}

test('las cachés locales tienen límites de 100 entradas por espacio', async () => {
    const worker = createWorker();
    assert.equal(worker.cacheLimits.app, 100);
    assert.equal(worker.cacheLimits.audio, 100);
    const appCache = new MemoryCache();
    for (let index = 0; index < worker.cacheLimits.app + 2; index++) {
        await appCache.put(new Request(ORIGIN + '/app-resource/' + index), new Response(String(index)));
    }
    await worker.trimCache(appCache, worker.cacheLimits.app);
    const appKeys = await appCache.keys();
    assert.equal(appKeys.length, worker.cacheLimits.app);
    assert.equal(await appCache.match(ORIGIN + '/app-resource/0'), null);
    assert.ok(await appCache.match(ORIGIN + '/app-resource/2'));

    const audioCache = new MemoryCache();
    for (let index = 0; index < worker.cacheLimits.audio + 2; index++) {
        const id = index.toString(16).padStart(12, '0');
        await audioCache.put(new Request(audioUrl(id)), new Response('clip ' + index));
    }
    await worker.trimCache(audioCache, worker.cacheLimits.audio);
    assert.equal((await audioCache.keys()).length, worker.cacheLimits.audio);
    assert.equal(await audioCache.match(audioUrl('000000000000')), null);
});

test('actualizar un recurso lo mueve al final antes de aplicar el límite FIFO', async () => {
    const worker = createWorker();
    const cache = new MemoryCache();
    const requests = [0, 1, 2].map(index => new Request(ORIGIN + '/resource/' + index));
    for (const request of requests) await cache.put(request, new Response('old'));
    assert.equal(await worker.putBoundedCache(cache, requests[0], new Response('refreshed'), 3), true);
    const keys = await cache.keys();
    assert.deepEqual(keys.map(request => new URL(request.url).pathname), [
        '/resource/1', '/resource/2', '/resource/0'
    ]);
    assert.equal(await (await cache.match(requests[0])).text(), 'refreshed');
});

test('si falla la actualización por cuota, conserva la respuesta cacheada anterior', async () => {
    const request = new Request(ORIGIN + '/resource/previous');
    const cache = new MemoryCache([[request.url, new Response('previous bytes')]]);
    const originalPut = cache.put.bind(cache);
    let failOnce = true;
    cache.put = async (key, response) => {
        if (failOnce) {
            failOnce = false;
            throw new Error('simulated one-time quota failure');
        }
        return originalPut(key, response);
    };
    const worker = createWorker();
    assert.equal(await worker.putBoundedCache(cache, request, new Response('replacement bytes'), 3), false);
    assert.equal(await (await cache.match(request)).text(), 'previous bytes');
});

test('el Service Worker deriva los idiomas de audio del catálogo central', () => {
    const worker = createWorker();
    assert.deepEqual(Array.from(worker.supportedAudioLanguages), ['pt-BR', 'en', 'it', 'fr', 'de', 'nl', 'ru', 'ja', 'ko']);
    assert.ok(worker.supportedAudioLanguages.includes('pt-BR'));
    assert.ok(!worker.supportedAudioLanguages.includes('xx'));
});

test('la activación elimina solo las cachés de audio de idiomas retirados', async () => {
    const retired = new MemoryCache([
        [audioUrl('0123456789ab', 'id'), new Response('retired Indonesian audio', { status: 200 })]
    ]);
    const english = new MemoryCache([
        [audioUrl('abcdef012345', 'en'), new Response('English audio', { status: 200 })]
    ]);
    const portuguese = new MemoryCache([
        [audioUrl('fedcba987654', 'pt-BR'), new Response('Portuguese audio', { status: 200 })]
    ]);
    const worker = createWorker(new Map([
        [CURRENT_CACHE_NAME, new MemoryCache()],
        ['guardi-audio-v2-id', retired],
        ['guardi-audio-v2-en', english],
        ['guardi-audio-v2-pt-BR', portuguese]
    ]));

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;

    assert.equal(worker.cacheStore.has('guardi-audio-v2-id'), false, 'retired Indonesian cache is purged');
    assert.equal(worker.cacheStore.has('guardi-audio-v2-en'), true, 'English cache is preserved');
    assert.equal(worker.cacheStore.has('guardi-audio-v2-pt-BR'), true, 'Brazilian Portuguese cache is preserved');
    assert.equal(worker.cacheStore.has(CURRENT_CACHE_NAME), true, 'the app shell cache is preserved');
    assert.equal(worker.claimCalls, 1);
});

test('no recorta una caché legacy mientras conserve clips sin hash verificable', async () => {
    const hashes = {};
    const entries = [];
    for (let index = 0; index < 101; index++) {
        const id = index.toString(16).padStart(12, '0');
        const bytes = 'legacy clip ' + index;
        entries.push([audioUrl(id), new Response(bytes, { status: 200 })]);
        if (index < 100) hashes[id] = hash(bytes);
    }
    const audioCache = new MemoryCache(entries);
    const worker = createWorker(new Map([
        [CURRENT_CACHE_NAME, new MemoryCache()],
        ['guardi-audio-v2-pt-BR', audioCache]
    ]), undefined, hashes);
    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;
    assert.equal((await audioCache.keys()).length, 101);
});

test('migra MP3 completos de todas las cachés antiguas antes de borrarlas', async () => {
    const firstId = '0123456789ab';
    const secondId = 'abcdef012345';
    const partialId = '111111111111';
    const emptyId = '222222222222';
    const firstClip = audioUrl(firstId);
    const secondClip = audioUrl(secondId);
    const partialClip = audioUrl(partialId);
    const emptyClip = audioUrl(emptyId);
    const shellUrl = `${ORIGIN}/bahasa-studio/index.html`;

    const old95 = new MemoryCache([
        [firstClip, new Response('mp3-one', { status: 200, headers: { 'Content-Type': 'audio/mpeg' } })],
        [partialClip, new Response('partial', { status: 206 })],
        [emptyClip, new Response('', { status: 200 })],
        [shellUrl, new Response('<html>old shell</html>', { status: 200 })]
    ]);
    const old94 = new MemoryCache([
        [secondClip, new Response('mp3-two', { status: 200, headers: { 'Content-Type': 'audio/mpeg' } })]
    ]);
    const current = new MemoryCache();
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.95', old95],
        ['bahasa-studio-v3.8.94', old94],
        ['guardi-audio-v1', new MemoryCache([[audioUrl('old-piper'), new Response('old Piper audio', { status: 200 })]])],
        [CURRENT_CACHE_NAME, current]
    ]), undefined, {
        [firstId]: hash('mp3-one'),
        [secondId]: hash('mp3-two'),
        [partialId]: hash('partial'),
        [emptyId]: hash('')
    });

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await assert.doesNotReject(activation);

    const audioCache = worker.cacheStore.get('guardi-audio-v2-pt-BR');
    assert.ok(await audioCache.match(new Request(firstClip)));
    assert.ok(await audioCache.match(new Request(secondClip)));
    assert.equal(await audioCache.match(new Request(partialClip)), null);
    assert.equal(await audioCache.match(new Request(emptyClip)), null);
    assert.equal(await audioCache.match(new Request(shellUrl)), null);
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.95'), false);
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.94'), false);
    assert.equal(worker.cacheStore.has('guardi-audio-v1'), false, 'old Piper cache must be discarded');
    assert.equal(await audioCache.match(new Request(audioUrl('old-piper'))), null);
    assert.equal(worker.cacheStore.has(CURRENT_CACHE_NAME), true);
    assert.equal(worker.claimCalls, 1);
});

test('si una copia falla, la activación no se bloquea y conserva las cachés antiguas', async () => {
    const clip = audioUrl('333333333333');
    const old = new MemoryCache([
        [clip, new Response('valid audio', { status: 200, headers: { 'Content-Type': 'audio/mpeg' } })]
    ]);
    const audio = new MemoryCache([], { failPut: true });
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.95', old],
        [CURRENT_CACHE_NAME, new MemoryCache()],
        ['guardi-audio-v2-pt-BR', audio]
    ]), undefined, { '333333333333': hash('valid audio') });

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await assert.doesNotReject(activation);
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.95'), true);
    assert.equal(worker.cacheStore.has('guardi-audio-v2-pt-BR'), true);
    assert.equal(worker.claimCalls, 1);
});

test('la migración es idempotente y no vuelve a escribir clips ya copiados', async () => {
    const clip = audioUrl('444444444444');
    const old = new MemoryCache([
        [clip, new Response('valid audio', { status: 200 })]
    ]);
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.95', old],
        [CURRENT_CACHE_NAME, new MemoryCache()]
    ]), undefined, { '444444444444': hash('valid audio') });

    let firstActivation;
    worker.handlers.activate({ waitUntil: promise => { firstActivation = promise; } });
    await firstActivation;
    const audioCache = worker.cacheStore.get('guardi-audio-v2-pt-BR');
    assert.equal(audioCache.putCalls, 1);

    let secondActivation;
    worker.handlers.activate({ waitUntil: promise => { secondActivation = promise; } });
    await secondActivation;
    assert.equal(audioCache.putCalls, 1);
    assert.equal(worker.claimCalls, 2);
});


test('conserva la caché legacy si falta el inventario SHA-256 del idioma', async () => {
    const id = '555555555555';
    const clip = audioUrl(id);
    const legacy = new MemoryCache([
        [clip, new Response('unverified legacy bytes', { status: 200 })]
    ]);
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.117', legacy],
        [CURRENT_CACHE_NAME, new MemoryCache()]
    ]));

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;

    const audio = worker.cacheStore.get('guardi-audio-v2-pt-BR');
    assert.equal(await audio.match(new Request(clip)), null, 'unverified bytes must not enter the current audio cache');
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.117'), true, 'the only legacy copy must be preserved');
    assert.equal(worker.claimCalls, 1, 'activation must still complete');
});


test('conserva la caché legacy si falta el hash de un clip dentro del inventario', async () => {
    const id = '666666666666';
    const clip = audioUrl(id);
    const legacy = new MemoryCache([
        [clip, new Response('clip without fingerprint', { status: 200 })]
    ]);
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.118', legacy],
        [CURRENT_CACHE_NAME, new MemoryCache()]
    ]), undefined, {});

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;

    const audio = worker.cacheStore.get('guardi-audio-v2-pt-BR');
    assert.equal(await audio.match(new Request(clip)), null, 'clip without fingerprint must not be copied');
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.118'), true, 'legacy cache must not be deleted');
    assert.equal(worker.claimCalls, 1, 'activation must still complete');
});

test('conserva un MP3 de la caché actual cuando falta su hash individual', async () => {
    const id = '777777777777';
    const knownId = '888888888888';
    const clip = audioUrl(id);
    const audio = new MemoryCache([
        [clip, new Response('cached clip without fingerprint', { status: 200 })]
    ]);
    const legacy = new MemoryCache([
        [ORIGIN + '/bahasa-studio/old-shell.html', new Response('legacy shell', { status: 200 })]
    ]);
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.119', legacy],
        [CURRENT_CACHE_NAME, new MemoryCache()],
        ['guardi-audio-v2-pt-BR', audio]
    ]), undefined, { [knownId]: hash('known clip') });

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;

    assert.ok(await audio.match(new Request(clip)), 'cached clip without a fingerprint must be preserved');
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.119'), true, 'legacy app cache must remain until migration is verifiable');
    assert.equal(worker.claimCalls, 1, 'activation must still complete');
});

test('conserva una copia legacy válida si el cache actual tiene bytes no verificables y falta el inventario', async () => {
    const id = '999999999999';
    const clip = audioUrl(id);
    const currentAudio = new MemoryCache([
        [clip, new Response('corrupt current bytes', { status: 200 })]
    ]);
    const legacy = new MemoryCache([
        [clip, new Response('valid legacy bytes', { status: 200 })]
    ]);
    const app = new MemoryCache();
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.120', legacy],
        [CURRENT_CACHE_NAME, app],
        ['guardi-audio-v2-pt-BR', currentAudio]
    ]));

    let firstActivation;
    worker.handlers.activate({ waitUntil: promise => { firstActivation = promise; } });
    await firstActivation;

    assert.ok(await currentAudio.match(new Request(clip)), 'unverified current bytes remain untouched');
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.120'), true, 'legacy source must survive without an inventory');

    app.entries.set(
        ORIGIN + '/bahasa-studio/audio/pt-BR/metadata.json',
        new Response(JSON.stringify({ audio_hashes: { [id]: hash('valid legacy bytes') } }))
    );

    let secondActivation;
    worker.handlers.activate({ waitUntil: promise => { secondActivation = promise; } });
    await secondActivation;

    const restored = await currentAudio.match(new Request(clip));
    assert.ok(restored, 'verified legacy bytes replace the unverifiable current entry');
    assert.equal(await restored.text(), 'valid legacy bytes');
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.120'), false, 'legacy cache is removed only after verified recovery');
    assert.equal(worker.claimCalls, 2, 'both activations complete');
});

test('los MP3 nuevos solo se guardan cuando coinciden con el SHA-256 del inventario', async () => {
    const id = '0123456789ab';
    const worker = createWorker(new Map(), async () => new Response('network audio', {
        status: 200,
        headers: { 'Content-Type': 'audio/mpeg' }
    }), { [id]: hash('network audio') });
    const audioRequest = new Request(audioUrl(id));
    let audioLifetime;
    let audioResponse;
    worker.handlers.fetch({
        request: audioRequest,
        waitUntil: promise => { audioLifetime = promise; },
        respondWith: promise => { audioResponse = promise; }
    });
    assert.equal((await audioResponse).status, 200);
    await audioLifetime;

    const audioCache = worker.cacheStore.get('guardi-audio-v2-pt-BR');
    assert.ok(await audioCache.match(audioRequest));
    assert.equal(worker.cacheStore.has(CURRENT_CACHE_NAME), true, 'inventory metadata is read from the app cache');

    const appRequest = new Request(`${ORIGIN}/bahasa-studio/styles.css`);
    let appLifetime;
    let appResponse;
    worker.handlers.fetch({
        request: appRequest,
        waitUntil: promise => { appLifetime = promise; },
        respondWith: promise => { appResponse = promise; }
    });
    assert.equal((await appResponse).status, 200);
    await appLifetime;
    const appCache = worker.cacheStore.get(CURRENT_CACHE_NAME);
    assert.ok(await appCache.match(appRequest));
    assert.equal(await audioCache.match(appRequest), null);
});

test('la reproducción online no cachea audio si falta el inventario o su hash', async () => {
    const id = 'abcdef012345';
    const worker = createWorker();
    const request = new Request(audioUrl(id));
    let lifetime;
    let responsePromise;
    worker.handlers.fetch({
        request,
        waitUntil: promise => { lifetime = promise; },
        respondWith: promise => { responsePromise = promise; }
    });
    assert.equal((await responsePromise).status, 200, 'online playback remains available');
    await lifetime;
    const audioCache = worker.cacheStore.get('guardi-audio-v2-pt-BR');
    assert.equal(await audioCache.match(request), null, 'unverified audio must not become an offline cache entry');
});

test('el inventario de hashes se solicita bajo demanda y se guarda para reproducciones posteriores', async () => {
    const id = 'a1b2c3d4e5f6';
    const audioBytes = 'recorded clip bytes';
    const metadata = { audio_hashes: { [id]: hash(audioBytes) } };
    const calls = [];
    const worker = createWorker(new Map(), async request => {
        calls.push(request.url);
        if (request.url.endsWith('/metadata.json')) {
            return new Response(JSON.stringify(metadata), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }
        return new Response(audioBytes, {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg' }
        });
    });
    const request = new Request(audioUrl(id));
    let lifetime;
    let responsePromise;
    worker.handlers.fetch({
        request,
        waitUntil: promise => { lifetime = promise; },
        respondWith: promise => { responsePromise = promise; }
    });
    assert.equal((await responsePromise).status, 200);
    await lifetime;
    assert.deepEqual(calls, [
        ORIGIN + '/bahasa-studio/audio/pt-BR/metadata.json',
        request.url
    ]);
    const appCache = worker.cacheStore.get(CURRENT_CACHE_NAME);
    assert.ok(await appCache.match(new Request(ORIGIN + '/bahasa-studio/audio/pt-BR/metadata.json')));
    const audioCache = worker.cacheStore.get('guardi-audio-v2-pt-BR');
    assert.ok(await audioCache.match(request));
});

test('la reproducción rechaza bytes de audio cuyo SHA-256 no coincide', async () => {
    const id = 'fedcba987654';
    const worker = createWorker(new Map(), async () => new Response('tampered bytes', {
        status: 200,
        headers: { 'Content-Type': 'audio/mpeg' }
    }), { [id]: hash('expected bytes') });
    const request = new Request(audioUrl(id));
    let lifetime;
    let responsePromise;
    worker.handlers.fetch({
        request,
        waitUntil: promise => { lifetime = promise; },
        respondWith: promise => { responsePromise = promise; }
    });
    const response = await responsePromise;
    await lifetime;
    assert.equal(response.type, 'error');
    assert.equal(await worker.cacheStore.get('guardi-audio-v2-pt-BR').match(request), null);
});

test('invalida solo los MP3 cuyo contenido cambió y conserva los que siguen iguales al añadir IDs', async () => {
    const keepId = '0123456789ab';
    const changedId = 'abcdef012345';
    const removedId = 'fedcba987654';
    const currentHashes = {
        [keepId]: hash('unchanged bytes'),
        [changedId]: hash('new bytes'),
        '998877665544': hash('newly added clip')
    };
    const audio = new MemoryCache([
        [audioUrl(keepId), new Response('unchanged bytes', { status: 200 })],
        [audioUrl(changedId), new Response('old bytes', { status: 200 })],
        [audioUrl(removedId), new Response('removed clip', { status: 200 })]
    ]);
    const current = new MemoryCache();
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.97', new MemoryCache()],
        [CURRENT_CACHE_NAME, current],
        ['guardi-audio-v2-pt-BR', audio]
    ]), undefined, currentHashes);

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;

    assert.ok(await audio.match(new Request(audioUrl(keepId))));
    assert.equal(await audio.match(new Request(audioUrl(changedId))), null);
    assert.ok(await audio.match(new Request(audioUrl(removedId))), 'a clip without an individual hash must be preserved');
    assert.ok(worker.cacheStore.has('bahasa-studio-v3.8.97'), 'legacy app cache must remain while an audio fingerprint is missing');
});

test('migra solo clips legacy cuyos bytes coinciden con el SHA-256 actual', async () => {
    const validId = '0123456789ab';
    const staleId = 'abcdef012345';
    const currentHashes = {
        [validId]: hash('valid legacy bytes'),
        [staleId]: hash('newer bytes')
    };
    const legacy = new MemoryCache([
        [audioUrl(validId), new Response('valid legacy bytes', { status: 200 })],
        [audioUrl(staleId), new Response('stale legacy bytes', { status: 200 })]
    ]);
    const current = new MemoryCache();
    const audio = new MemoryCache();
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.97', legacy],
        [CURRENT_CACHE_NAME, current],
        ['guardi-audio-v2-pt-BR', audio]
    ]), undefined, currentHashes);

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;

    assert.ok(await audio.match(new Request(audioUrl(validId))));
    assert.equal(await audio.match(new Request(audioUrl(staleId))), null);
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.97'), false);
});

test('separa las rutas y cachés persistentes por idioma', async () => {
    const id = 'a1b2c3d4e5f6';
    const appCache = new MemoryCache([
        [ORIGIN + '/bahasa-studio/audio/pt-BR/metadata.json', new Response(JSON.stringify({
            audio_hashes: { [id]: hash('network audio') }
        }))]
    ]);
    const worker = createWorker(new Map([[CURRENT_CACHE_NAME, appCache]]), undefined, { [id]: hash('network audio') });
    appCache.entries.set(ORIGIN + '/bahasa-studio/audio/en/metadata.json', new Response(JSON.stringify({ audio_hashes: { [id]: hash('network audio') } })));
    for (const [language, id] of [['en', 'a1b2c3d4e5f6'], ['pt-BR', 'a1b2c3d4e5f6']]) {
        const request = new Request(audioUrl(id, language));
        let responsePromise;
        let lifetimePromise;
        worker.handlers.fetch({
            request,
            waitUntil: promise => { lifetimePromise = promise; },
            respondWith: promise => { responsePromise = promise; }
        });
        assert.equal((await responsePromise).status, 200);
        await lifetimePromise;
    }
    assert.ok(worker.cacheStore.has('guardi-audio-v2-en'));
    assert.ok(worker.cacheStore.has('guardi-audio-v2-pt-BR'));
    assert.ok(await worker.cacheStore.get('guardi-audio-v2-en').match(new Request(audioUrl('a1b2c3d4e5f6', 'en'))));
    assert.ok(await worker.cacheStore.get('guardi-audio-v2-pt-BR').match(new Request(audioUrl('a1b2c3d4e5f6', 'pt-BR'))));
    assert.equal(await worker.cacheStore.get('guardi-audio-v2-en').match(new Request(audioUrl('sameclip00001', 'pt-BR'))), null);
});

test('migra y valida hashes de un inventario de idioma independiente', async () => {
    const validId = '0123456789ab';
    const staleId = 'abcdef012345';
    const current = new MemoryCache([
        [ORIGIN + '/bahasa-studio/audio/pt-BR/metadata.json', new Response(JSON.stringify({
            audio_hashes: {
                [validId]: hash('pt-BR current bytes'),
                [staleId]: hash('replacement bytes')
            }
        }))]
    ]);
    const legacy = new MemoryCache([
        [audioUrl(validId, 'pt-BR'), new Response('pt-BR current bytes', { status: 200 })],
        [audioUrl(staleId, 'pt-BR'), new Response('stale pt-BR bytes', { status: 200 })]
    ]);
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.117', legacy],
        [CURRENT_CACHE_NAME, current]
    ]));

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;

    const languageCache = worker.cacheStore.get('guardi-audio-v2-pt-BR');
    assert.ok(await languageCache.match(new Request(audioUrl(validId, 'pt-BR'))));
    assert.equal(await languageCache.match(new Request(audioUrl(staleId, 'pt-BR'))), null);
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.117'), false);
});


test('preserva una copia actual válida cuando el hash SHA-256 está en mayúsculas', async () => {
    const id = '123456789abc';
    const clip = audioUrl(id);
    const audio = new MemoryCache([
        [clip, new Response('current uppercase hash bytes', { status: 200 })]
    ]);
    const worker = createWorker(new Map([
        [CURRENT_CACHE_NAME, new MemoryCache()],
        ['guardi-audio-v2-pt-BR', audio]
    ]), undefined, { [id]: hash('current uppercase hash bytes').toUpperCase() });

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;

    const preserved = await audio.match(new Request(clip));
    assert.ok(preserved, 'a valid uppercase SHA-256 must not cause the current clip to be deleted');
    assert.equal(await preserved.text(), 'current uppercase hash bytes');
});

test('migra una copia legacy válida cuando el hash SHA-256 está en mayúsculas', async () => {
    const id = 'abcdefabcdef';
    const clip = audioUrl(id);
    const legacy = new MemoryCache([
        [clip, new Response('legacy uppercase hash bytes', { status: 200 })]
    ]);
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.122', legacy],
        [CURRENT_CACHE_NAME, new MemoryCache()]
    ]), undefined, { [id]: hash('legacy uppercase hash bytes').toUpperCase() });

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;

    const audio = worker.cacheStore.get('guardi-audio-v2-pt-BR');
    const migrated = await audio.match(new Request(clip));
    assert.ok(migrated, 'a valid uppercase SHA-256 must authorize legacy migration');
    assert.equal(await migrated.text(), 'legacy uppercase hash bytes');
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.122'), false, 'legacy cache is removed only after verified migration');
});

test('un hash malformado se trata como no verificable y conserva las copias legacy', async () => {
    const id = 'abcdabcdabcd';
    const clip = audioUrl(id);
    const legacy = new MemoryCache([
        [clip, new Response('legacy audio bytes', { status: 200 })]
    ]);
    const worker = createWorker(new Map([
        ['bahasa-studio-v3.8.121', legacy],
        [CURRENT_CACHE_NAME, new MemoryCache()]
    ]), undefined, { [id]: 'sha256-incompleto' });

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;

    const audio = worker.cacheStore.get('guardi-audio-v2-pt-BR');
    assert.equal(await audio.match(new Request(clip)), null, 'malformed fingerprint must not authorize migration');
    assert.equal(worker.cacheStore.has('bahasa-studio-v3.8.121'), true, 'legacy source must survive malformed inventory data');
    assert.equal(worker.claimCalls, 1, 'activation must still complete');
});

test('un hash malformado no elimina una copia actual ni bloquea la reproducción online', async () => {
    const id = 'dcba4321dcba';
    const clip = audioUrl(id);
    const cached = new MemoryCache([
        [clip, new Response('cached bytes', { status: 200 })]
    ]);
    const worker = createWorker(new Map([
        [CURRENT_CACHE_NAME, new MemoryCache()],
        ['guardi-audio-v2-pt-BR', cached]
    ]), async () => new Response('online bytes', { status: 200 }), { [id]: 'bad-hash' });

    let activation;
    worker.handlers.activate({ waitUntil: promise => { activation = promise; } });
    await activation;
    assert.ok(await cached.match(new Request(clip)), 'unverifiable cached bytes are preserved during migration');

    const request = new Request(clip);
    let lifetime;
    let responsePromise;
    worker.handlers.fetch({
        request,
        waitUntil: promise => { lifetime = promise; },
        respondWith: promise => { responsePromise = promise; }
    });
    const response = await responsePromise;
    await lifetime;
    assert.equal(response.status, 200, 'online playback must continue when the inventory hash is malformed');
    assert.equal(await response.text(), 'online bytes');
    const preserved = await cached.match(request);
    assert.ok(preserved, 'unverified cached bytes must remain stored for later verification');
    assert.equal(await preserved.text(), 'cached bytes');
});
