const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'service-worker.js'), 'utf8');
const languageManagerSource = fs.readFileSync(path.join(__dirname, '..', 'language-manager.js'), 'utf8');

function prepareWorkerSandbox(sandbox) {
    sandbox.importScripts = script => {
        assert.equal(script, './language-manager.js');
        vm.runInNewContext(languageManagerSource, sandbox);
    };
    return sandbox;
}

function loadInstallHandler() {
    const handlers = {};
    let skipWaitingCalls = 0;
    const sandbox = {
        self: {
            addEventListener: (name, handler) => { handlers[name] = handler; },
            skipWaiting: () => { skipWaitingCalls++; }
        },
        Promise
    };
    vm.runInNewContext(source, prepareWorkerSandbox(sandbox));
    return {
        sandbox,
        assets: vm.runInNewContext('ASSETS', sandbox),
        install: handlers.install,
        get skipWaitingCalls() { return skipWaitingCalls; }
    };
}

test('la instalación no descarga recursos del shell ni contenido por adelantado', () => {
    const worker = loadInstallHandler();
    worker.install();
    assert.equal(worker.assets.length, 0);
    assert.equal(worker.skipWaitingCalls, 1);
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

    for (const pathname of [
        '/bahasa-studio/languages/pt-BR/curriculum/a1/index.js',
        '/bahasa-studio/languages/de/curriculum/a1/units-01-03.js',
        '/bahasa-studio/languages/en/curriculum/b2/manifest.js'
    ]) {
        const event = {
            request: new Request('https://example.test' + pathname),
            waitUntil: () => { throw new Error('curriculum must not extend a cache lifetime'); },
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
