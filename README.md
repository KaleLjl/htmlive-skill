# HTMLive — CLI, Agent Skills & Client Plugins

Edit HTML. Share it live.

Official public distribution repository for **HTMLive** (`https://htmlive.app`). Create, edit, and share live HTML presentations, reports, diagrams, and posters from either your local coding agent (**CLI + Skill**) or your chat AI client (**Remote MCP & Plugins**).

## Repository layout

| Path | Target | Notes |
| --- | --- | --- |
| `cli/` | npm (`htmlive-cli`, binary `htmlive`) | Zero-dependency Node 22+ CLI with automatic local image upload |
| `skills/htmlive-cli/` | Agent Skills (`skills.sh` / `npx skills add`) | Workflow instructions for local coding agents using the `htmlive` CLI |
| `skills/htmlive/` | Agent Skills (`skills.sh` / `npx skills add`) | Workflow instructions for MCP-connected clients |
| `claude/` | Claude Directory / Claude.ai / Cowork / Claude Code | Plugin bundle (`Plugin path: claude`) |
| `cursor/` | Cursor Marketplace | Cursor plugin (`.cursor-plugin/plugin.json` + `mcp.json` + `skills/`) |
| `openai/` | ChatGPT & Codex (OpenAI Plugin Directory) | Agent Plugins source (`plugin.json` + `mcp.json` + `skills/`) |

## Quick start

### 1. CLI + Skill (Recommended for Claude Code, Cursor, Codex, Antigravity)

Install the CLI, approve sign-in in your browser, and install the `htmlive-cli` skill in one command:

```bash
npm i -g htmlive-cli && htmlive login && htmlive skill install
```

Or install the Agent Skills via [`skills.sh`](https://skills.sh):

```bash
npx skills add KaleLjl/htmlive-skill
```

Typical local workflow:

```bash
htmlive templates --category slides
htmlive init slides ./deck.body.html --body
# Edit ./deck.body.html locally (reference local images like ./assets/chart.png)
htmlive publish ./deck.body.html --template slides --title "Q4 Review"
```

### 2. Claude Code / Claude.ai (MCP Plugin)

Install the plugin bundle directly from this repository:

```text
/plugin install htmlive --marketplace KaleLjl/htmlive-skill
```

Or add the remote MCP server directly:

```bash
claude mcp add --scope user --transport http htmlive https://htmlive.app/mcp
```

### 3. Cursor (MCP Plugin)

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

### 4. Codex CLI (MCP)

```bash
codex mcp add htmlive --url https://htmlive.app/mcp
```

## Links

- Website: https://htmlive.app
- Templates: https://htmlive.app/templates
- Connect Guide: https://htmlive.app/connect
- Documentation & Support: https://htmlive.app/docs
- Privacy Policy: https://htmlive.app/privacy
- Terms of Service: https://htmlive.app/terms
