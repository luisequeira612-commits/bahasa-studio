type AudioTextHashRoot = typeof globalThis & { AudioTextHash?: { hashText(text: unknown): string | null } };

(function (root: AudioTextHashRoot) {
    'use strict';
    function hashText(text: unknown): string | null {
        const normalized = String(text ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
        if (!normalized)
            return null;
        const bytes = new TextEncoder().encode(normalized);
        const bitLength = bytes.length * 8;
        const paddedLength = Math.ceil((bytes.length + 9) / 64) * 64;
        const padded = new Uint8Array(paddedLength);
        padded.set(bytes);
        padded[bytes.length] = 0x80;
        const view = new DataView(padded.buffer);
        view.setUint32(paddedLength - 8, Math.floor(bitLength / 0x100000000));
        view.setUint32(paddedLength - 4, bitLength >>> 0);
        const rotate = (value: number, amount: number): number => (value << amount) | (value >>> (32 - amount));
        let h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476, h4 = 0xc3d2e1f0;
        const words = new Uint32Array(80);
        for (let offset = 0; offset < paddedLength; offset += 64) {
            for (let i = 0; i < 16; i++)
                words[i] = view.getUint32(offset + i * 4);
            for (let i = 16; i < 80; i++)
                words[i] = rotate(words[i - 3] ^ words[i - 8] ^ words[i - 14] ^ words[i - 16], 1) >>> 0;
            let a = h0, b = h1, c = h2, d = h3, e = h4;
            for (let i = 0; i < 80; i++) {
                let f: number, k: number;
                if (i < 20) {
                    f = (b & c) | (~b & d);
                    k = 0x5a827999;
                }
                else if (i < 40) {
                    f = b ^ c ^ d;
                    k = 0x6ed9eba1;
                }
                else if (i < 60) {
                    f = (b & c) | (b & d) | (c & d);
                    k = 0x8f1bbcdc;
                }
                else {
                    f = b ^ c ^ d;
                    k = 0xca62c1d6;
                }
                const temp = (rotate(a, 5) + f + e + k + words[i]) >>> 0;
                e = d;
                d = c;
                c = rotate(b, 30) >>> 0;
                b = a;
                a = temp;
            }
            h0 = (h0 + a) >>> 0;
            h1 = (h1 + b) >>> 0;
            h2 = (h2 + c) >>> 0;
            h3 = (h3 + d) >>> 0;
            h4 = (h4 + e) >>> 0;
        }
        return [h0, h1, h2, h3, h4].map(value => value.toString(16).padStart(8, '0')).join('').slice(0, 12);
    }
    root.AudioTextHash = Object.freeze({ hashText });
})(typeof window !== 'undefined' ? window as AudioTextHashRoot : globalThis as AudioTextHashRoot);
