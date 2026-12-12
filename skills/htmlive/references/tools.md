# HTMLive MCP tools

Public MCP endpoint: `https://htmlive.app/mcp`.

There is no tool whose name is `preview_page`, `preview_template`, `update_html`, or `confirm_publish`.

## Templates

`list_templates`
- Arguments: none.
- Returns the official template catalog (`scope: "official"`, `templates: [{ id, name, description, category, source }]`) for both signed-in and anonymous callers.

`get_template`
- Argument: `template` — a name, stable id, or same-origin `/connect/templates/<id>` or `/templates/<id>` link. There is no `templateUrl` argument.
- The link only identifies the template, has no token, and does not authorize the read. Do not fetch it. Different hosts are rejected; unknown ids stop without selecting another template.
- Returns `{ id, name, description, skillMd, html }`.

## Pages

All page tools require a verified `ya_` or `yg_` token. A browser session cookie is not a token.

`create_page`
- Arguments: `html` (required, complete HTML up to 2MB), optional `title` (inserted only when `<title>` is missing).
- Returns `{ id, shareUrl, editKey, updatedAt, revision, owned }`. Keep `editKey` out of share links and chat.

`list_pages`
- Arguments: optional `limit` (default 20, max 50), optional `cursor` from a previous `next`.
- Returns `{ docs, next }` (metadata only, no HTML). Soft-deleted pages are omitted.

`get_page`
- Argument: `page` — page id or same-origin `/d/<id>` share URL.
- Returns `{ id, html, title, updatedAt, createdAt, revision, access, shared, shareUrl }`.

`update_page`
- Arguments: `page` (id or `/d/<id>` URL), `html` (required, up to 2MB), `expectedRevision` (required, from `get_page`), optional `title`.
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
