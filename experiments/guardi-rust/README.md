# Guardi Rust — experimental implementation

This directory is an isolated Rust research track for Guardi. It is not the production application and is not deployed to GitHub Pages.

## Goals
- Evaluate whether Rust improves correctness, maintainability, performance, and AI-agent workflows for selected Guardi components.
- Establish explicit domain contracts before porting application behavior.
- Preserve the production application's IndexedDB v1 data and progress backup JSON v3 contracts.
- Keep the current online-first product direction: course content is fetched online; user progress and preferences remain local.
- Support multilingual identifiers and Unicode without language-specific assumptions.

## Non-goals
- Replacing or modifying the production PWA.
- Reimplementing the entire application before a measured comparison.
- Introducing accounts, a backend, or cross-device synchronization.
- Promising offline course access.
- Porting curriculum content until its current schema and licensing are explicitly reviewed.

## First vertical slice
The initial crate, `guardi-domain`, defines validated BCP-47 language identifiers and CEFR course levels. It is deliberately small: this establishes a tested foundation without guessing at the existing curriculum schema.

## Local commands
Run from this directory:
```sh
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
```

## Browser bridge

The `guardi-wasm` crate exposes a first-pass exercise evaluator through a small WebAssembly boundary. It accepts exercise and response JSON strings and returns a compact JSON result. Current support covers `mc`, `order`, `fill`, `translate_es_id`, `translate_es_target`, and `translate_target_es`. Written-answer normalization, approved alternatives, optional words, and the production one-edit typo rule are implemented as a first-pass port and still require a shared differential fixture suite. Guided `write` activities deliberately remain unsupported because the production UI treats them as learner self-assessment rather than automatic answer comparison; `listen`, `match`, pronunciation, and semantic equivalence are not implemented. The CI workflow builds the browser package and smoke-tests its generated JavaScript binding. This is a browser-callable Rust core, not yet a complete course UI or a production integration.

## First comparison workload
The Rust and JavaScript prototypes run the same committed JSON v3 fixture through parse, structural validation, and serialization. GitHub Actions executes both on the same runner and reports median time per operation. This is a narrow codec workload, not an end-to-end app benchmark; it does not establish which full application is better. The fixture and scripts are shared with the later Blood experiment.

## Promotion rule
No Rust component is promoted into production unless it has:
1. A clearly bounded responsibility and stable interface.
2. A correctness test suite against the existing behavior/contract.
3. Reproducible performance or maintenance evidence when performance is the justification.
4. A documented integration and fallback strategy.
5. Explicit review and approval.
