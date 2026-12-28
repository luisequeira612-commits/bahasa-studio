// Declaraciones mínimas de Node para los scripts, sin añadir @types/node.
declare module 'node:fs/promises' {
    export function readFile(path: string, encoding: 'utf8'): Promise<string>;
    export function writeFile(path: string, data: string, encoding: 'utf8'): Promise<void>;
}
declare module 'node:path' {
    const path: {
        resolve(...parts: string[]): string;
        join(...parts: string[]): string;
        dirname(value: string): string;
    };
    export default path;
}
declare module 'node:vm' {
    const vm: { runInNewContext(code: string, context: object, options: { filename: string; timeout: number }): unknown };
    export default vm;
}
declare module 'node:url' {
    export function fileURLToPath(url: string): string;
}
interface ImportMeta { url: string; }
declare const process: { argv: string[]; exitCode?: number; stdout: { write(text: string): boolean } };
declare const console: { error(message: string): void };
