# HTMLive CLI (`htmlive`)

Edit HTML locally with your editor or coding agent, and publish it to a live shareable link (`https://htmlive.app/d/<id>`).

## Install

```bash
npm install -g htmlive-cli
```

Or run without installing globally:

```bash
npx htmlive-cli --help
```

## Quick Start

```bash
# 1. Sign in via browser verification code (or --token yg_...)
htmlive login

# 2. Choose your AI clients interactively (or pass --target claude,cursor,windsurf,... / --yes)
htmlive skill install

# 3. Pick an official template and scaffold a local editable file
htmlive templates --category slides
htmlive init slides ./deck.body.html --body

# 4. Edit ./deck.body.html locally (reference local images as ./assets/chart.png)
# 5. Publish — local images are uploaded and rewritten automatically
htmlive publish ./deck.body.html --template slides --title "Q4 Review"

# 6. Revise the same share link in place
htmlive publish ./deck.body.html --id <page-id> --body
```

## Key Commands

- `htmlive login` / `logout` / `whoami`
- `htmlive templates [query]` / `htmlive init <template> [file] [--body]`
- `htmlive publish <file>` (alias `push`) — create or `--id` update in place, auto-uploading local bitmap images
- `htmlive pull <id-or-url> [file]` — download full/body/outline or inspect a visual-editor `#ve-N` link
- `htmlive patch <id-or-url>` — atomic text, element (`ve-N`), title, or CSS variable updates
- `htmlive list` / `unpublish` / `republish` / `delete`
- `htmlive skill install` / `skill print`

Pass `--json` to any command for structured output.
