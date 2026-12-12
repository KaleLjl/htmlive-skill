# HTMLive 插件与 Skill 发布/更新手册

> 本仓库（`KaleLjl/htmlive-skill`）是所有公开 AI 客户端插件与 Skill 的统一维护仓库，所有插件均指向远程 MCP：`https://htmlive.app/mcp`。

---

## 一、目录怎么对应各家平台

| 路径 | 对应平台 | 维护方式 |
| --- | --- | --- |
| `skills/htmlive/` | `skills.sh` / `npx skills add` | **唯一 Skill 源头**，平时只改这里 |
| `claude/` | Claude Directory（Claude.ai / Cowork / Claude Code） | 插件配置改这里，`skills/` 由脚本同步 |
| `cursor/` | Cursor Marketplace | 插件配置改这里，`skills/` 由脚本同步 |
| `openai/` | ChatGPT & Codex（OpenAI Plugin Directory） | 插件配置改这里，`skills/` 由脚本同步 |
| `dist/`（已 gitignore） | 本地打包输出目录 | 存放生成的 `htmlive-openai-plugin.zip`，**不要提交进 Git** |

---

## 二、首次上架清单（每家平台只需做一次）

### 1. Claude（必须交两份并配对）
- 入口：`https://claude.ai/directory/manage`（需要付费 Claude 账号）
- **第 1 份：MCP connector**
  - Server URL：`https://htmlive.app/mcp`
  - 审核通过自动以 Community connector 上线，并获得独立工具级统计 Dashboard。
- **第 2 份：Plugin bundle**
  - Repository：`KaleLjl/htmlive-skill`
  - Plugin path：**`claude`**
  - Branch：`main`
  - 在同一组织下提交后，与第 1 份 MCP connector 配对（URL 相同不会出现重复工具）。

### 2. Cursor Marketplace
- 入口：`https://cursor.com/marketplace/publish`
- Repository：`https://github.com/KaleLjl/htmlive-skill`（根目录 `.cursor-plugin/marketplace.json` 已指向 `cursor`）。

### 3. ChatGPT & Codex（OpenAI）
- 入口：`https://platform.openai.com/plugins`（需先完成个人或企业开发者实名认证）
- 上传文件：先在本仓执行 `npm run pack:openai`，上传 **`dist/htmlive-openai-plugin.zip`**（1 个 ZIP 同时含 MCP + Skill）。
- 传完 ZIP 后在后台补齐 3 项：
  1. **域名校验**：把后台给的 token 以纯文本放到 `https://htmlive.app/.well-known/openai-apps-challenge`。
  2. **Demo 录屏链接**：在 Review details 填写审核员可直接观看的演示视频链接。
  3. **审核测试账号**：在 Review details 单独填写**免 MFA / 免验证码 / 免魔法链接**的测试账号（不可写进 ZIP）。

### 4. skills.sh
- 无需提交表单，公开仓推送后即可通过 `npx skills add KaleLjl/htmlive-skill` 安装。

---

## 三、以后改东西怎么更新（日常 SOP）

### 场景 A：修改了 Skill 或插件文案/图标

1. **改源文件**：
   - 改 Skill → 只改根 `skills/htmlive/SKILL.md`（或 `references/tools.md`）。
   - 改某家插件信息 → 改对应目录下的 `plugin.json` / `README.md`。
2. **升版本号（Claude 要求）**：
   - 只要 `claude/` 有改动，把 `claude/.claude-plugin/plugin.json`（及 `.claude-plugin/marketplace.json`）里的 `version` 加一位（如 `1.0.0` → `1.0.1`）。
   - 若改了 `cursor/` 或 `openai/`，同步升对应 `plugin.json` 的 `version`。
3. **同步并打包**：
   ```bash
   npm run pack:openai
   ```
   > 该命令会自动把根 `skills/htmlive/` 复制到 `claude/`、`cursor/`、`openai/`，并生成新的 `dist/htmlive-openai-plugin.zip`。
4. **本地校验（推荐）**：
   ```bash
   claude plugin validate ./claude
   claude plugin validate .
   ```
5. **推送到 GitHub**：
   ```bash
   git add -A && git commit -m "Update skill/plugin to v1.0.x" && git push origin main
   ```
6. **各家生效方式**：
   - **Claude / Cursor / skills.sh**：✅ 自动从 GitHub 拉取更新，无需重新填表。
   - **ChatGPT / Codex**：❌ 不会读 GitHub，需手动去 `https://platform.openai.com/plugins` 重新上传刚才生成的 `dist/htmlive-openai-plugin.zip`。

### 场景 B：只改了后端 `https://htmlive.app/mcp` 的工具（没动 Skill / 文案）

- 无需改本仓库、无需重传 OpenAI ZIP。
- OpenAI 会每天自动重新扫描 MCP Server（也可在后台点 `Rescan` 立即刷新）；Claude / Cursor 直连远程 MCP 实时生效。

---

## 四、四条避坑红线

1. **不要提交 `.zip` 文件进 Git**：Claude 扫到插件目录里的 `.zip` 会强制人工卡审；ZIP 一律留在 gitignored 的 `dist/`。
2. **不要用软链接（symlink）共享 `skills/`**：Claude 校验遇到 symlink 会直接 Block，始终用 `npm run sync` 生成实文件副本。
3. **不要混进 `.DS_Store`**：已配 `.gitignore`，`npm run sync` 也会自动过滤。
4. **不要用 Finder 右键直接压缩 `openai/`**：会多套一层目录且带入 `__MACOSX`，始终用 `npm run pack:openai`。
