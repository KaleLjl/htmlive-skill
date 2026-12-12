import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLIENTS = ["claude", "cursor", "openai"];

const ZIP_TIME = 0;
const ZIP_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;
const UTF8_FLAG = 0x0800;

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function u16(view, offset, value) {
  view.setUint16(offset, value, true);
}

function u32(view, offset, value) {
  view.setUint32(offset, value, true);
}

function buildStoredZip(entries) {
  const ordered = [...entries].sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  const encoder = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;

  for (const entry of ordered) {
    if (!entry.path || entry.path.startsWith("/") || entry.path.includes("..") || entry.path.includes("\\")) {
      throw new Error(`invalid zip entry path: ${entry.path}`);
    }
    const name = encoder.encode(entry.path);
    const data = entry.bytes instanceof Uint8Array ? entry.bytes : new Uint8Array(entry.bytes);
    const checksum = crc32(data);

    const local = new Uint8Array(30 + name.length);
    const localView = new DataView(local.buffer);
    u32(localView, 0, 0x04034b50);
    u16(localView, 4, 20);
    u16(localView, 6, UTF8_FLAG);
    u16(localView, 8, 0);
    u16(localView, 10, ZIP_TIME);
    u16(localView, 12, ZIP_DATE);
    u32(localView, 14, checksum);
    u32(localView, 18, data.byteLength);
    u32(localView, 22, data.byteLength);
    u16(localView, 26, name.length);
    u16(localView, 28, 0);
    local.set(name, 30);
    parts.push(local, data);

    const cd = new Uint8Array(46 + name.length);
    const cdView = new DataView(cd.buffer);
    u32(cdView, 0, 0x02014b50);
    u16(cdView, 4, 20);
    u16(cdView, 6, 20);
    u16(cdView, 8, UTF8_FLAG);
    u16(cdView, 10, 0);
    u16(cdView, 12, ZIP_TIME);
    u16(cdView, 14, ZIP_DATE);
    u32(cdView, 16, checksum);
    u32(cdView, 20, data.byteLength);
    u32(cdView, 24, data.byteLength);
    u16(cdView, 28, name.length);
    u16(cdView, 30, 0);
    u16(cdView, 32, 0);
    u16(cdView, 34, 0);
    u16(cdView, 36, 0);
    u32(cdView, 38, 0);
    u32(cdView, 42, offset);
    cd.set(name, 46);
    central.push(cd);

    offset += local.byteLength + data.byteLength;
  }

  const centralSize = central.reduce((sum, part) => sum + part.byteLength, 0);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  u32(endView, 0, 0x06054b50);
  u16(endView, 4, 0);
  u16(endView, 6, 0);
  u16(endView, 8, ordered.length);
  u16(endView, 10, ordered.length);
  u32(endView, 12, centralSize);
  u32(endView, 16, offset);
  u16(endView, 20, 0);

  const out = new Uint8Array(offset + centralSize + end.byteLength);
  let cursor = 0;
  for (const part of [...parts, ...central, end]) {
    out.set(part, cursor);
    cursor += part.byteLength;
  }
  return out;
}

async function readTree(dir, prefix = "") {
  const dirents = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const dirent of dirents.sort((a, b) => a.name.localeCompare(b.name))) {
    if (
      dirent.name === ".DS_Store" ||
      dirent.name === "Thumbs.db" ||
      dirent.name === "desktop.ini" ||
      dirent.name.startsWith("._")
    ) {
      continue;
    }
    const abs = path.join(dir, dirent.name);
    const rel = prefix ? `${prefix}/${dirent.name}` : dirent.name;
    if (dirent.isDirectory()) {
      files.push(...(await readTree(abs, rel)));
    } else if (dirent.isFile()) {
      files.push({ path: rel, bytes: new Uint8Array(await readFile(abs)) });
    }
  }
  return files;
}

async function writeTree(outDir, entries) {
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  for (const entry of entries) {
    const dest = path.join(outDir, ...entry.path.split("/"));
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, entry.bytes);
  }
}

async function syncSkills() {
  const skillEntries = await readTree(path.join(ROOT, "skills", "htmlive"));
  for (const client of CLIENTS) {
    const dest = path.join(ROOT, client, "skills", "htmlive");
    await writeTree(dest, skillEntries);
  }
  console.log(`synced skills/htmlive (${skillEntries.length} files) -> ${CLIENTS.join(", ")}`);
}

async function packClient(client) {
  const entries = await readTree(path.join(ROOT, client));
  const zip = buildStoredZip(entries);
  const distDir = path.join(ROOT, "dist");
  await mkdir(distDir, { recursive: true });
  const zipPath = path.join(distDir, `htmlive-${client}-plugin.zip`);
  await writeFile(zipPath, zip);
  console.log(`packed ${client}: ${entries.length} files, ${zip.byteLength} bytes -> ${zipPath}`);
}

const packArg = process.argv.slice(2).find((arg) => arg.startsWith("--pack="))?.slice("--pack=".length);

await syncSkills();

if (packArg === "all") {
  for (const client of CLIENTS) await packClient(client);
} else if (packArg) {
  if (!CLIENTS.includes(packArg)) {
    throw new Error(`unknown --pack target: ${packArg} (expected one of: ${CLIENTS.join(", ")}, all)`);
  }
  await packClient(packArg);
}
