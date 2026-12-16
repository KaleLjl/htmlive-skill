# HTMLive MCP tools

Public MCP endpoint: `https://htmlive.app/mcp`.

There is no tool whose name is `preview_page`, `preview_template`, `update_html`, or `confirm_publish`.

## Templates

`list_templates`
- Arguments: optional `category` (`slides`, `reports`, `editorial`, `visuals`, `tech`, `travel`, `profile`, `all`), optional `query` (keyword search), optional `limit` (default 24, max 200), optional `page` (1-based).
- Returns compact official template summaries (`scope: "official"`, `total`, `page`, `limit`, `hasMore`, `categories`, `templates: [{ id, name, description, category, source }]`) for both signed-in and anonymous callers.

`get_template`
- Arguments: `template` — a name, stable id, or same-origin `/templates/<id>` link (there is no `templateUrl` argument); optional `view` (`"body"` default, or `"full"`).
- The link only identifies the template, has no token, and does not authorize the read. Do not fetch it. Different hosts are rejected; unknown ids stop without selecting another template.
- Default `view: "body"` returns `{ id, name, description, category, view: "body", bodyHtml, cssVars, fullBytes, bodyBytes }` (omitting bulky `<head>` CSS and `<script>` boilerplate). Pass `view: "full"` to get complete raw `html`.

## Pages

All page tools require a verified `ya_` or `yg_` token. A browser session cookie is not a token.

`create_page`
- Arguments: either `template` + `bodyHtml` (+ optional `title`, `cssOverrides`) so the server wraps `bodyHtml` in the template's `<head>` styles and `<script>`s automatically, OR complete `html` (up to 2MB) + optional `title`.
- Returns `{ id, shareUrl, editKey, updatedAt, revision, owned }`. Keep `editKey` out of share links and chat.

`list_pages`
- Arguments: optional `limit` (default 20, max 50), optional `cursor` from a previous `next`.
- Returns `{ docs, next }` (metadata only, no HTML). Soft-deleted pages are omitted.

`get_page`
- Arguments: `page` — page id or same-origin `/d/<id>` share URL (including visual-editor selection links like `/d/<id>?rev=<N>#ve-12`, which auto-inspect that element and flag `staleReference` if `rev` differs from live `revision`); optional `elementId` (visual-editor DOM element ID like `"ve-12"` to inspect just that element's `outerHtml`, attributes, ancestors, `cssVars`, and live `revision`); optional `view` (`"outline"` compact section map, `"body"` bodyHtml + cssVars without CSS/JS shell, or `"full"` default raw stored HTML; ignored when `elementId` is explicitly set).
- Returns stored content/outline/element plus `revision`, `access`, `shared`, and `shareUrl`.

`patch_page`
- Arguments: `page` (id or `/d/<id>` URL), `expectedRevision` (required integer revision), optional `elementEdits` (1–30 atomic `{ elementId, outerHtml? | innerHtml? }` DOM replacements by `ve-<N>` ID resolved at `expectedRevision`; pass `outerHtml: ""` to delete), optional `edits` (1–30 sequential `{ oldText, newText, replaceAll? }` exact-match replacements, applied atomically), optional `title`, optional `cssOverrides`.
- Fast in-place edits without resending full HTML. Preserves id, `shareUrl`, and sharing state; rejects revision conflicts.

`update_page`
- Arguments: `page` (id or `/d/<id>` URL), `expectedRevision` (required integer revision), either `bodyHtml` (replaces body while preserving existing `<head>` CSS and `<script>` shell) or complete `html` (up to 2MB), optional `cssOverrides`, optional `title`.
- Replaces HTML in place (same id and `shareUrl`), preserves sharing state, and rejects revision conflicts.

## Images

All image upload tools require a verified `ya_` or `yg_` token. Supported bitmap types: PNG, JPEG, WebP, GIF, AVIF (SVG rejected), max 5 MB each, 30 images / 30 MB per page.

`prepare_image_upload`
- Arguments: optional `count` (1–30), optional `filenames` (up to 30 strings).
- Mints single-use 10-minute `PUT` upload URLs for local-shell agents. Upload raw binary bytes with HTTP `PUT` (no Authorization header); each `PUT` returns `{ id, path, url, contentType, size }`.

`request_image_upload`
- Arguments: optional `note`, optional `maxImages` (1–30).
- Opens `/upload-media?session=...` for chat-only clients. Returns `{ status: "pending", sessionId, uploadUrl, expiresAt, maxImages, maxBytes, allowedTypes }`.
- Show `uploadUrl`, then call `get_image_upload` in the same turn.

`get_image_upload`
- Arguments: `sessionId`, optional `waitMs` (omit to use default 45s wait; do not pass `0`).
- Returns `status` (`uploaded` with `images`, `pending` with `retry: true`, `cancelled`, or `expired`) and `pushed: false`.
