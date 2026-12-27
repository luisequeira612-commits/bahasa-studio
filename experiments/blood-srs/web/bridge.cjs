'use strict';

const fs = require('node:fs');

async function loadBloodSrs(wasmPath) {
  const bytes = fs.readFileSync(wasmPath);
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const exports = instance.exports;
  if (typeof exports.__wasm_call_ctors === 'function') exports.__wasm_call_ctors();
  for (const name of ['memory', 'blood_alloc', 'blood_free', 'srs_run']) {
    if (!(name in exports)) throw new Error('Blood WASM export missing: ' + name);
  }

  function call(payload, outputCapacity = 1024 * 1024) {
    const input = Buffer.from(JSON.stringify(payload), 'utf8');
    const inputPtr = exports.blood_alloc(input.length, 16) >>> 0;
    if (!inputPtr) throw new Error('Blood allocator could not reserve input bytes');
    const outputPtr = exports.blood_alloc(outputCapacity, 16) >>> 0;
    if (!outputPtr) {
      exports.blood_free(inputPtr, input.length);
      throw new Error('Blood allocator could not reserve output bytes');
    }
    try {
      new Uint8Array(exports.memory.buffer, inputPtr, input.length).set(input);
      const written = exports.srs_run(inputPtr, input.length, outputPtr, outputCapacity);
      if (written < 0) throw new Error('Blood SRS returned error code ' + written);
      const output = new Uint8Array(exports.memory.buffer, outputPtr, written);
      return JSON.parse(new TextDecoder('utf-8').decode(output));
    } finally {
      exports.blood_free(inputPtr, input.length);
      exports.blood_free(outputPtr, outputCapacity);
    }
  }

  return { call, exports };
}

module.exports = { loadBloodSrs };
