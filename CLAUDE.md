# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

- `src/index.js` is a working CLI (`npm run orchestrate -- "<objective>"`) implementing the two-model orchestration pipeline described below.
- `jobs/` contains active execution briefs; `prompts/` and `logs/` are not yet wired into the CLI code path.
- `npm test` is a placeholder (`exit 1`) — no test framework is configured.

## Architecture: two-model orchestration pipeline

`src/index.js` is a single-file CLI with no framework, server, or persistence layer. It takes a plain-language objective from argv and pipes it through two model calls in sequence:

1. **ARCHITECT (OpenAI, `chat.completions.create` with `response_format: json_object`)** — converts the raw objective into a structured execution spec: `{ objective, requirements, constraints, acceptanceCriteria, implementationInstructions }`.
2. **Zod validation** — the architect's JSON output is parsed and validated against `ExecutionSpecSchema` in `src/index.js` before it's trusted. Malformed/missing fields fail loudly with the raw model output included in the error.
3. **OPERATOR PLANNER (Anthropic, `messages.create`)** — receives the validated spec and returns a free-text implementation plan intended to be handed directly to Claude Code for execution. This output is not schema-validated (only the architect's structured JSON is).

Both stages' outputs are printed to stdout under `ARCHITECT SPEC` / `OPERATOR PLAN` headers. There is no retry logic, caching, or job/log persistence — `jobs/` and `logs/` are unused by this code path.

Model IDs are overridable via `OPENAI_MODEL` / `ANTHROPIC_MODEL` env vars (defaults: `gpt-5.6-sol` and `claude-sonnet-5` respectively, set as constants near the top of `src/index.js`).

## Commands

- `npm run orchestrate -- "<objective>"` — run the full pipeline end to end (requires real `OPENAI_API_KEY` and `ANTHROPIC_API_KEY` values in `.env`).
- `node --check src/index.js` — syntax check without running anything (no API keys needed).
- Running `node src/index.js` with no objective, or with objective but no API keys, exercises the clean-failure paths without any network calls.

## Dependencies

- `@anthropic-ai/sdk` and `openai` — one call each per orchestration run (architect + operator planner).
- `zod` — validates the architect's structured JSON output only.
- `dotenv` — loads `.env` (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, optional `OPENAI_MODEL`/`ANTHROPIC_MODEL` overrides), loaded with `{ quiet: true }` to avoid banner noise in CLI output.
- CommonJS module system (`"type": "commonjs"` in `package.json`).

## Immediate P0 hotfix

Before continuing the broader SABITINC / SABITX mission, read and execute:

`jobs/sabitinc-mobile-header-core-hotfix-2026-09-03.md`

This is a targeted Squarespace mobile composition regression. Preserve the approved art direction. Do not redesign the homepage, introduce a second animation engine, or stop at a prose plan. Inspect the real DOM and existing `sx-artdirection` implementation, create a rollback snapshot, apply the smallest mobile-only correction, capture the required 390/375 visual proof, and honor the publish gate in the job.

Claude is the primary execution operator for this hotfix. Return verified selectors, code changes, screenshots, console/overflow status, rollback location, and publish state.

## Active mission

After the P0 hotfix passes, resume the broader execution mission:

`jobs/sabitinc-sabitx-immersive-v3.md`

When asked to continue the SABITINC / SABITX build, read the P0 hotfix first if it remains open, then treat the broader mission as the authoritative execution brief.

Execution priorities:
1. Preserve the working SABITINC Squarespace V2 and improve it rather than rebuilding from scratch.
2. Finish CTA, partner, link, and social identity/feed polish.
3. Recover and canonicalize the actual SABITX.RUN runtime source.
4. Attach and verify `sabitx.run` before changing public status to LIVE.
5. Upgrade SABITX.com as the technical systems layer and connect all three surfaces.
6. Use Claude as the primary operator; report verified results, not design-only prose.

Do not stop at planning when connected tools permit execution.
