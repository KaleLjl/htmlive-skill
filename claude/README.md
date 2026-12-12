# HTMLive Plugin

Edit HTML. Share it live.

This plugin connects Claude to the **HTMLive** remote MCP server (`https://htmlive.app/mcp`) and bundles the `htmlive` presentation workflow skill so you can browse official 16:9 slide templates, upload images, publish complete HTML slide decks to read-only share links, and update published presentations in place.

## What is included

- **Remote MCP Server (`htmlive`)**: Streamable HTTP endpoint at `https://htmlive.app/mcp` with OAuth sign-in and interactive MCP Apps views for browsing templates (`list_templates`) and managing published decks (`list_pages`).
- **Presentation Workflow Skill (`skills/htmlive/`)**: Guides Claude through picking an official 16:9 slide template, asking the template's upfront questions, uploading images without base64 payloads, publishing via `create_page`, and safely updating existing decks with optimistic revision checks (`update_page`).

## Capabilities

- **Browse official slide templates**: Call `list_templates` to explore 16:9 presentation templates (pitch decks, product demos, keynotes, reviews, and talks), and `get_template` to load a template's writing guide and complete HTML.
- **Publish shareable HTML presentations**: Call `create_page` to publish a complete HTML slide deck (up to 2 MB) to a public, read-only, sandboxed share link (`/d/<id>`).
- **Manage & revise decks**: Call `list_pages`, `get_page`, and `update_page` to inspect and revise decks owned by your signed-in account while keeping the same share URL.
- **Upload images**: Use `prepare_image_upload` (for shell/HTTP environments) or `request_image_upload` + `get_image_upload` (for chat-only clients) to attach PNG, JPEG, WebP, GIF, or AVIF images (up to 5 MB each).

## Setup & Authentication

1. Install this plugin from the Claude directory (Claude.ai, Cowork, or Claude Code), or in Claude Code run:

```text
/plugin install htmlive --marketplace KaleLjl/htmlive-skill
```

2. When prompted, authorize the `htmlive` MCP connector via OAuth at `https://htmlive.app`.
3. Ask Claude to browse HTMLive slide templates, turn your brief into a shareable HTML presentation, or update one of your published decks.

## Privacy & Links

- Website: https://htmlive.app
- Documentation & Support: https://htmlive.app/docs
- Privacy Policy: https://htmlive.app/privacy
- Terms of Service: https://htmlive.app/terms
