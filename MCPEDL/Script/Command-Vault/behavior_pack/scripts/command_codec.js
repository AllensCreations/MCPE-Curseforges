const PREFIX = "CV1.";
const KEY = [67, 86, 33, 65, 76, 78, 83, 116, 117, 100, 105, 111];
const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const MAX_ENTRIES = 200;

function utf8Encode(str) {
  const out = [];
  for (let i = 0; i < str.length; i++) {
    let c = str.charCodeAt(i);
    if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
      const d = str.charCodeAt(i + 1);
      if (d >= 0xdc00 && d <= 0xdfff) {
        c = 0x10000 + ((c - 0xd800) << 10) + (d - 0xdc00);
        i++;
      }
    }
    if (c < 0x80) {
      out.push(c);
    } else if (c < 0x800) {
      out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    } else if (c < 0x10000) {
      out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    } else {
      out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
  }
  return out;
}

function utf8Decode(bytes) {
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i];
    let c;
    if (b < 0x80) {
      c = b;
    } else if (b >= 0xc0 && b < 0xe0) {
      c = ((b & 31) << 6) | (bytes[++i] & 63);
    } else if (b >= 0xe0 && b < 0xf0) {
      c = ((b & 15) << 12) | ((bytes[++i] & 63) << 6) | (bytes[++i] & 63);
    } else {
      c = ((b & 7) << 18) | ((bytes[++i] & 63) << 12) | ((bytes[++i] & 63) << 6) | (bytes[++i] & 63);
    }
    out += String.fromCodePoint(c);
  }
  return out;
}

function b64Encode(bytes) {
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes[i];
    const b = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const c = i + 2 < bytes.length ? bytes[i + 2] : 0;
    out += B64[a >> 2] + B64[((a & 3) << 4) | (b >> 4)];
    if (i + 1 < bytes.length) out += B64[((b & 15) << 2) | (c >> 6)];
    if (i + 2 < bytes.length) out += B64[c & 63];
  }
  return out;
}

function b64Decode(str) {
  const bytes = [];
  for (let i = 0; i < str.length; i += 4) {
    const v = [];
    for (let j = 0; j < 4 && i + j < str.length; j++) {
      const idx = B64.indexOf(str[i + j]);
      if (idx < 0) return null;
      v.push(idx);
    }
    if (v.length < 2) return null;
    bytes.push((v[0] << 2) | (v[1] >> 4));
    if (v.length > 2) bytes.push(((v[1] & 15) << 4) | (v[2] >> 2));
    if (v.length > 3) bytes.push(((v[2] & 3) << 6) | v[3]);
  }
  return bytes;
}

function checksum(bytes) {
  let h = 5381;
  for (const b of bytes) {
    h = ((h * 33) ^ b) >>> 0;
  }
  return h.toString(36);
}

function xor(bytes) {
  return bytes.map((b, i) => b ^ KEY[i % KEY.length]);
}

export function encodeCommands(commands) {
  const list = commands.map((c) => [c.label, c.command]);
  const bytes = xor(utf8Encode(JSON.stringify(list)));
  return PREFIX + b64Encode(bytes) + "." + checksum(bytes);
}

export function decodeCommands(text) {
  if (!text || typeof text !== "string") return { success: false, message: "Paste a code first." };
  const clean = text.replace(/\s+/g, "");
  if (!clean.startsWith(PREFIX)) return { success: false, message: "Not a Command Vault code." };
  const body = clean.substring(PREFIX.length);
  const dot = body.lastIndexOf(".");
  if (dot < 0) return { success: false, message: "Code is incomplete." };
  const data = body.substring(0, dot);
  const sum = body.substring(dot + 1);
  const bytes = b64Decode(data);
  if (!bytes || checksum(bytes) !== sum) {
    return { success: false, message: "Code is damaged or was cut off." };
  }
  try {
    const parsed = JSON.parse(utf8Decode(xor(bytes)));
    if (!Array.isArray(parsed)) return { success: false, message: "Code has no commands." };
    const commands = [];
    for (const entry of parsed.slice(0, MAX_ENTRIES)) {
      if (!Array.isArray(entry) || typeof entry[1] !== "string") continue;
      let cmd = entry[1].trim();
      while (cmd.startsWith("/")) cmd = cmd.substring(1).trim();
      if (!cmd) continue;
      const label = typeof entry[0] === "string" && entry[0].trim() ? entry[0].trim() : cmd;
      commands.push({ label, command: cmd });
    }
    if (commands.length === 0) return { success: false, message: "Code has no commands." };
    return { success: true, commands };
  } catch {
    return { success: false, message: "Code could not be read." };
  }
}
