const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '..', 'service-worker.js'), 'utf8');
const languageManagerSource = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');

function prepareWorkerSandbox(sandbox) {
    sandbox.importScripts = script => {
        assert.equal(script, './language-manager.js');
        vm.runInNewContext(languageManagerSource, sandbox);
    };
    return sandbox;
}

function loadInstallHandler(failedUrls) {
    const handlers = {};
    const attempted = [];
    const cached = [];
    let skipWaitingCalls = 0;
    const cache = {
        add: async request => {
            attempted.push(request.url);
            if (failedUrls.has(request.url)) throw new Error('network or HTTP failure');
            cached.push(request.url);
        },
        addAll: async () => { throw new Error('install must not use addAll'); }
    };
    const sandbox = {
        self: {
            addEventListener: (name, handler) => { handlers[name] = handler; },
            skipWaiting: () => { skipWaitingCalls++; }
        },
        caches: { open: async () => cache },
        Request: class {
            constructor(url, options) { this.url = url; this.options = options; }
        },
        Promise
    };
    vm.runInNewContext(source, prepareWorkerSandbox(sandbox));
    return {
        sandbox,
        assets: vm.runInNewContext('ASSETS', sandbox),
        install: handlers.install,
        attempted,
        cached,
        get skipWaitingCalls() { return skipWaitingCalls; }
    };
}

test('un recurso fallido no cancela la precarga de los demás', async () => {
    const failed = new Set(['./icon.svg']);
    const worker = loadInstallHandler(failed);
    let installPromise;
    worker.install({ waitUntil: promise => { installPromise = promise; } });

    await assert.doesNotReject(installPromise);
    assert.equal(worker.attempted.length, worker.assets.length);
    assert.deepEqual(worker.attempted, Array.from(worker.assets));
    assert.equal(worker.cached.length, worker.assets.length - failed.size);
    for (const url of failed) assert.equal(worker.cached.includes(url), false);
    assert.equal(worker.skipWaitingCalls, 1);
});

test('la instalación sigue resolviendo si todos los recursos fallan', async () => {
    const initial = loadInstallHandler(new Set());
    const worker = loadInstallHandler(new Set(initial.assets));
    let installPromise;
    worker.install({ waitUntil: promise => { installPromise = promise; } });
    await assert.doesNotReject(installPromise);
    assert.equal(worker.cached.length, 0);
    assert.equal(worker.attempted.length, worker.assets.length);
});

test('precarga el popup de significado para el shell de estudio', () => {
    const worker = loadInstallHandler(new Set());
    assert.ok(worker.assets.includes('./word-meaning-popup.js'));
});

test('precarga los módulos de navegación y diccionario del shell', () => {
    const worker = loadInstallHandler(new Set());
    assert.ok(worker.assets.includes('./study-language-sheet.js'));
    assert.ok(worker.assets.includes('./learning-level-sheet.js'));
    assert.ok(worker.assets.includes('./adaptive-recommendation-view.js'));
    assert.ok(worker.assets.includes('./dictionary-view.js'));
});

test('no precarga currículos y conserva únicamente el cargador bajo demanda', () => {
    const worker = loadInstallHandler(new Set());
    assert.ok(worker.assets.includes('./curriculum-loader.js'));
    assert.equal(worker.assets.some(asset => asset.includes('/curriculum/')), false);
});

test('no precarga ilustraciones de Guardi ni manifiestos de audio', () => {
    const worker = loadInstallHandler(new Set());
    assert.equal(worker.assets.some(asset => asset.startsWith('./assets/guardi/')), false);
    assert.equal(worker.assets.includes('./icon.svg'), true);
    assert.equal(worker.assets.includes('./icon-192.png'), true);
    assert.equal(worker.assets.includes('./icon-512-any.png'), true);
    assert.equal(worker.assets.includes('./icon-512-maskable.png'), true);
});

test('no precarga manifiestos de audio ni inventarios de idiomas al instalar', () => {
    const worker = loadInstallHandler(new Set());
    assert.equal(worker.assets.includes('./audio/manifest-multilingual.json'), false);
    assert.equal(worker.assets.some(asset => asset.includes('/audio/') && (asset.endsWith('/manifest.json') || asset.endsWith('/metadata.json'))), false);
    assert.ok(worker.assets.includes('./audio-engine.js'));
});

test('la reproducción online sin inventario no cachea audio y no se bloquea si falla el cache', async () => {
    const handlers = {};
    const cacheWrites = [];
    let waitUntilCalls = 0;
    let cachePutRejects = false;
    const cache = {
        match: async () => null,
        put: async (request, response) => {
            cacheWrites.push({ url: request.url, status: response.status });
            if (cachePutRejects) throw new Error('quota or cache failure');
        }
    };
    const sandbox = {
        self: {
            addEventListener: (name, handler) => { handlers[name] = handler; },
            location: { origin: 'https://example.test' }
        },
        caches: { open: async () => cache },
        fetch: async () => new Response('audio', { status: 200, headers: { 'Content-Type': 'audio/mp3' } }),
        Response,
        Request,
        Promise,
        URL
    };
    vm.runInNewContext(source, prepareWorkerSandbox(sandbox));

    const request = new Request('https://example.test/audio/pt-BR/test.mp3');
    const event = {
        request,
        waitUntil: promise => {
            waitUntilCalls++;
            return promise;
        },
        respondWith: promise => { event.responsePromise = promise; }
    };

    handlers.fetch(event);
    assert.equal(waitUntilCalls, 1, 'waitUntil debe registrarse sincrónicamente durante el evento');
    const response = await event.responsePromise;
    assert.equal(response.status, 200);
    assert.deepEqual(cacheWrites, [], 'sin inventario SHA-256 no se crea una copia offline no verificada');

    cacheWrites.length = 0;
    cachePutRejects = true;
    handlers.fetch(event);
    assert.equal(waitUntilCalls, 2);
    const secondResponse = await event.responsePromise;
    assert.equal(secondResponse.status, 200);
    assert.deepEqual(cacheWrites, [], 'la ausencia de hash sigue evitando escrituras incluso si el cache falla');
});

test('una respuesta 206 no se guarda como archivo completo', async () => {
    const handlers = {};
    const cacheWrites = [];
    const cache = {
        match: async () => null,
        put: async (request, response) => {
            cacheWrites.push({ url: request.url, status: response.status });
        }
    };
    const sandbox = {
        self: {
            addEventListener: (name, handler) => { handlers[name] = handler; },
            location: { origin: 'https://example.test' }
        },
        caches: { open: async () => cache },
        fetch: async () => new Response('partial', { status: 206 }),
        Response,
        Request,
        Promise,
        URL
    };
    vm.runInNewContext(source, prepareWorkerSandbox(sandbox));

    const request = new Request('https://example.test/audio/pt-BR/test.mp3');
    const event = {
        request,
        waitUntil: () => {},
        respondWith: promise => { event.responsePromise = promise; }
    };

    handlers.fetch(event);
    const response = await event.responsePromise;
    assert.equal(response.status, 206);
    assert.deepEqual(cacheWrites, []);
});

test('todos los recursos locales del precache existen en el repositorio', () => {
    const worker = loadInstallHandler(new Set());
    const root = path.resolve(__dirname, '..');

    for (const asset of worker.assets) {
        if (asset === './') continue;
        const filename = path.resolve(root, asset);
        assert.ok(filename.startsWith(root + path.sep), 'el recurso debe permanecer dentro del repositorio: ' + asset);
        assert.ok(fs.existsSync(filename), 'el recurso del precache debe existir: ' + asset);
        assert.ok(fs.statSync(filename).isFile(), 'el recurso del precache debe ser un archivo: ' + asset);
    }
});


test('las muestras TTS temporales evitan todas las cachés offline de la aplicación', async () => {
    const handlers = {};
    const cacheOpens = [];
    const fetchCalls = [];
    const sandbox = {
        self: {
            addEventListener: (name, handler) => { handlers[name] = handler; },
            location: { origin: 'https://example.test' }
        },
        caches: {
            open: async name => {
                cacheOpens.push(name);
                return { match: async () => null, put: async () => {} };
            }
        },
        fetch: async (request, options) => {
            fetchCalls.push({ url: request.url, cache: options && options.cache });
            return new Response('temporary sample', { status: 200 });
        },
        Response,
        Request,
        Promise,
        URL
    };
    vm.runInNewContext(source, prepareWorkerSandbox(sandbox));

    const worker = loadInstallHandler(new Set());
    assert.equal(worker.assets.some(asset => asset.includes('audio-samples/multilingual')), false,
        'la página temporal no debe precargarse');

    for (const path of [
        '/bahasa-studio/audio-samples/multilingual/index.html',
        '/bahasa-studio/audio-samples/multilingual/audio/en/kokoro/af-bella/01.mp3',
        '/bahasa-studio/audio-samples/multilingual/audio/en/kokoro/af-bella/01-opus-32.ogg',
        '/bahasa-studio/audio-samples/multilingual/samples.json'
    ]) {
        const event = {
            request: new Request('https://example.test' + path),
            waitUntil: () => { throw new Error('la ruta temporal no debe registrar caché en waitUntil'); },
            respondWith: promise => { event.responsePromise = promise; }
        };
        handlers.fetch(event);
        const response = await event.responsePromise;
        assert.equal(response.status, 200);
    }

    assert.deepEqual(cacheOpens, [], 'ningún recurso temporal debe abrir cachés de la aplicación');
    assert.equal(fetchCalls.length, 4);
    assert.ok(fetchCalls.every(call => call.cache === 'no-store'),
        'las muestras deben consultarse online sin entrar en la caché HTTP del Service Worker');
});


test('los bloques curriculares se solicitan online y nunca entran en Cache Storage', async () => {
    const handlers = {};
    const fetchCalls = [];
    const cacheOpens = [];
    const sandbox = {
        self: {
            addEventListener: (name, handler) => { handlers[name] = handler; },
            location: { origin: 'https://example.test' }
        },
        caches: { open: async name => { cacheOpens.push(name); throw new Error('curriculum must bypass Cache Storage'); } },
        fetch: async (request, options) => {
            fetchCalls.push({ url: request.url, cache: options && options.cache });
            return new Response('curriculum block', { status: 200 });
        },
        Response, Request, Promise, URL
    };
    vm.runInNewContext(source, prepareWorkerSandbox(sandbox));

    for (const path of [
        '/bahasa-studio/languages/pt-BR/curriculum/a1/index.js',
        '/bahasa-studio/languages/de/curriculum/a1/units-01-03.js',
        '/bahasa-studio/languages/en/curriculum/b2/manifest.js'
    ]) {
        const event = {
            request: new Request('https://example.test' + path),
            waitUntil: () => { throw new Error('curriculum requests must not extend a cache lifetime'); },
            respondWith: promise => { event.responsePromise = promise; }
        };
        handlers.fetch(event);
        const response = await event.responsePromise;
        assert.equal(response.status, 200);
    }

    assert.equal(fetchCalls.length, 3);
    assert.ok(fetchCalls.every(call => call.cache === 'no-store'));
    assert.deepEqual(cacheOpens, []);
});
