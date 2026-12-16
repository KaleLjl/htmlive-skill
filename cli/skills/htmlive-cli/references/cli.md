# HTMLive CLI Reference

Default origin: `https://htmlive.app` (override with `--origin <url>` or `HTMLIVE_ORIGIN`).
Credentials file: `~/.config/htmlive/config.json` (or `HTMLIVE_CONFIG_DIR` / `XDG_CONFIG_HOME`, or `HTMLIVE_TOKEN` env var).

Pass `--json` to any command for machine-readable output.

## Auth

- `htmlive login [--token <yg_...>] [--origin <url>] [--name <device>] [--no-browser]`
  Starts browser device-code login (or verifies a direct `yg_`/`ya_` token) and stores credentials locally (`0600`).
- `htmlive logout`
  Removes local credentials.
- `htmlive whoami [--json]`
  Returns `{ origin, id, email, name }`.

## Templates

- `htmlive templates [query] [--category <cat>] [--use <use>] [--limit <n>] [--page <n>] [--json]`
  Searches the official template catalog. Returns `{ page, limit, total, templates }`.
- `htmlive init <template-id-or-url> [file] [--body] [--force] [--guide] [--json]`
  Writes a template to disk (`--body` writes editable `bodyHtml` only; omit `--body` for full `page.html`). Refuses to overwrite unless `--force` is passed. Returns `{ templateId, name, category, mode, file, cssVars }`.

## Pages

- `htmlive publish <file|-> [--id <id-or-url>] [--revision <n>] [--template <id>] [--body] [--title <t>] [--css <overrides>] [--no-upload-images] [--json]`
  Alias: `htmlive push`.
  - Without `--id`: creates a new page and returns `{ id, shareUrl, revision, owned, uploadedImages, lintWarnings? }`.
  - With `--id`: updates the existing page in place (same `shareUrl`, preserves sharing state). Auto-fetches current revision when `--revision` is omitted.
  - With `--template <id>`: sends `<file>` as `bodyHtml` to be wrapped in that template's `<head>` styles and `<script>`s.
  - With `--id` + `--body`: replaces `bodyHtml` while preserving the existing page's `<head>` CSS/JS shell.
  - Automatically scans local relative `<img src="...">` paths (PNG/JPEG/WebP/GIF/AVIF, <= 5 MB each, <= 30 images / 30 MB per page, no SVG), uploads via `POST /api/media`, and rewrites `src` to `/m/<id>.<ext>` before sending.
- `htmlive pull <id-or-url> [file] [--view full|body|outline] [--element <ve-N>] [--json]`
  Reads an owned page. Accepts visual-editor links like `https://htmlive.app/d/<id>?rev=<N>#ve-12` and auto-inspects `#ve-12` (flagging `staleReference` if `rev` differs from live `revision`). Writes to `[file]` when given, or prints to stdout.
- `htmlive patch <id-or-url> [--revision <n>] [--old <text> --new <text> [--replace-all]] [--element <ve-N> --outer <html|@file> | --inner <html|@file>] [--title <t>] [--css <overrides>] [--json]`
  Applies atomic text replacements, element-ID (`ve-<N>`) outer/inner HTML edits (`@file` reads content from a local file), title updates, or `:root` CSS overrides in place.
- `htmlive list [--limit <n>] [--cursor <n>] [--json]`
  Lists owned pages (`{ docs, next }`, metadata only).
- `htmlive unpublish <id-or-url> [--json]`
  Stops public sharing (`access: "disabled"`).
- `htmlive republish <id-or-url> [--json]`
  Reopens public sharing (`access: "unlisted"`).
- `htmlive delete <id-or-url> [--json]`
  Soft-deletes an owned page.

## Skill Management

- `htmlive skill install [--target <id,id|detected|all>] [--scope global|project] [--dir <path>] [-y|--yes] [--json]`
  Installs `SKILL.md` and `references/cli.md` into your chosen AI coding clients. In an interactive terminal (without `--target`/`--yes`/`--json`), shows a multi-select checklist of all supported clients with detected ones pre-selected. Supports Claude Code (`claude`), Cursor (`cursor`), OpenAI Codex (`codex`), Antigravity (`antigravity`), Gemini CLI (`gemini`), GitHub Copilot (`copilot`), Windsurf (`windsurf`), OpenCode (`opencode`), OpenClaw (`openclaw`), Cline (`cline`), Roo Code (`roo`), Trae (`trae`), Amp (`amp`), Goose (`goose`), Kiro (`kiro`), Factory Droid (`droid`), Continue (`continue`), Universal (`universal` -> `~/.agents/skills`), and Current project (`project` -> `./.agents/skills`).
- `htmlive skill targets [--scope global|project] [--json]`
  Lists every supported client ID, whether it is detected on this machine, and its skill directory.
- `htmlive skill print`
  Prints the bundled `SKILL.md`.
