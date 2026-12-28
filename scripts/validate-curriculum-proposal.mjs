import { readFile, realpath } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { validateUnitContract } from "../autonomous/verification/unit-contract-validator.mjs";
import { resolveRegularJsonInput } from "../autonomous/verification/regular-json-input.mjs";
function parseArgs(argv) {
    const args = { input: null, help: false };
    for (let index = 0; index < argv.length; index += 1) {
        const item = argv[index];
        if (item === "--help" || item === "-h")
            args.help = true;
        else if (item === "--input" && argv[index + 1])
            args.input = argv[++index];
        else
            throw new Error("Argumento desconocido o incompleto: " + item);
    }
    return args;
}
export async function validateProposalFile(inputPath, root = process.cwd()) {
    if (typeof inputPath !== "string" || !inputPath.trim() || isAbsolute(inputPath)) {
        throw new TypeError("--input debe ser una ruta relativa dentro del repositorio");
    }
    const absoluteRoot = await realpath(resolve(root));
    const unresolvedInput = resolve(absoluteRoot, inputPath);
    const lexicalPath = relative(absoluteRoot, unresolvedInput);
    if (!lexicalPath || lexicalPath === ".." ||
        lexicalPath.startsWith(".." + sep) || isAbsolute(lexicalPath)) {
        throw new Error("La ruta de propuesta debe permanecer dentro del repositorio");
    }
    const absoluteInput = await resolveRegularJsonInput(unresolvedInput, "Proposal input");
    const resolvedPath = relative(absoluteRoot, absoluteInput);
    if (!resolvedPath || resolvedPath === ".." ||
        resolvedPath.startsWith(".." + sep) || isAbsolute(resolvedPath)) {
        throw new Error("La ruta de propuesta debe permanecer dentro del repositorio");
    }
    const source = await readFile(absoluteInput, "utf8");
    if (source.length > 300000)
        throw new RangeError("El archivo de propuesta excede 300000 caracteres");
    let proposal;
    try {
        proposal = JSON.parse(source);
    }
    catch (error) {
        throw new Error("JSON de propuesta inválido: " + error.message);
    }
    return validateUnitContract(proposal);
}
async function main() {
    const args = parseArgs(process.argv.slice(2));
    if (args.help) {
        process.stdout.write("Uso: node scripts/validate-curriculum-proposal.mjs --input <ruta-relativa.json>\n");
        return;
    }
    if (!args.input)
        throw new Error("Falta --input <ruta-relativa.json>");
    const report = await validateProposalFile(args.input);
    process.stdout.write(JSON.stringify(report, null, 2) + "\n");
    if (report.summary.errors > 0)
        process.exitCode = 1;
}
const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isMain) {
    main().catch((error) => {
        process.stderr.write(JSON.stringify({
            schemaVersion: 1,
            status: "failed",
            error: String(error?.message ?? error)
        }) + "\n");
        process.exitCode = 2;
    });
}
