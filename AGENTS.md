# Repository Guidelines

## Project Structure & Module Organization
This repository now includes both the original research inputs and the working MVP for an AI-powered dealership CRM. The root still contains the active source material:

- `idea-1.md`
- `idea-2.md`
- `idea-3.md`

The implementation lives in:

- `docs/` for product, architecture, scope, and handoff documents
- `app/` for Next.js routes and layouts
- `src/` for components, shared libraries, server services, and demo persistence
- `database/migrations/` for the production-oriented Postgres schema

Keep new contributor-facing documents in `docs/`. Place automated tests alongside modules with a `.test.*` suffix unless a dedicated `tests/` directory becomes necessary.

## Build, Test, and Development Commands
The repository now includes a Next.js application and reproducible verification commands:

- `npm install` installs dependencies.
- `npm run dev` starts the local app at `http://localhost:3000`.
- `npm run lint` runs ESLint.
- `npm run typecheck` runs TypeScript without emitting files.
- `npm run test` runs the Vitest suite.
- `npm run build` creates a production build.
- `rg --files` still works well for quick repository inspection.

## Coding Style & Naming Conventions
Use Markdown with ATX headings (`#`, `##`, `###`), short paragraphs, and flat bullet lists. Prefer direct, operational language over marketing copy in repository docs. Match the existing naming pattern for concept files (`idea-1.md`, `idea-2.md`) or use descriptive kebab-case names for new standalone guides, for example `architecture-overview.md`.

Keep line edits focused. Avoid mixing structural rewrites with copy edits in the same change unless the reorganization is the point of the patch.

## Testing Guidelines
Use both document QA and command-based verification:

- Verify facts against the source notes before merging documentation changes.
- Check heading order, link targets, and spelling.
- Re-read changed sections for duplication and contradictions across `idea-*.md`.
- For app changes, run `npm run lint`, `npm run typecheck`, and `npm run test`.
- Run `npm run build` before handoff when changes affect routing, config, or server logic.

## Commit & Pull Request Guidelines
The Git history does not contain any commits yet, so there is no established convention to copy. Start with short, imperative commit subjects such as `Add contributor guide` or `Refine dealership workflow notes`.

Pull requests should include a clear summary, the files changed, and any open questions. For document-heavy changes, include a brief note on what was added, removed, or consolidated.
