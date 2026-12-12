# HTMLive — Presentation Agent Skill & Client Plugins

Edit HTML. Share it live.

Official public distribution repository for **HTMLive** presentation agent skills and AI client plugins. Build, revise, and publish HTML slide decks directly from your AI client via the remote Streamable HTTP MCP server at `https://htmlive.app/mcp`.

## Repository layout

| Path | Target | Notes |
| --- | --- | --- |
| `skills/htmlive/` | Agent Skills (`skills.sh` / `npx skills add`) | Workflow instructions and MCP tool reference |
| `claude/` | Claude Directory / Claude.ai / Cowork / Claude Code | Plugin bundle (`Plugin path: claude`) |
| `cursor/` | Cursor Marketplace | Cursor plugin (`.cursor-plugin/plugin.json` + `mcp.json` + `skills/`) |
| `openai/` | ChatGPT & Codex (OpenAI Plugin Directory) | Agent Plugins source (`plugin.json` + `mcp.json` + `skills/`) |

## Quick install

### Standalone Agent Skill

Installing the skill copies workflow instructions only; it does not connect the MCP server or sign anyone in.

```bash
npx skills add KaleLjl/htmlive-skill
```

### Claude Code

Install the plugin bundle directly from this repository:

```text
/plugin install htmlive --marketplace KaleLjl/htmlive-skill
```

Or add the remote MCP server directly:

```bash
claude mcp add --transport http htmlive https://htmlive.app/mcp
```

### Cursor

Add the remote MCP server in `~/.cursor/mcp.json`, or install the plugin from `cursor/`:

```json
{
  "mcpServers": {
    "htmlive": {
      "url": "https://htmlive.app/mcp"
    }
  }
}
```

### Codex CLI

```bash
codex mcp add htmlive --url https://htmlive.app/mcp
```

## Maintainer commands

Edit `skills/htmlive/` as the single source of truth, then sync it into each client folder (and optionally pack upload ZIPs into gitignored `dist/`):

```bash
npm run sync          # Sync skills/htmlive/ -> claude/, cursor/, openai/
npm run pack:openai   # Sync and build dist/htmlive-openai-plugin.zip for ChatGPT/Codex upload
npm run pack:all      # Sync and build ZIPs for all clients in dist/
```

## Links

- Website: https://htmlive.app
- Templates: https://htmlive.app/templates
- Connect Guide: https://htmlive.app/connect
- Documentation & Support: https://htmlive.app/docs
- Privacy Policy: https://htmlive.app/privacy
- Terms of Service: https://htmlive.app/terms
