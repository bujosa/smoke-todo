import __aeNodeHttp from "node:http";
import { EventEmitter as __AeEventEmitter } from "node:events";
import __aeNodeFs from "node:fs";
import __aeNodeZlib from "node:zlib";
import path from "node:path";
import crypto from "node:crypto";
import { AsyncLocalStorage } from "node:async_hooks";
import { fileURLToPath } from "node:url";
for (const __k of Object.keys(process.env)) {
const __old = "AETHER_" + __k.slice(8);
if (__k.startsWith("ORKALIO_") && process.env[__old] === undefined) process.env[__old] = process.env[__k];
}
function ok(value) { return { _tag: "Ok", value }; }
function err(error) { return { _tag: "Err", error }; }
function some(value) { return { _tag: "Some", value }; }
const None = { _tag: "None" };
function none() { return None; }
function Ok(value) { return ok(value); }
function Err(error) { return err(error); }
function Some(value) { return some(value); }
function __ae_is_ok(v) { return Boolean(v && v._tag === "Ok"); }
function __ae_is_err(v) { return Boolean(v && v._tag === "Err"); }
function __ae_is_some(v) { return Boolean(v && v._tag === "Some"); }
function __ae_is_none(v) { return Boolean(v && v._tag === "None"); }
class __ae$Panic extends Error {}
function __ae_unwrap(v) {
if (v && (v._tag === "Ok" || v._tag === "Some")) return v.value;
throw new __ae$Panic("unwrap failed: the value is " + __ae_show(v, true));
}
function __ae_unwrap_or(v, fallback) {
if (v && (v._tag === "Ok" || v._tag === "Some")) return v.value;
return fallback;
}
function __ae_is_empty(v) { return __ae_len(v) === 0; }
function __ae_first(arr) { return Array.isArray(arr) && arr.length > 0 ? some(arr[0]) : None; }
function __ae_last(arr) { return Array.isArray(arr) && arr.length > 0 ? some(arr[arr.length - 1]) : None; }
function __ae_map_get(m, k) {
return (m && typeof m === "object" && Object.prototype.hasOwnProperty.call(m, k)) ? some(m[k]) : None;
}
function __ae_map_has(m, k) {
return Boolean(m && typeof m === "object" && Object.prototype.hasOwnProperty.call(m, k));
}
function __ae_try(v) {
if (v && (v._tag === "Ok" || v._tag === "Some")) return v.value;
throw { __aeBail: true, v };
}
function __ae_ok_or(v, e) {
return (v && v._tag === "Some") ? ok(v.value) : err(e);
}
function __ae_eq(a, b) {
if (a === b) return true;
if (a == null || b == null || typeof a !== "object" || typeof b !== "object") return false;
if (Array.isArray(a) || Array.isArray(b)) {
if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
for (let i = 0; i < a.length; i++) {
if (!__ae_eq(a[i], b[i])) return false;
}
return true;
}
const ka = Object.keys(a);
const kb = Object.keys(b);
if (ka.length !== kb.length) return false;
for (const k of ka) {
if (!Object.prototype.hasOwnProperty.call(b, k) || !__ae_eq(a[k], b[k])) return false;
}
return true;
}
function __ae_includes(col, item) {
if (typeof col === "string") return col.includes(item);
if (Array.isArray(col)) return col.some((x) => __ae_eq(x, item));
return false;
}
function __ae_len(v) {
if (typeof v === "string" || Array.isArray(v)) return v.length;
if (v && typeof v === "object") return Object.keys(v).length;
return 0;
}
function len(v) { return __ae_len(v); }
function uid() {
const c = typeof crypto !== "undefined" ? crypto : undefined;
if (c && typeof c.randomBytes === "function") return c.randomBytes(8).toString("hex");
if (c && typeof c.getRandomValues === "function") {
const bytes = new Uint8Array(8);
c.getRandomValues(bytes);
let out = "";
for (const b of bytes) out += b.toString(16).padStart(2, "0");
return out;
}
let out = "";
for (let i = 0; i < 16; i++) out += Math.floor(Math.random() * 16).toString(16);
return out;
}
function now() { return Date.now(); }
function __ae_show(v, nested) {
if (typeof v === "string") return nested ? JSON.stringify(v) : v;
if (v === null || v === undefined) return "none";
if (typeof v === "function") return "<fn>";
if (typeof v !== "object") return String(v);
if (Array.isArray(v)) return "[" + v.map((x) => __ae_show(x, true)).join(", ") + "]";
const proto = Object.getPrototypeOf(v);
if (proto !== Object.prototype && proto !== null) return null;
if (typeof v._tag === "string") {
if (v._tag === "None") return "none";
if (v._tag === "Ok") return "ok(" + __ae_show(v.value, true) + ")";
if (v._tag === "Err") return "err(" + __ae_show(v.error, true) + ")";
if (v._tag === "Some") return "some(" + __ae_show(v.value, true) + ")";
return "value" in v ? v._tag + "(" + __ae_show(v.value, true) + ")" : v._tag;
}
const fields = Object.keys(v).map((k) => {
const shown = __ae_show(v[k], true);
return (/^[A-Za-z_][A-Za-z0-9_]*$/.test(k) ? k : JSON.stringify(k)) + ": " + (shown === null ? String(v[k]) : shown);
});
return "{" + fields.join(", ") + "}";
}
function __ae_text(v) {
const shown = __ae_show(v, false);
return shown === null ? String(v) : shown;
}
function __ae_assert_eq(left, right, equal, label) {
if (__ae_eq(left, right) === equal) return;
const show = (v) => { const s = __ae_show(v, true); return s === null ? String(v) : s; };
throw new __ae$Panic(label + "\n  left:  " + show(left) + "\n  right: " + show(right));
}
function print(...args) {
console.log(...args.map((a) => {
const shown = __ae_show(a, false);
return shown === null ? a : shown;
}));
}
function floor(n) { return Math.floor(Number(n)); }
function ceil(n) { return Math.ceil(Number(n)); }
function round(n) { return Math.round(Number(n)); }
function min(...a) { return Math.min(...a); }
function max(...a) { return Math.max(...a); }
function abs(n) { return Math.abs(Number(n)); }
function __ae_range(start, end, inclusive) {
const s = Math.trunc(Number(start) || 0);
const e = Math.trunc(Number(end) || 0);
const len = inclusive ? (e - s + 1) : (e - s);
if (len <= 0) return [];
return Array.from({ length: len }, (_, i) => s + i);
}
function __ae_find(arr, pred) {
if (!Array.isArray(arr)) return None;
for (let i = 0; i < arr.length; i++) {
if (pred(arr[i], i)) return some(arr[i]);
}
return None;
}
function __ae_reduce(arr, a, b) {
if (!Array.isArray(arr)) return a;
if (typeof b === "function") return arr.reduce(b, a);
if (typeof a === "function") return b === undefined ? arr.reduce(a) : arr.reduce(a, b);
return a;
}
function __ae_sum(arr) {
if (!Array.isArray(arr)) return 0;
let total = 0;
for (const x of arr) total += Number(x) || 0;
return total;
}
function __ae_unique(arr) {
if (!Array.isArray(arr)) return [];
const out = [];
for (const x of arr) {
if (!out.some((y) => __ae_eq(y, x))) out.push(x);
}
return out;
}
function __ae_parse_int(s) {
const t = String(s ?? "").trim();
if (!/^-?\d+$/.test(t)) return None;
const n = Number(t);
return Number.isSafeInteger(n) ? some(n) : None;
}
function __ae_parse_float(s) {
const t = String(s ?? "").trim();
if (!t) return None;
const n = Number(t);
return Number.isFinite(n) ? some(n) : None;
}
function __ae_map_set(m, k, v) {
if (m && typeof m === "object") m[String(k)] = v;
}
function __ae_map_remove(m, k) {
if (!m || typeof m !== "object") return false;
const key = String(k);
if (!Object.prototype.hasOwnProperty.call(m, key)) return false;
delete m[key];
return true;
}
let __ae_taskContext;
const time = {
wait(ms) {
return new Promise((resolve, reject) => {
const signal = __ae_taskContext?.getStore();
const timer = setTimeout(() => {
signal?.removeEventListener("abort", cancel);
resolve();
}, Math.max(0, Number(ms) || 0));
function cancel() {
clearTimeout(timer);
reject(new Error("Task cancelled"));
}
if (signal?.aborted) cancel();
else signal?.addEventListener("abort", cancel, {once:true});
});
},
now() { return Date.now(); },
iso() { return new Date().toISOString(); },
};
const log = {
info: (...a) => console.log("[aether]", ...a),
warn: (...a) => console.warn("[aether]", ...a),
error: (...a) => console.error("[aether]", ...a),
};
const rand = {
float() {
const c = typeof crypto !== "undefined" ? crypto : undefined;
if (c && typeof c.randomBytes === "function") {
return c.randomBytes(4).readUInt32BE(0) / 0x100000000;
}
if (c && typeof c.getRandomValues === "function") {
const a = new Uint32Array(1);
c.getRandomValues(a);
return a[0] / 0x100000000;
}
return Math.random();
},
int(minVal, maxVal) {
const lo = Math.ceil(Number(minVal));
const hi = Math.floor(Number(maxVal));
if (hi <= lo) return lo;
return lo + Math.floor(this.float() * (hi - lo + 1));
},
bool() { return this.float() >= 0.5; },
uuid() {
const c = typeof crypto !== "undefined" ? crypto : undefined;
if (c && typeof c.randomUUID === "function") return c.randomUUID();
const h = uid() + uid();
return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
},
pick(list) {
if (!Array.isArray(list) || list.length === 0) return None;
return some(list[Math.floor(this.float() * list.length)]);
},
};
const math = {
sin(x) { return Math.sin(Number(x)); },
cos(x) { return Math.cos(Number(x)); },
sqrt(x) { return Math.sqrt(Number(x)); },
atan2(y, x) { return Math.atan2(Number(y), Number(x)); },
pi() { return Math.PI; },
lerp(a, b, t) {
const from = Number(a), to = Number(b), at = Number(t);
return at === 1 ? to : from + (to - from) * at;
},
};
const physics = {
fall(y0, vy, g, t) {
const at = Number(t);
return Number(y0) + Number(vy) * at + 0.5 * Number(g) * at * at;
},
bounce(y0, vy, g, floor, restitution, t) {
const ground = Number(floor), a = Math.abs(Number(g)), at = Math.max(0, Number(t));
const e = Math.min(1, Math.max(0, Number(restitution)));
const down = Number(g) > 0 || (Number(g) === 0 && ground >= Number(y0)) ? 1 : -1;
const h0 = Math.max(0, (ground - Number(y0)) * down), u = -Number(vy) * down;
const place = h => ground - down * Math.max(0, h);
if (a === 0) {
if (!(u < 0) || at * -u <= h0) return place(h0 + u * at);
return place(e * (at * -u - h0));
}
const impact = Math.sqrt(u * u + 2 * a * h0), first = (u + impact) / a;
if (!(at > first)) return place(h0 + u * at - 0.5 * a * at * at);
let rest = at - first, speed = e * impact, flight = 2 * speed / a;
if (!(flight > 0)) return ground;
if (e === 1) rest %= flight;
for (let i = 0; i < 256 && rest > flight; i++) {
rest -= flight;
speed *= e;
flight = 2 * speed / a;
}
if (rest > flight) {
const left = 1 - rest * (1 - e) / flight;
if (!(left > 0)) return ground;
const done = Math.pow(e, Math.floor(Math.log(left) / Math.log(e)));
rest = Math.max(0, rest - flight * (1 - done) / (1 - e));
speed *= done;
flight = 2 * speed / a;
while (rest > flight && flight > 0) {
rest -= flight;
speed *= e;
flight = 2 * speed / a;
}
if (!(flight > 0)) return ground;
}
return place(speed * rest - 0.5 * a * rest * rest);
},
hit(x1, y1, r1, x2, y2, r2) {
const dx = Number(x2) - Number(x1), dy = Number(y2) - Number(y1);
const reach = Math.abs(Number(r1)) + Math.abs(Number(r2));
return dx * dx + dy * dy <= reach * reach;
},
};
function __ae_kind(v) {
if (v === null) return "null";
if (Array.isArray(v)) return "List";
if (typeof v === "number") return Number.isInteger(v) ? "Int" : "Float";
if (typeof v === "string") return "String";
if (typeof v === "boolean") return "Bool";
return typeof v;
}
function __ae_fail(path, msg) { throw new Error(path + ": " + msg); }
function __ae_own(o, k) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined; }
function __ae_dec_any(v, p) { return v; }
function __ae_dec_void(v, p) { return undefined; }
function __ae_dec_string(v, p) {
if (typeof v !== "string") __ae_fail(p, "expected String, got " + __ae_kind(v));
return v;
}
function __ae_dec_int(v, p) {
if (typeof v !== "number" || !Number.isInteger(v)) __ae_fail(p, "expected Int, got " + __ae_kind(v));
return v;
}
function __ae_dec_float(v, p) {
if (typeof v !== "number" || !Number.isFinite(v)) __ae_fail(p, "expected Float, got " + __ae_kind(v));
return v;
}
function __ae_dec_bool(v, p) {
if (typeof v !== "boolean") __ae_fail(p, "expected Bool, got " + __ae_kind(v));
return v;
}
function __ae_dec_list(v, p, f) {
if (!Array.isArray(v)) __ae_fail(p, "expected List, got " + __ae_kind(v));
return v.map((x, i) => f(x, p + "[" + i + "]"));
}
function __ae_dec_option(v, p, f) {
if (v === null || v === undefined) return None;
if (typeof v === "object" && v._tag === "None") return None;
if (typeof v === "object" && v._tag === "Some") return some(f(v.value, p));
return some(f(v, p));
}
function __ae_dec_result(v, p, fo, fe) {
if (v && typeof v === "object" && v._tag === "Ok") return ok(fo(v.value, p));
if (v && typeof v === "object" && v._tag === "Err") return err(fe(v.error, p));
return __ae_fail(p, "expected Result (Ok/Err), got " + __ae_kind(v));
}
function __ae_dec_map(v, p, f) {
if (v === null || typeof v !== "object" || Array.isArray(v)) __ae_fail(p, "expected Map, got " + __ae_kind(v));
const out = {};
for (const k of Object.keys(v)) {
if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
out[k] = f(v[k], p + "." + k);
}
return out;
}
function __ae_dec_enum(v, p, name, units, payloads) {
if (typeof v === "string") {
if (units.includes(v)) return v;
return __ae_fail(p, "'" + v + "' is not a variant of " + name);
}
if (v && typeof v === "object" && typeof v._tag === "string"
&& Object.prototype.hasOwnProperty.call(payloads, v._tag)) {
return { _tag: v._tag, value: payloads[v._tag](v.value, p + "." + v._tag) };
}
return __ae_fail(p, "expected " + name + ", got " + __ae_kind(v));
}
function __ae_dec_object(v, p, name) {
if (v === null || typeof v !== "object" || Array.isArray(v)) {
__ae_fail(p, "expected " + name + " object, got " + __ae_kind(v));
}
return v;
}
function __ae_errmsg(e) { return String(e && e.message ? e.message : e); }
function __ae_json_decode(dec, text) {
if (typeof text !== "string") return err("json.decode expects a String");
let raw;
try {
raw = JSON.parse(text);
} catch (e) {
return err("Invalid JSON: " + __ae_errmsg(e));
}
try {
return ok(dec(raw, "$"));
} catch (e) {
return err(__ae_errmsg(e));
}
}
function __ae_extern_value(kind, raw, label, d1, d2) {
if (kind === "result") {
if (raw && typeof raw === "object" && raw._tag === "Err") return err(d2(raw.error, label));
if (raw && typeof raw === "object" && raw._tag === "Ok") return ok(d1(raw.value, label));
return ok(d1(raw, label));
}
if (kind === "option") {
if (raw === null || raw === undefined) return None;
if (typeof raw === "object" && raw._tag === "None") return None;
if (typeof raw === "object" && raw._tag === "Some") return some(d1(raw.value, label));
return some(d1(raw, label));
}
return d1(raw, label);
}
let __aeNetMocks = null; // null = real network; array = test mode (unmocked calls return Err)
function __ae_net_glob(pattern, target) {
const parts = String(pattern).split("*").map((s) => s.replace(/[.+?^${}()|[\]\\\/-]/g, "\\$&"));
return new RegExp("^" + parts.join(".*") + "$").test(target);
}
function __ae$requestScope(timeoutMs) {
const group = __ae_taskContext?.getStore();
if (group?.aborted) throw new Error("Task cancelled");
const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
const stop = () => controller?.abort();
group?.addEventListener("abort", stop, {once:true});
return { controller, finish() {
if (timer) clearTimeout(timer);
group?.removeEventListener("abort", stop);
if (group?.aborted) throw new Error("Task cancelled");
} };
}
async function __ae_net_request(method, url, body, opts) {
const o = opts || {};
const target = String(url);
const label = "net." + method.toLowerCase();
if (__aeNetMocks !== null) {
for (let i = __aeNetMocks.length - 1; i >= 0; i--) {
const m = __aeNetMocks[i];
if ((m.method === null || m.method === method) && __ae_net_glob(m.pattern, target)) {
if (m.status >= 200 && m.status < 300) return ok(m.body);
return err("HTTP " + m.status + ": " + m.body.slice(0, 300));
}
}
return err(label + " blocked in tests: no net.mock matches '" + target + "'");
}
if (typeof fetch !== "function") return err(label + ": fetch is not available in this runtime");
const timeoutMs = Number(o.timeout_ms) > 0 ? Number(o.timeout_ms) : 10000;
const {controller, finish} = __ae$requestScope(timeoutMs);
try {
const headers = {};
if (o.headers && typeof o.headers === "object") {
for (const k of Object.keys(o.headers)) headers[k] = String(o.headers[k]);
}
if (o.auth) headers["Authorization"] = String(o.auth);
const init = { method, headers };
if (controller) init.signal = controller.signal;
if (method !== "GET") {
init.body = typeof body === "string" ? body : JSON.stringify(body === undefined ? null : body);
if (!Object.keys(headers).some((k) => k.toLowerCase() === "content-type")) {
headers["Content-Type"] = o.content_type ? String(o.content_type) : "application/json";
}
}
const res = await fetch(target, init);
const text = await res.text();
if (!res.ok) return err("HTTP " + res.status + ": " + text.slice(0, 300));
return ok(text);
} catch (e) {
if (e && e.name === "AbortError") return err(label + " timed out after " + timeoutMs + "ms");
return err("Network error: " + __ae_errmsg(e));
} finally {
finish();
}
}
const net = {
get(url, opts) { return __ae_net_request("GET", url, undefined, opts); },
post(url, body, opts) { return __ae_net_request("POST", url, body, opts); },
mock(pattern, status, body) {
if (__aeNetMocks === null) __aeNetMocks = [];
let method = null;
let pat = String(pattern);
const m = /^(GET|POST)\s+(.*)$/.exec(pat);
if (m) { method = m[1]; pat = m[2]; }
__aeNetMocks.push({
method,
pattern: pat,
status: Number(status),
body: typeof body === "string" ? body : JSON.stringify(body === undefined ? null : body),
});
},
};
function __ae_net_test_mode() { __aeNetMocks = []; }
let __aeAiMocks = null; // null = live provider; array = test mode (unmocked calls return Err)
function __ae_ai_test_mode() { __aeAiMocks = []; }
function __ae_ai_env(k) {
try {
if (typeof env !== "undefined" && env && typeof env.get === "function") {
const r = env.get(k);
if (r && r._tag === "Some" && r.value) return String(r.value);
}
} catch (_) {}
if (typeof process !== "undefined" && process.env && process.env[k]) {
return String(process.env[k]);
}
return "";
}
const __aeMailbox = [];
let __aeEmailTestMode = false;
function __ae_email_reset() { __aeMailbox.length = 0; __aeEmailTestMode = true; }
function __ae_bindProviders(__ae_ai_env) {
function __ae_ai_match_mock(target) {
if (__aeAiMocks === null) return null;
const hay = String(target || "");
for (let i = __aeAiMocks.length - 1; i >= 0; i--) {
const m = __aeAiMocks[i];
const pat = m.pattern;
const hit = pat.includes("*")
? __ae_net_glob(pat, hay)
: hay.toLowerCase().includes(pat.toLowerCase());
if (hit) return m.response;
}
return undefined;
}
function __ae_ai_strip_fences(raw) {
const s = String(raw || "").trim();
const fenced = /^```(?:json)?\s*\n?([\s\S]*?)\n?```$/i.exec(s);
return fenced ? fenced[1].trim() : s;
}
function __ae_ai_provider(model) {
const m = String(model || __ae_ai_env("AI_MODEL") || "");
const lower = m.toLowerCase();
if (lower.startsWith("claude")) return { kind: "anthropic", model: m || "claude-3-5-sonnet-latest" };
if (lower.startsWith("gemini")) return { kind: "gemini", model: m || "gemini-2.0-flash" };
const baseUrl = __ae_ai_env("AI_BASE_URL") || __ae_ai_env("OPENAI_BASE_URL");
if (baseUrl || __ae_ai_env("AI_API_KEY") || __ae_ai_env("OPENAI_API_KEY")) {
return { kind: "openai", model: m || "gpt-4o-mini" };
}
if (__ae_ai_env("ANTHROPIC_API_KEY")) return { kind: "anthropic", model: m || "claude-3-5-sonnet-latest" };
if (__ae_ai_env("GEMINI_API_KEY")) return { kind: "gemini", model: m || "gemini-2.0-flash" };
return { kind: "openai", model: m || "gpt-4o-mini" };
}
async function __ae_ai_complete_raw(prompt, opts, jsonMode) {
const o = opts || {};
const promptStr = String(prompt ?? "");
if (__aeAiMocks !== null) {
const hit = __ae_ai_match_mock(promptStr);
if (hit !== undefined) return ok(hit);
return err("ai.complete blocked in tests: no ai.mock matches '" + promptStr.slice(0, 80) + "'");
}
if (typeof fetch !== "function") return err("ai: fetch is not available in this runtime");
const { kind, model } = __ae_ai_provider(o.model);
const timeoutMs = Number(o.timeout_ms) > 0 ? Number(o.timeout_ms) : 30000;
const {controller, finish} = __ae$requestScope(timeoutMs);
try {
const sys = o.system ? String(o.system) : "";
const temp = o.temperature !== undefined && o.temperature !== null ? Number(o.temperature) : undefined;
const maxTok = o.max_tokens !== undefined && o.max_tokens !== null ? Number(o.max_tokens) : 1024;
let url = "";
let headers = { "Content-Type": "application/json" };
let bodyObj = {};
if (kind === "anthropic") {
const key = __ae_ai_env("ANTHROPIC_API_KEY") || __ae_ai_env("AI_API_KEY");
if (!key) return err("ai: missing ANTHROPIC_API_KEY for model '" + model + "'");
url = (__ae_ai_env("AI_BASE_URL") || "https://api.anthropic.com/v1").replace(/\/+$/, "") + "/messages";
headers["x-api-key"] = key;
headers["anthropic-version"] = "2023-06-01";
bodyObj = { model, max_tokens: maxTok, messages: [{ role: "user", content: promptStr }] };
if (sys) bodyObj.system = sys;
if (temp !== undefined) bodyObj.temperature = temp;
} else if (kind === "gemini") {
const key = __ae_ai_env("GEMINI_API_KEY") || __ae_ai_env("AI_API_KEY");
if (!key) return err("ai: missing GEMINI_API_KEY for model '" + model + "'");
const base = (__ae_ai_env("AI_BASE_URL") || "https://generativelanguage.googleapis.com/v1beta").replace(/\/+$/, "");
url = `${base}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
bodyObj = { contents: [{ role: "user", parts: [{ text: promptStr }] }], generationConfig: { maxOutputTokens: maxTok } };
if (sys) bodyObj.systemInstruction = { parts: [{ text: sys }] };
if (temp !== undefined) bodyObj.generationConfig.temperature = temp;
if (jsonMode) bodyObj.generationConfig.responseMimeType = "application/json";
} else {
const key = __ae_ai_env("AI_API_KEY") || __ae_ai_env("OPENAI_API_KEY");
const base = (__ae_ai_env("AI_BASE_URL") || __ae_ai_env("OPENAI_BASE_URL") || "https://api.openai.com/v1").replace(/\/+$/, "");
if (!key && !base.includes("localhost") && !base.includes("127.0.0.1")) {
return err("ai: missing OPENAI_API_KEY or AI_API_KEY (or set AI_BASE_URL for local Ollama)");
}
url = base + "/chat/completions";
if (key) headers["Authorization"] = "Bearer " + key;
const messages = [];
if (sys) messages.push({ role: "system", content: sys });
messages.push({ role: "user", content: promptStr });
bodyObj = { model, messages, max_tokens: maxTok };
if (temp !== undefined) bodyObj.temperature = temp;
if (jsonMode) bodyObj.response_format = { type: "json_object" };
}
const init = { method: "POST", headers, body: JSON.stringify(bodyObj) };
if (controller) init.signal = controller.signal;
const res = await fetch(url, init);
const text = await res.text();
if (!res.ok) return err("ai HTTP " + res.status + ": " + text.slice(0, 300));
const parsed = JSON.parse(text);
let content = "";
if (kind === "anthropic") {
content = Array.isArray(parsed.content) ? parsed.content.map((c) => c.text || "").join("") : "";
} else if (kind === "gemini") {
const parts = parsed.candidates?.[0]?.content?.parts || [];
content = parts.map((p) => p.text || "").join("");
} else {
content = parsed.choices?.[0]?.message?.content ?? "";
}
return ok(String(content));
} catch (e) {
if (e && e.name === "AbortError") return err("ai request timed out after " + timeoutMs + "ms");
return err("ai error: " + __ae_errmsg(e));
} finally {
finish();
}
}
const ai = {
complete(prompt, opts) { return __ae_ai_complete_raw(prompt, opts, false); },
async stream(prompt, opts) {
const o = opts || {};
const promptStr = String(prompt ?? "");
const emitChunk = (chunk) => {
if (!chunk) return;
if (typeof o.on_token === "function") { try { o.on_token(chunk); } catch (_) {} }
if (o.channel && typeof realtime !== "undefined" && realtime && typeof realtime.publish === "function") {
try { realtime.publish(String(o.channel), chunk); } catch (_) {}
}
};
if (__aeAiMocks !== null) {
const hit = __ae_ai_match_mock(promptStr);
if (hit === undefined) return err("ai.stream blocked in tests: no ai.mock matches '" + promptStr.slice(0, 80) + "'");
const parts = String(hit).match(/\S+\s*|\s+/g) || [String(hit)];
let acc = "";
for (const p of parts) { acc += p; emitChunk(p); }
return ok(acc);
}
if (typeof fetch !== "function") return err("ai.stream: fetch is not available in this runtime");
const { kind, model } = __ae_ai_provider(o.model);
const timeoutMs = Number(o.timeout_ms) > 0 ? Number(o.timeout_ms) : 60000;
const {controller, finish} = __ae$requestScope(timeoutMs);
try {
const sys = o.system ? String(o.system) : "";
const temp = o.temperature !== undefined && o.temperature !== null ? Number(o.temperature) : undefined;
const maxTok = o.max_tokens !== undefined && o.max_tokens !== null ? Number(o.max_tokens) : 1024;
let url = "";
let headers = { "Content-Type": "application/json", "Accept": "text/event-stream" };
let bodyObj = {};
if (kind === "anthropic") {
const key = __ae_ai_env("ANTHROPIC_API_KEY") || __ae_ai_env("AI_API_KEY");
if (!key) return err("ai.stream: missing ANTHROPIC_API_KEY for model '" + model + "'");
url = (__ae_ai_env("AI_BASE_URL") || "https://api.anthropic.com/v1").replace(/\/+$/, "") + "/messages";
headers["x-api-key"] = key;
headers["anthropic-version"] = "2023-06-01";
bodyObj = { model, max_tokens: maxTok, stream: true, messages: [{ role: "user", content: promptStr }] };
if (sys) bodyObj.system = sys;
if (temp !== undefined) bodyObj.temperature = temp;
} else if (kind === "gemini") {
const key = __ae_ai_env("GEMINI_API_KEY") || __ae_ai_env("AI_API_KEY");
if (!key) return err("ai.stream: missing GEMINI_API_KEY for model '" + model + "'");
const base = (__ae_ai_env("AI_BASE_URL") || "https://generativelanguage.googleapis.com/v1beta").replace(/\/+$/, "");
url = `${base}/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(key)}`;
bodyObj = { contents: [{ role: "user", parts: [{ text: promptStr }] }], generationConfig: { maxOutputTokens: maxTok } };
if (sys) bodyObj.systemInstruction = { parts: [{ text: sys }] };
if (temp !== undefined) bodyObj.generationConfig.temperature = temp;
} else {
const key = __ae_ai_env("AI_API_KEY") || __ae_ai_env("OPENAI_API_KEY");
const base = (__ae_ai_env("AI_BASE_URL") || __ae_ai_env("OPENAI_BASE_URL") || "https://api.openai.com/v1").replace(/\/+$/, "");
if (!key && !base.includes("localhost") && !base.includes("127.0.0.1")) {
return err("ai.stream: missing OPENAI_API_KEY or AI_API_KEY");
}
url = base + "/chat/completions";
if (key) headers["Authorization"] = "Bearer " + key;
const messages = [];
if (sys) messages.push({ role: "system", content: sys });
messages.push({ role: "user", content: promptStr });
bodyObj = { model, messages, max_tokens: maxTok, stream: true };
if (temp !== undefined) bodyObj.temperature = temp;
}
const init = { method: "POST", headers, body: JSON.stringify(bodyObj) };
if (controller) init.signal = controller.signal;
const res = await fetch(url, init);
if (!res.ok) return err("ai.stream HTTP " + res.status + ": " + (await res.text()).slice(0, 300));
if (!res.body || typeof res.body.getReader !== "function") {
const txt = await res.text();
emitChunk(txt);
return ok(txt);
}
const reader = res.body.getReader();
const dec = new TextDecoder("utf-8");
let buf = "";
let full = "";
while (true) {
const { done, value } = await reader.read();
if (done) break;
buf += dec.decode(value, { stream: true });
let nl;
while ((nl = buf.indexOf("\n")) >= 0) {
const line = buf.slice(0, nl).trim();
buf = buf.slice(nl + 1);
if (!line.startsWith("data:")) continue;
const payload = line.slice(5).trim();
if (!payload || payload === "[DONE]") continue;
try {
const ev = JSON.parse(payload);
let delta = "";
if (kind === "anthropic") {
if (ev.type === "content_block_delta" && ev.delta && typeof ev.delta.text === "string") delta = ev.delta.text;
} else if (kind === "gemini") {
const parts = ev.candidates?.[0]?.content?.parts || [];
delta = parts.map((p) => p.text || "").join("");
} else {
delta = ev.choices?.[0]?.delta?.content ?? "";
}
if (delta) { full += delta; emitChunk(delta); }
} catch (_) {}
}
}
return ok(full);
} catch (e) {
if (e && e.name === "AbortError") return err("ai.stream timed out after " + timeoutMs + "ms");
return err("ai.stream error: " + __ae_errmsg(e));
} finally {
finish();
}
},
async extract(dec, modelName, schemaJson, prompt, opts) {
const o = Object.assign({}, opts || {});
const contract = `Return ONLY a single valid JSON object matching Aether model ${modelName} with schema ${schemaJson}. No markdown fences, no commentary.`;
o.system = o.system ? `${o.system}\n\n${contract}` : contract;
const rawRes = await __ae_ai_complete_raw(prompt, o, true);
if (rawRes._tag === "Err") return rawRes;
const cleaned = __ae_ai_strip_fences(rawRes.value);
return __ae_json_decode(dec, cleaned);
},
async embed(text, opts) {
const o = opts || {};
const input = String(text ?? "");
if (__aeAiMocks !== null) {
const hit = __ae_ai_match_mock(input);
if (hit === undefined) return err("ai.embed blocked in tests: no ai.mock matches '" + input.slice(0, 80) + "'");
try {
const arr = JSON.parse(__ae_ai_strip_fences(hit));
if (!Array.isArray(arr) || !arr.every((n) => typeof n === "number" && Number.isFinite(n))) {
return err("ai.embed mock must be a JSON array of numbers");
}
return ok(arr);
} catch (e) {
return err("ai.embed invalid mock JSON: " + __ae_errmsg(e));
}
}
if (typeof fetch !== "function") return err("ai.embed: fetch is not available in this runtime");
const model = String(o.model || __ae_ai_env("AI_EMBED_MODEL") || "text-embedding-3-small");
const timeoutMs = Number(o.timeout_ms) > 0 ? Number(o.timeout_ms) : 30000;
const {controller, finish} = __ae$requestScope(timeoutMs);
try {
const isGemini = model.toLowerCase().includes("gemini") || (!__ae_ai_env("OPENAI_API_KEY") && !__ae_ai_env("AI_API_KEY") && Boolean(__ae_ai_env("GEMINI_API_KEY")));
let url = "";
let headers = { "Content-Type": "application/json" };
let bodyObj = {};
if (isGemini) {
const key = __ae_ai_env("GEMINI_API_KEY") || __ae_ai_env("AI_API_KEY");
if (!key) return err("ai.embed: missing GEMINI_API_KEY");
const gModel = model.includes("embedding") ? model : "text-embedding-004";
const base = (__ae_ai_env("AI_BASE_URL") || "https://generativelanguage.googleapis.com/v1beta").replace(/\/+$/, "");
url = `${base}/models/${encodeURIComponent(gModel)}:embedContent?key=${encodeURIComponent(key)}`;
bodyObj = { content: { parts: [{ text: input }] } };
} else {
const key = __ae_ai_env("AI_API_KEY") || __ae_ai_env("OPENAI_API_KEY");
const base = (__ae_ai_env("AI_BASE_URL") || __ae_ai_env("OPENAI_BASE_URL") || "https://api.openai.com/v1").replace(/\/+$/, "");
if (!key && !base.includes("localhost") && !base.includes("127.0.0.1")) {
return err("ai.embed: missing OPENAI_API_KEY or AI_API_KEY");
}
url = base + "/embeddings";
if (key) headers["Authorization"] = "Bearer " + key;
bodyObj = { model, input };
}
const init = { method: "POST", headers, body: JSON.stringify(bodyObj) };
if (controller) init.signal = controller.signal;
const res = await fetch(url, init);
const body = await res.text();
if (!res.ok) return err("ai.embed HTTP " + res.status + ": " + body.slice(0, 300));
const parsed = JSON.parse(body);
const vec = isGemini ? parsed.embedding?.values : parsed.data?.[0]?.embedding;
if (!Array.isArray(vec)) return err("ai.embed: provider returned no embedding vector");
return ok(vec.map(Number));
} catch (e) {
if (e && e.name === "AbortError") return err("ai.embed timed out after " + timeoutMs + "ms");
return err("ai.embed error: " + __ae_errmsg(e));
} finally {
finish();
}
},
cosine(a, b) {
if (!Array.isArray(a) || !Array.isArray(b) || a.length === 0 || a.length !== b.length) return 0;
let dot = 0, na = 0, nb = 0;
for (let i = 0; i < a.length; i++) {
const x = Number(a[i]) || 0;
const y = Number(b[i]) || 0;
dot += x * y; na += x * x; nb += y * y;
}
const denom = Math.sqrt(na) * Math.sqrt(nb);
return denom > 0 ? dot / denom : 0;
},
mock(pattern, response) {
if (__aeAiMocks === null) __aeAiMocks = [];
__aeAiMocks.push({
pattern: String(pattern),
response: typeof response === "string" ? response : JSON.stringify(response === undefined ? "" : response),
});
},
};
const email = {
async send(a, b, c, d) {
const opts = (a && typeof a === "object" && !Array.isArray(a))
? a
: Object.assign({ to: a, subject: b, body: c }, d || {});
const to = String(opts.to || "").trim();
const subject = String(opts.subject || "").trim();
const body = String(opts.body ?? "");
const html = opts.html ? String(opts.html) : "";
const from = String(opts.from || __ae_ai_env("AETHER_EMAIL_FROM") || "noreply@aether.local");
if (!to) return err("email.send: 'to' address is required");
const msgId = "msg-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
const record = { id: msgId, to, from, subject, body, html, sent_at: new Date().toISOString() };
const resendKey = !__aeEmailTestMode ? __ae_ai_env("RESEND_API_KEY") : "";
const sgKey = !__aeEmailTestMode ? __ae_ai_env("SENDGRID_API_KEY") : "";
const pmKey = !__aeEmailTestMode ? __ae_ai_env("POSTMARK_TOKEN") : "";
try {
if (resendKey && typeof fetch === "function") {
const res = await fetch("https://api.resend.com/emails", {
method: "POST",
headers: { "Content-Type": "application/json", "Authorization": "Bearer " + resendKey },
body: JSON.stringify({ from, to: [to], subject, text: body, ...(html ? { html } : {}) }),
});
if (!res.ok) return err("Resend HTTP " + res.status + ": " + (await res.text()).slice(0, 200));
const j = await res.json();
return ok(String(j.id || msgId));
}
if (sgKey && typeof fetch === "function") {
const content = [{ type: "text/plain", value: body }];
if (html) content.push({ type: "text/html", value: html });
const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
method: "POST",
headers: { "Content-Type": "application/json", "Authorization": "Bearer " + sgKey },
body: JSON.stringify({ personalizations: [{ to: [{ email: to }] }], from: { email: from }, subject, content }),
});
if (!res.ok) return err("SendGrid HTTP " + res.status + ": " + (await res.text()).slice(0, 200));
return ok(msgId);
}
if (pmKey && typeof fetch === "function") {
const res = await fetch("https://api.postmarkapp.com/email", {
method: "POST",
headers: { "Content-Type": "application/json", "X-Postmark-Server-Token": pmKey },
body: JSON.stringify({ From: from, To: to, Subject: subject, TextBody: body, ...(html ? { HtmlBody: html } : {}) }),
});
if (!res.ok) return err("Postmark HTTP " + res.status + ": " + (await res.text()).slice(0, 200));
return ok(msgId);
}
__aeMailbox.push(record);
if (__aeMailbox.length > 200) __aeMailbox.shift();
return ok(msgId);
} catch (e) {
return err("email.send error: " + __ae_errmsg(e));
}
},
sent() { return __aeMailbox.length; },
last_to() { return __aeMailbox.length ? some(__aeMailbox[__aeMailbox.length - 1].to) : None; },
last_subject() { return __aeMailbox.length ? some(__aeMailbox[__aeMailbox.length - 1].subject) : None; },
};
return {ai, email};
}
const {ai, email} = __ae_bindProviders(__ae_ai_env);
function __ae_pure_sha256_bytes(bytes) {
const K = [
0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
];
const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
const l = bytes.length;
const padLen = ((l + 9 + 63) & ~63);
const m = new Uint8Array(padLen);
m.set(bytes);
m[l] = 0x80;
const view = new DataView(m.buffer);
view.setUint32(padLen - 8, Math.floor((l * 8) / 0x100000000), false);
view.setUint32(padLen - 4, (l * 8) >>> 0, false);
const w = new Uint32Array(64);
for (let off = 0; off < padLen; off += 64) {
for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4, false);
for (let i = 16; i < 64; i++) {
const s0 = ((w[i-15]>>>7)|(w[i-15]<<25)) ^ ((w[i-15]>>>18)|(w[i-15]<<14)) ^ (w[i-15]>>>3);
const s1 = ((w[i-2]>>>17)|(w[i-2]<<15)) ^ ((w[i-2]>>>19)|(w[i-2]<<13)) ^ (w[i-2]>>>10);
w[i] = (w[i-16] + s0 + w[i-7] + s1) >>> 0;
}
let [a,b,c,d,e,f,g,h] = H;
for (let i = 0; i < 64; i++) {
const S1 = ((e>>>6)|(e<<26)) ^ ((e>>>11)|(e<<21)) ^ ((e>>>25)|(e<<7));
const ch = (e & f) ^ ((~e) & g);
const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
const S0 = ((a>>>2)|(a<<30)) ^ ((a>>>13)|(a<<19)) ^ ((a>>>22)|(a<<10));
const maj = (a & b) ^ (a & c) ^ (b & c);
const t2 = (S0 + maj) >>> 0;
h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
}
H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
}
return H.map((x) => x.toString(16).padStart(8, "0")).join("");
}
const __ae_crypto = {
sha256(text) {
const s = String(text ?? "");
if (typeof crypto !== "undefined" && crypto && typeof crypto.createHash === "function") {
return crypto.createHash("sha256").update(s, "utf8").digest("hex");
}
return __ae_pure_sha256_bytes(new TextEncoder().encode(s));
},
base64_encode(text) {
const s = String(text ?? "");
if (typeof Buffer !== "undefined") return Buffer.from(s, "utf8").toString("base64");
let bin = "";
for (const b of new TextEncoder().encode(s)) bin += String.fromCharCode(b);
return btoa(bin);
},
base64_decode(b64) {
try {
const s = String(b64 ?? "").trim();
if (!/^[A-Za-z0-9+/]*={0,2}$/.test(s)) return err("Invalid base64 string");
if (typeof Buffer !== "undefined") return ok(Buffer.from(s, "base64").toString("utf8"));
const bin = atob(s);
const bytes = new Uint8Array(bin.length);
for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
return ok(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
} catch (e) {
return err("Invalid base64: " + __ae_errmsg(e));
}
},
uuid() { return rand.uuid(); },
encrypt(plaintext) {
if (typeof crypto === "undefined" || typeof crypto.createCipheriv !== "function") {
return err("crypto.encrypt requires Node/Bun server runtime");
}
try {
const secret = __ae_ai_env("AETHER_AUTH_SECRET") || "aether-dev-secret-change-me";
const key = crypto.createHash("sha256").update(secret, "utf8").digest();
const iv = crypto.randomBytes(12);
const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
const ct = Buffer.concat([cipher.update(String(plaintext ?? ""), "utf8"), cipher.final()]);
const tag = cipher.getAuthTag();
return ok(`v1.${iv.toString("base64")}.${tag.toString("base64")}.${ct.toString("base64")}`);
} catch (e) {
return err("crypto.encrypt failed: " + __ae_errmsg(e));
}
},
decrypt(payload) {
if (typeof crypto === "undefined" || typeof crypto.createDecipheriv !== "function") {
return err("crypto.decrypt requires Node/Bun server runtime");
}
try {
const parts = String(payload ?? "").split(".");
if (parts.length !== 4 || parts[0] !== "v1") return err("Invalid ciphertext format");
const secret = __ae_ai_env("AETHER_AUTH_SECRET") || "aether-dev-secret-change-me";
const key = crypto.createHash("sha256").update(secret, "utf8").digest();
const iv = Buffer.from(parts[1], "base64");
const tag = Buffer.from(parts[2], "base64");
const ct = Buffer.from(parts[3], "base64");
const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
decipher.setAuthTag(tag);
const plain = Buffer.concat([decipher.update(ct), decipher.final()]).toString("utf8");
return ok(plain);
} catch (e) {
return err("crypto.decrypt failed: " + __ae_errmsg(e));
}
},
};
__ae_taskContext = new AsyncLocalStorage();
async function __ae_parallel(mode, input, limit, timeout, apply) {
if (!Number.isSafeInteger(timeout) || timeout < 1 || timeout > 2147483647) {
return err("Invalid task timeout");
}
if (!Number.isSafeInteger(limit) || limit < 1 || limit > 32) {
return err("Invalid task limit");
}
if (!Array.isArray(input)) return err("Expected a task list");
const parent = __ae_taskContext.getStore();
if (parent?.aborted) return err("Task cancelled");
const controller = new AbortController();
const signal = controller.signal;
const deadline = globalThis.performance.now() + timeout;
const items = apply ? input.slice() : input;
const values = new Array(items.length);
let cursor = 0, outcome, panic;
const finish = result => {
if (!signal.aborted) {
outcome = result;
controller.abort();
}
};
const stop = () => finish(err("Task cancelled"));
const expire = () => finish(err("Task timed out"));
parent?.addEventListener("abort", stop, {once:true});
const timer = setTimeout(expire, timeout);
async function worker() {
let turns = 0;
while (!signal.aborted && cursor < items.length) {
if (++turns % 256 === 0) await new Promise(resolve => setTimeout(resolve, 0));
if (signal.aborted || cursor >= items.length) return;
if (globalThis.performance.now() >= deadline) return expire();
const index = cursor++;
let result;
try {
result = apply ? await apply(items[index]) : await items[index]();
} catch (e) {
if (e instanceof __ae$Panic) {
panic ??= e;
stop();
return;
}
result = e?.__aeBail === true ? e.v : err(__ae_errmsg(e));
}
if (signal.aborted) return;
if (globalThis.performance.now() >= deadline) return expire();
if (!__ae_is_ok(result) && !__ae_is_err(result)) result = ok(result === undefined ? true : result);
else if (__ae_is_err(result) && typeof result.error !== "string") {
return finish(err("A parallel task error must be a String"));
}
if (mode === "race" || (mode === "any" && __ae_is_ok(result))) return finish(result);
if (mode === "settle" || mode === "any") values[index] = result;
else if (__ae_is_err(result)) return finish(result);
else values[index] = result.value;
}
}
try {
await __ae_taskContext.run(signal, () =>
Promise.all(Array.from({length:Math.min(items.length, limit)}, worker)));
if (panic) throw panic;
return outcome ?? (mode === "any" ? values[0] : ok(values));
} finally {
clearTimeout(timer);
parent?.removeEventListener("abort", stop);
}
}
function __ae$scope() { return {children: new Set(), panic: null}; }
function __ae$spawn(scope, run) {
const children = scope.children;
const parent = __ae_taskContext.getStore();
if (parent?.aborted || children.size >= 32) {
const reason = parent?.aborted ? "Task cancelled" : "Task limit exceeded";
return {cancel: () => false, join: () => Promise.resolve(err(reason))};
}
const controller = new AbortController();
const signal = controller.signal;
let done = false;
const cancel = () => {
if (done || signal.aborted) return false;
controller.abort();
return true;
};
let panic;
const handle = { cancel, async join() {
const value = await result;
if (panic) throw panic;
return value;
} };
children.add(handle);
parent?.addEventListener("abort", cancel, { once: true });
const result = __ae_taskContext.run(signal, async () => {
try {
const value = await run();
if (signal.aborted) return err("Task cancelled");
if (!__ae_is_ok(value) && !__ae_is_err(value)) return ok(value === undefined ? true : value);
return __ae_is_ok(value) || typeof value.error === "string"
? value : err("A routine error must be a String");
} catch (e) {
if (e instanceof __ae$Panic) {
panic = e;
scope.panic ??= e;
return;
}
if (signal.aborted) return err("Task cancelled");
return e?.__aeBail === true ? e.v : err(__ae_errmsg(e));
} finally {
done = true;
children.delete(handle);
parent?.removeEventListener("abort", cancel);
}
});
return handle;
}
async function __ae$drain(scope) {
const active = Array.from(scope.children);
for (const child of active) child.cancel();
await Promise.allSettled(active.map(child => child.join()));
if (scope.panic) throw scope.panic;
}
function __ae$channelWait(timeout, signal, register) {
return new Promise(resolve => {
const cancel = () => finish(err("Task cancelled"));
const timer = setTimeout(() => finish(err("Channel timed out")), timeout);
signal?.addEventListener("abort", cancel, {once:true});
const cleanup = register(finish);
function finish(value) {
cleanup();
clearTimeout(timer);
signal?.removeEventListener("abort", cancel);
resolve(value);
}
});
}
function __ae$channelError(timeout, signal) {
if (signal?.aborted) return err("Task cancelled");
if (!Number.isSafeInteger(timeout) || timeout < 1 || timeout > 2147483647) {
return err("Invalid channel timeout");
}
}
const __ae$channels = new WeakMap();
function __ae$channel(capacity) {
const valid = Number.isSafeInteger(capacity) && capacity >= 0 && capacity <= 65536;
const writers = new Set(), readers = new Set();
const buffer = [];
let head = 0, count = 0, closed = false, transfers = 0;
function ready(value) {
if (++transfers % 512 !== 0) return value;
return new Promise(resolve => setTimeout(resolve, 0, value));
}
function put(value) {
buffer[(head + count) % capacity] = value;
count++;
}
function take() {
const writer = writers.values().next().value;
if (count > 0) {
const value = buffer[head];
buffer[head] = undefined;
head = (head + 1) % capacity;
count--;
if (writer) {
put(writer.value);
writer.finish(ok(true));
}
return ready(ok(value));
}
if (writer) {
writer.finish(ok(true));
return ready(ok(writer.value));
}
}
const channel = {
send(value, timeout = 30000) {
const signal = __ae_taskContext.getStore();
const failure = __ae$channelError(timeout, signal);
if (failure) return failure;
if (!valid) return err("Invalid channel capacity");
if (closed) return err("Channel closed");
const reader = readers.values().next().value;
if (reader) {
reader.finish(ok(value));
return ready(ok(true));
}
if (count < capacity) {
put(value);
return ready(ok(true));
}
return __ae$channelWait(timeout, signal, finish => {
const writer = {value, finish};
writers.add(writer);
return () => writers.delete(writer);
});
},
receive(timeout = 30000) {
const signal = __ae_taskContext.getStore();
const failure = __ae$channelError(timeout, signal);
if (failure) return failure;
if (!valid) return err("Invalid channel capacity");
const value = take();
if (value) return value;
if (closed) return err("Channel closed");
return __ae$channelWait(timeout, signal, finish => {
const reader = {finish, closed: () => finish(err("Channel closed"))};
readers.add(reader);
return () => readers.delete(reader);
});
},
close() {
if (closed) return false;
closed = true;
for (const writer of writers) writer.finish(err("Channel closed"));
for (const reader of readers) {
readers.delete(reader);
reader.closed();
}
return true;
}
};
__ae$channels.set(channel, {valid, take, readers, closed: () => closed});
return channel;
}
function __ae$select(input, timeout) {
const signal = __ae_taskContext.getStore();
const failure = __ae$channelError(timeout, signal);
if (failure) return failure;
if (!Array.isArray(input) || input.length === 0 || input.length > 32) {
return err("Invalid channel list");
}
const channels = Array.from(new Set(input), value => __ae$channels.get(value));
if (channels.some(channel => !channel)) return err("Invalid channel list");
if (channels.some(channel => !channel.valid)) return err("Invalid channel capacity");
for (const channel of channels) {
const item = channel.take();
if (item) return item;
}
const open = channels.filter(channel => !channel.closed());
if (!open.length) return err("Channel closed");
return __ae$channelWait(timeout, signal, finish => {
let remaining = open.length;
const reader = {finish, closed() {
if (--remaining === 0) finish(err("Channel closed"));
}};
for (const channel of open) channel.readers.add(reader);
return () => { for (const channel of open) channel.readers.delete(reader); };
});
}
function __ae_db_plain(v) {
if (v && typeof v === "object" && v._tag === "Some") return v.value;
if (v === undefined || (v && typeof v === "object" && v._tag === "None")) return null;
return v;
}
function __ae_db_is_thenable(v) {
return Boolean(v && typeof v === "object" && typeof v.then === "function");
}
function createJsonDb(filePath = null) {
let tables = new Map();
let schema = {};
const txStack = [];
const txDirty = [];
const listeners = new Set();
function emitChange(models) {
if (!models || models.length === 0) return;
for (const fn of listeners) {
try { fn(models); } catch (_) {}
}
}
function recordWrite(name) {
if (txDirty.length > 0) txDirty[txDirty.length - 1].add(String(name));
else emitChange([String(name)]);
}
if (filePath && typeof __aeNodeFs !== "undefined" && __aeNodeFs.existsSync(filePath)) {
const raw = JSON.parse(__aeNodeFs.readFileSync(filePath, "utf8"));
for (const [k, v] of Object.entries(raw)) {
if (Array.isArray(v)) tables.set(k, v);
}
}
function cloneTables(src) {
const copy = new Map();
for (const [k, v] of src.entries()) copy.set(k, [...v]);
return copy;
}
function persist(nextTables) {
if (filePath && typeof __aeNodeFs !== "undefined") {
const dir = path.dirname(filePath);
__aeNodeFs.mkdirSync(dir, { recursive: true });
const obj = {};
for (const [k, v] of nextTables.entries()) obj[k] = v;
const tmp = path.join(
dir,
`.${path.basename(filePath)}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`
);
try {
__aeNodeFs.writeFileSync(tmp, JSON.stringify(obj, null, 2), "utf8");
__aeNodeFs.renameSync(tmp, filePath);
} catch (e) {
try { if (__aeNodeFs.existsSync(tmp)) __aeNodeFs.unlinkSync(tmp); } catch (_) {}
throw e;
}
}
}
function commitSnapshot(nextTables) {
if (txStack.length === 0) persist(nextTables);
tables = nextTables;
}
function table(name) {
if (!tables.has(name)) tables.set(name, []);
return tables.get(name);
}
function requireId(op, name, record) {
if (!record || record.id === undefined || record.id === null) {
throw new Error(`${op}("${name}") requires a record with an 'id'`);
}
}
function splitFilterKey(name, k) {
const t = schema[name];
if (t && t.fields.some((f) => f.name === k)) return [k, "eq"];
for (const [suf, op] of [["_contains", "contains"], ["_gte", "gte"], ["_lte", "lte"], ["_gt", "gt"], ["_lt", "lt"], ["_ne", "ne"], ["_in", "in"]]) {
if (k.endsWith(suf) && k.length > suf.length) return [k.slice(0, -suf.length), op];
}
return [k, "eq"];
}
function isQueryOpt(name, k) {
const t = schema[name];
return (k === "order_by" || k === "limit" || k === "offset") && !(t && t.fields.some((f) => f.name === k));
}
function parseQueryOpts(name, filters, allowOrder, allowPaging) {
let orderCol = null, orderDesc = false, limit = null, offset = null;
const preds = [];
const t = schema[name];
for (const k of Object.keys(filters || {})) {
if (isQueryOpt(name, k)) {
const val = filters[k];
if (k === "order_by") {
if (!allowOrder) throw new Error(`db: 'order_by' is not supported here`);
if (val !== undefined && val !== null && val !== "") {
const raw = String(val);
orderDesc = raw.startsWith("-");
orderCol = orderDesc ? raw.slice(1) : raw;
if (t && !t.fields.some((f) => f.name === orderCol)) {
throw new Error(`db: model '${name}' has no field '${orderCol}' for order_by`);
}
}
} else if (k === "limit") {
if (!allowPaging) throw new Error(`db: 'limit' is only supported on db.where`);
if (val !== undefined && val !== null) {
if (typeof val !== "number" || !Number.isInteger(val) || val < 0) throw new Error(`db: 'limit' must be a non-negative Int`);
limit = val;
}
} else if (k === "offset") {
if (!allowPaging) throw new Error(`db: 'offset' is only supported on db.where`);
if (val !== undefined && val !== null) {
if (typeof val !== "number" || !Number.isInteger(val) || val < 0) throw new Error(`db: 'offset' must be a non-negative Int`);
offset = val;
}
}
continue;
}
const [col, op] = splitFilterKey(name, k);
if (t && !t.fields.some((f) => f.name === col)) {
throw new Error(`db: model '${name}' has no field '${col}'`);
}
preds.push([col, op, filters[k]]);
}
return { preds, orderCol, orderDesc, limit, offset };
}
function matchesPreds(row, preds) {
for (const [col, op, rawVal] of preds) {
const rv = __ae_db_plain(row ? row[col] : undefined);
if (op === "eq") {
if (!__ae_eq(rv, __ae_db_plain(rawVal))) return false;
} else if (op === "ne") {
if (__ae_eq(rv, __ae_db_plain(rawVal))) return false;
} else if (op === "contains") {
const needle = String(rawVal ?? "").toLowerCase();
if (typeof rv !== "string" || !rv.toLowerCase().includes(needle)) return false;
} else if (op === "in") {
if (!Array.isArray(rawVal)) throw new Error(`db: '_in' filter on '${col}' expects a List`);
if (!rawVal.some((item) => __ae_eq(rv, __ae_db_plain(item)))) return false;
} else {
const cv = __ae_db_plain(rawVal);
if (rv === null || rv === undefined || cv === null || cv === undefined) return false;
if (op === "gt" && !(rv > cv)) return false;
if (op === "gte" && !(rv >= cv)) return false;
if (op === "lt" && !(rv < cv)) return false;
if (op === "lte" && !(rv <= cv)) return false;
}
}
return true;
}
function applyOrderAndPaging(rows, opts) {
let out = rows;
if (opts.orderCol) {
const col = opts.orderCol;
const desc = opts.orderDesc;
out = [...out].sort((a, b) => {
const av = __ae_db_plain(a ? a[col] : undefined);
const bv = __ae_db_plain(b ? b[col] : undefined);
if (av === null && bv === null) return 0;
if (av === null) return desc ? 1 : -1;
if (bv === null) return desc ? -1 : 1;
if (av < bv) return desc ? 1 : -1;
if (av > bv) return desc ? -1 : 1;
return 0;
});
}
if (opts.offset !== null || opts.limit !== null) {
const start = opts.offset || 0;
out = opts.limit !== null ? out.slice(start, start + opts.limit) : out.slice(start);
}
return out;
}
function checkUnique(op, name, record, skipId) {
const t = schema[name];
if (!t) return;
const rows = table(name);
for (const f of t.fields) {
if (!f.unique) continue;
const v = __ae_db_plain(record[f.name]);
if (v === null || v === undefined) continue;
if (rows.some((r) => r && r.id !== skipId && __ae_eq(__ae_db_plain(r[f.name]), v))) {
throw Object.assign(new Error(`${op} failed: UNIQUE constraint failed: ${name}.${f.name}`), { __aeConflict: true });
}
}
}
function checkForeignKeys(op, name, record, tablesRef) {
const t = schema[name];
if (!t) return;
for (const f of t.fields) {
if (!f.ref) continue;
const v = __ae_db_plain(record[f.name]);
if (v === null || v === undefined) continue;
const parentRows = tablesRef.get(f.ref.model) || [];
if (!parentRows.some((r) => r && r.id === v)) {
throw new Error(`${op} failed: FOREIGN KEY constraint failed: ${name}.${f.name} -> ${f.ref.model}.id`);
}
}
}
function applyDeleteCascade(next, parentName, deletedIds, dirty) {
if (!deletedIds || deletedIds.size === 0) return;
for (const [childName, childDef] of Object.entries(schema)) {
const childRows = next.get(childName);
if (!childRows || childRows.length === 0) continue;
for (const f of childDef.fields) {
if (!f.ref || f.ref.model !== parentName) continue;
const matching = childRows.filter((r) => r && deletedIds.has(__ae_db_plain(r[f.name])));
if (matching.length === 0) continue;
if (f.ref.onDelete === "restrict") {
throw new Error(`db.delete failed: FOREIGN KEY constraint failed: ${childName}.${f.name} references ${parentName}`);
} else if (f.ref.onDelete === "set_null") {
for (const r of matching) r[f.name] = None;
dirty.add(childName);
} else if (f.ref.onDelete === "cascade") {
const childIds = new Set(matching.map((r) => r.id));
next.set(childName, childRows.filter((r) => !childIds.has(r.id)));
dirty.add(childName);
applyDeleteCascade(next, childName, childIds, dirty);
}
}
}
}
return {
driver: "json",
__onChange(fn) {
listeners.add(fn);
return () => listeners.delete(fn);
},
__init(nextSchema) {
schema = nextSchema || {};
},
all(name) {
return [...table(name)];
},
find(name, id) {
const found = table(name).find((row) => row && row.id === id);
return found !== undefined ? some(found) : None;
},
exists(name, id) {
return table(name).some((row) => row && row.id === id);
},
children(name, fkField, parentId) {
return table(name).filter((row) => row && row[fkField] === parentId);
},
parent(name, fkId) {
if (fkId === null || fkId === undefined || (fkId && fkId._tag === "None")) return None;
const key = fkId && fkId._tag === "Some" ? fkId.value : fkId;
if (key === null || key === undefined || key === "") return None;
return this.find(name, key);
},
where(name, filters) {
const opts = parseQueryOpts(name, filters, true, true);
return applyOrderAndPaging(table(name).filter((row) => matchesPreds(row, opts.preds)), opts);
},
first(name, filters) {
const opts = parseQueryOpts(name, filters, true, false);
const list = applyOrderAndPaging(table(name).filter((row) => matchesPreds(row, opts.preds)), opts);
return list.length > 0 ? some(list[0]) : None;
},
count(name, filters) {
if (!filters) return table(name).length;
const opts = parseQueryOpts(name, filters, false, false);
return table(name).filter((row) => matchesPreds(row, opts.preds)).length;
},
search(name, query, opts) {
const q = String(query ?? "").trim().toLowerCase();
const o = opts || {};
let rows = table(name).slice();
if (q.length > 0) {
rows = rows.filter((row) => {
if (!row || typeof row !== "object") return false;
for (const k of Object.keys(row)) {
const v = __ae_db_plain(row[k]);
if (typeof v === "string" && v.toLowerCase().includes(q)) return true;
}
return false;
});
}
const off = o.offset != null ? Math.max(0, Number(o.offset) || 0) : 0;
if (off > 0) rows = rows.slice(off);
if (o.limit != null) rows = rows.slice(0, Math.max(0, Number(o.limit) || 0));
return rows;
},
insert(name, record) {
schema[name]?.validate?.(record);
requireId("db.insert", name, record);
if (table(name).some((row) => row && row.id === record.id)) {
throw Object.assign(new Error(`db.insert failed: duplicate id '${record.id}' in table '${name}' (use db.upsert to replace)`), { __aeConflict: true });
}
checkUnique("db.insert", name, record, null);
const next = cloneTables(tables);
if (!next.has(name)) next.set(name, []);
next.get(name).push(record);
checkForeignKeys("db.insert", name, record, next);
commitSnapshot(next);
recordWrite(name);
return record;
},
upsert(name, record) {
schema[name]?.validate?.(record);
requireId("db.upsert", name, record);
checkUnique("db.upsert", name, record, record.id);
const next = cloneTables(tables);
if (!next.has(name)) next.set(name, []);
const rows = next.get(name);
const idx = rows.findIndex((row) => row && row.id === record.id);
if (idx >= 0) rows[idx] = record;
else rows.push(record);
checkForeignKeys("db.upsert", name, record, next);
commitSnapshot(next);
recordWrite(name);
return record;
},
update(name, id, record) {
schema[name]?.validate?.(record);
checkUnique("db.update", name, record, id);
const next = cloneTables(tables);
if (!next.has(name)) next.set(name, []);
const rows = next.get(name);
const idx = rows.findIndex((row) => row && row.id === id);
if (idx >= 0) {
rows[idx] = record;
checkForeignKeys("db.update", name, record, next);
commitSnapshot(next);
recordWrite(name);
}
return record;
},
patch(name, id, fields) {
schema[name]?.validate?.(fields);
const next = cloneTables(tables);
const rows = next.get(name);
if (!rows) return None;
const idx = rows.findIndex((row) => row && row.id === id);
if (idx < 0) return None;
const merged = { ...rows[idx], ...(fields || {}), id };
checkUnique("db.patch", name, merged, id);
rows[idx] = merged;
checkForeignKeys("db.patch", name, merged, next);
commitSnapshot(next);
recordWrite(name);
return some(merged);
},
delete(name, id) {
const next = cloneTables(tables);
if (!next.has(name)) return false;
const rows = next.get(name);
const idx = rows.findIndex((row) => row && row.id === id);
if (idx >= 0) {
rows.splice(idx, 1);
const dirty = new Set();
applyDeleteCascade(next, name, new Set([id]), dirty);
commitSnapshot(next);
recordWrite(name);
for (const m of dirty) recordWrite(m);
return true;
}
return false;
},
delete_where(name, filters) {
const opts = parseQueryOpts(name, filters || {}, false, false);
const next = cloneTables(tables);
const rows = next.get(name);
if (!rows || rows.length === 0) return 0;
const keep = [];
const removedIds = new Set();
for (const r of rows) {
if (matchesPreds(r, opts.preds)) removedIds.add(r.id);
else keep.push(r);
}
if (removedIds.size === 0) return 0;
next.set(name, keep);
const dirty = new Set();
applyDeleteCascade(next, name, removedIds, dirty);
commitSnapshot(next);
recordWrite(name);
for (const m of dirty) recordWrite(m);
return removedIds.size;
},
transaction(fn) {
const undoJobs = __aeVolatileQueue.snapshot();
txStack.push(tables);
txDirty.push(new Set());
let result;
try {
result = fn();
} catch (e) {
undoJobs();
tables = txStack.pop();
txDirty.pop();
if (e && e.__aeBail === true) return e.v;
throw e;
}
if (__ae_db_is_thenable(result)) {
undoJobs();
tables = txStack.pop();
txDirty.pop();
throw new Error("db.transaction callback must be synchronous");
}
if (result && result._tag === "Err") {
undoJobs();
tables = txStack.pop();
txDirty.pop();
return result;
}
const snapshot = txStack.pop();
const dirty = txDirty.pop();
if (txStack.length === 0) {
try {
persist(tables);
} catch (e) {
undoJobs();
tables = snapshot;
throw e;
}
if (dirty && dirty.size > 0) emitChange(Array.from(dirty));
} else if (dirty && dirty.size > 0) {
for (const m of dirty) txDirty[txDirty.length - 1].add(m);
}
return result;
},
reset() {
txStack.length = 0;
txDirty.length = 0;
commitSnapshot(new Map());
}
};
}
function createSqliteDb(SqliteCtor, dbPath) {
if (dbPath !== ":memory:" && typeof __aeNodeFs !== "undefined" && typeof path !== "undefined") {
__aeNodeFs.mkdirSync(path.dirname(dbPath), { recursive: true });
}
const conn = new SqliteCtor(dbPath);
try { conn.exec("PRAGMA foreign_keys = ON;"); } catch (_) {}
if (dbPath !== ":memory:") {
try {
conn.exec("PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL; PRAGMA busy_timeout = 5000;");
} catch (_) {}
}
const SQL_TYPE = { text: "TEXT", int: "INTEGER", bool: "INTEGER", real: "REAL", json: "TEXT" };
let schema = {};
let seq = 0;
let txDepth = 0;
const txDirty = [];
const listeners = new Set();
const stmtCache = new Map();
function emitChange(models) {
if (!models || models.length === 0) return;
for (const fn of listeners) {
try { fn(models); } catch (_) {}
}
}
function recordWrite(name) {
if (txDirty.length > 0) txDirty[txDirty.length - 1].add(String(name));
else emitChange([String(name)]);
}
const q = (ident) => '"' + String(ident).replace(/"/g, '""') + '"';
function prep(sql) {
let stmt = stmtCache.get(sql);
if (!stmt) {
stmt = conn.prepare(sql);
stmtCache.set(sql, stmt);
}
return stmt;
}
function tableOf(name) {
const t = schema[String(name)];
if (!t) throw new Error(`db: unknown table '${name}' (declare a model with an 'id' field)`);
return t;
}
function enc(f, value) {
const v = f.opt ? __ae_db_plain(value) : value;
if (v === undefined || v === null) return null;
switch (f.kind) {
case "bool": return v ? 1 : 0;
case "json": return JSON.stringify(v);
case "int":
case "real": return typeof v === "number" ? v : Number(v);
default: return typeof v === "string" ? v : String(v);
}
}
function dec(f, raw) {
if (raw === null || raw === undefined) {
if (f.opt) return None;
return f.def ? f.def() : null;
}
let v;
switch (f.kind) {
case "bool": v = Number(raw) !== 0; break;
case "json": v = JSON.parse(raw); break;
case "int":
case "real": v = Number(raw); break;
default: v = raw;
}
return f.opt ? some(v) : v;
}
function hydrate(t, row) {
const out = {};
for (const f of t.fields) out[f.name] = dec(f, row[f.name]);
return out;
}
function valueFor(f, record) {
const v = record[f.name];
return v === undefined && f.def ? f.def() : v;
}
function ensureIndexes(t) {
for (const f of t.cols) {
if (f.unique) {
conn.exec(`CREATE UNIQUE INDEX IF NOT EXISTS ${q("uidx_" + t.name + "_" + f.name)} ON ${q(t.name)}(${q(f.name)})`);
} else if (f.indexed) {
const name = f.name.toLowerCase() === "seq" ? "aether_seq_field_" + t.name : "idx_" + t.name + "_" + f.name;
conn.exec(`CREATE INDEX IF NOT EXISTS ${q(name)} ON ${q(t.name)}(${q(f.name)})`);
}
}
}
function columnDef(f) {
let def = `${q(f.name)} ${SQL_TYPE[f.kind]}`;
if (f.ref) {
const act = f.ref.onDelete === "cascade" ? "CASCADE" : f.ref.onDelete === "set_null" ? "SET NULL" : "RESTRICT";
def += ` REFERENCES ${q(f.ref.model)}(id) ON DELETE ${act}`;
}
return def;
}
function createTable(t) {
const cols = t.cols.map((f) => ", " + columnDef(f)).join("");
conn.exec(`CREATE TABLE IF NOT EXISTS ${q(t.name)} (id TEXT PRIMARY KEY, _seq INTEGER NOT NULL${cols})`);
conn.exec(`CREATE INDEX IF NOT EXISTS ${q("idx_" + t.name + "_seq")} ON ${q(t.name)}(_seq)`);
ensureIndexes(t);
}
function markDependentTablesDirty(parentName, visited = new Set()) {
for (const t of Object.values(schema)) {
if (visited.has(t.name)) continue;
for (const f of t.cols) {
if (f.ref && f.ref.model === parentName && (f.ref.onDelete === "cascade" || f.ref.onDelete === "set_null")) {
visited.add(t.name);
recordWrite(t.name);
if (f.ref.onDelete === "cascade") markDependentTablesDirty(t.name, visited);
break;
}
}
}
}
function insertRow(t, record, seqVal, conflict) {
const names = ["id", "_seq", ...t.cols.map((f) => f.name)];
const sql = `INSERT ${conflict}INTO ${q(t.name)} (${names.map(q).join(", ")}) VALUES (${names.map(() => "?").join(", ")})`;
return prep(sql).run(String(record.id), seqVal, ...t.cols.map((f) => enc(f, valueFor(f, record))));
}
function tableExists(name) {
return Boolean(prep("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?").get(String(name)));
}
function migrateLegacy() {
if (!tableExists("aether_records")) return;
const rows = conn.prepare("SELECT table_name, id, seq, data FROM aether_records ORDER BY seq ASC").all();
let moved = 0;
for (const r of rows) {
const t = schema[r.table_name];
if (!t) continue;
let rec;
try { rec = JSON.parse(r.data); } catch (_) { continue; }
if (!rec || typeof rec !== "object") continue;
if (rec.id === undefined || rec.id === null) rec.id = r.id;
insertRow(t, rec, Number(r.seq), "OR IGNORE ");
moved++;
}
const backup = tableExists("aether_records_v04") ? `aether_records_v04_${Date.now()}` : "aether_records_v04";
conn.exec("DROP INDEX IF EXISTS idx_aether_table_seq");
conn.exec(`ALTER TABLE aether_records RENAME TO ${q(backup)}`);
console.log(`[aether] Migrated ${moved} legacy record(s) into per-model tables (backup kept in '${backup}')`);
}
function migrate(nextSchema) {
schema = {};
for (const [name, def] of Object.entries(nextSchema || {})) {
const fields = def.fields;
schema[name] = {
name,
validate: def.validate,
fields,
cols: fields.filter((f) => f.name !== "id"),
byName: new Map(fields.map((f) => [f.name, f])),
};
}
stmtCache.clear();
conn.exec("BEGIN IMMEDIATE");
try {
const existingTables = [];
for (const t of Object.values(schema)) {
const info = conn.prepare(`PRAGMA table_info(${q(t.name)})`).all();
if (info.length === 0) createTable(t);
else existingTables.push([t, info]);
}
for (const [t, info] of existingTables) {
const existing = new Map(info.map((c) => [String(c.name), String(c.type || "").toUpperCase()]));
if (!existing.has("id") || !existing.has("_seq")) {
throw new Error(`table '${t.name}' already exists but was not created by Aether`);
}
const changed = t.cols.find((f) => existing.has(f.name) && existing.get(f.name) !== SQL_TYPE[f.kind]);
const added = t.cols.filter((f) => !existing.has(f.name));
const rowCount = changed || added.length
? Number(conn.prepare(`SELECT COUNT(*) AS c FROM ${q(t.name)}`).get().c)
: 0;
if (changed) {
if (rowCount > 0) {
throw new Error(
`field '${t.name}.${changed.name}' changed storage type from ${existing.get(changed.name)} to ${SQL_TYPE[changed.kind]} ` +
`but table '${t.name}' has ${rowCount} row(s); migrate the data manually or restore the previous field type`
);
}
conn.exec(`DROP TABLE ${q(t.name)}`);
createTable(t);
continue;
}
for (const f of added) {
if (rowCount > 0 && !f.opt && !f.def) {
throw new Error(
`model '${t.name}' added required field '${f.name}' but table '${t.name}' has ${rowCount} existing row(s); ` +
`give it a default ('${f.name}: Type = value') or make it Option<Type>`
);
}
conn.exec(`ALTER TABLE ${q(t.name)} ADD COLUMN ${columnDef(f)}`);
if (rowCount > 0 && f.def) {
conn.prepare(`UPDATE ${q(t.name)} SET ${q(f.name)} = ? WHERE ${q(f.name)} IS NULL`).run(enc(f, f.def()));
}
}
ensureIndexes(t);
}
migrateLegacy();
conn.exec("COMMIT");
} catch (e) {
try { conn.exec("ROLLBACK"); } catch (_) {}
throw new Error("Aether schema migration failed: " + (e && e.message ? e.message : e));
}
stmtCache.clear();
seq = 0;
for (const t of Object.values(schema)) {
const row = conn.prepare(`SELECT COALESCE(MAX(_seq), 0) AS m FROM ${q(t.name)}`).get();
seq = Math.max(seq, row ? Number(row.m) : 0);
}
}
function splitKey(t, k) {
if (t.byName.has(k)) return [k, "eq"];
for (const [suf, op] of [["_contains", "contains"], ["_gte", "gte"], ["_lte", "lte"], ["_gt", "gt"], ["_lt", "lt"], ["_ne", "ne"], ["_in", "in"]]) {
if (k.endsWith(suf) && k.length > suf.length) return [k.slice(0, -suf.length), op];
}
return [k, "eq"];
}
function buildQuery(t, filters, allowOrder, allowPaging) {
const clauses = [];
const params = [];
let orderSql = " ORDER BY _seq ASC";
let limit = null;
let offset = null;
for (const k of Object.keys(filters || {})) {
if ((k === "order_by" || k === "limit" || k === "offset") && !t.byName.has(k)) {
const val = filters[k];
if (k === "order_by") {
if (!allowOrder) throw new Error(`db: 'order_by' is not supported here`);
if (val !== undefined && val !== null && val !== "") {
const raw = String(val);
const desc = raw.startsWith("-");
const col = desc ? raw.slice(1) : raw;
const f = t.byName.get(col);
if (!f) throw new Error(`db: model '${t.name}' has no field '${col}' for order_by`);
if (f.kind === "json") throw new Error(`db: field '${t.name}.${col}' is not a scalar column and cannot be ordered`);
orderSql = ` ORDER BY ${q(col)} ${desc ? "DESC" : "ASC"}, _seq ASC`;
}
} else if (k === "limit") {
if (!allowPaging) throw new Error(`db: 'limit' is only supported on db.where`);
if (val !== undefined && val !== null) {
if (typeof val !== "number" || !Number.isInteger(val) || val < 0) throw new Error(`db: 'limit' must be a non-negative Int`);
limit = val;
}
} else if (k === "offset") {
if (!allowPaging) throw new Error(`db: 'offset' is only supported on db.where`);
if (val !== undefined && val !== null) {
if (typeof val !== "number" || !Number.isInteger(val) || val < 0) throw new Error(`db: 'offset' must be a non-negative Int`);
offset = val;
}
}
continue;
}
const [col, op] = splitKey(t, k);
const f = t.byName.get(col);
if (!f) throw new Error(`db: model '${t.name}' has no field '${col}'`);
if (f.kind === "json") throw new Error(`db: field '${t.name}.${col}' is not a scalar column and cannot be filtered`);
const val = filters[k];
if (op === "eq") {
const raw = enc({ kind: f.kind, opt: true }, val);
if (raw === null) clauses.push(`${q(col)} IS NULL`);
else { clauses.push(`${q(col)} = ?`); params.push(raw); }
} else if (op === "ne") {
const raw = enc({ kind: f.kind, opt: true }, val);
if (raw === null) clauses.push(`${q(col)} IS NOT NULL`);
else { clauses.push(`(${q(col)} IS NULL OR ${q(col)} != ?)`); params.push(raw); }
} else if (op === "contains") {
const esc = String(val ?? "").toLowerCase().replace(/[\\%_]/g, "\\$&");
clauses.push(`LOWER(${q(col)}) LIKE ? ESCAPE '\\'`);
params.push(`%${esc}%`);
} else if (op === "in") {
if (!Array.isArray(val)) throw new Error(`db: '_in' filter on '${t.name}.${col}' expects a List`);
const encoded = val.map((item) => enc({ kind: f.kind, opt: true }, item));
const hasNull = encoded.some((x) => x === null);
const nonNull = encoded.filter((x) => x !== null);
if (!hasNull && nonNull.length === 0) {
clauses.push("1 = 0");
} else {
const parts = [];
if (hasNull) parts.push(`${q(col)} IS NULL`);
if (nonNull.length > 0) {
parts.push(`${q(col)} IN (${nonNull.map(() => "?").join(", ")})`);
params.push(...nonNull);
}
clauses.push(parts.length > 1 ? `(${parts.join(" OR ")})` : parts[0]);
}
} else {
const raw = enc({ kind: f.kind, opt: true }, val);
if (raw === null) {
clauses.push("1 = 0");
} else {
const sym = op === "gt" ? ">" : op === "gte" ? ">=" : op === "lt" ? "<" : "<=";
clauses.push(`${q(col)} ${sym} ?`);
params.push(raw);
}
}
}
const whereSql = clauses.length ? " WHERE " + clauses.join(" AND ") : "";
let pageSql = "";
if (allowPaging) {
if (limit !== null && offset !== null) {
pageSql = " LIMIT ? OFFSET ?";
params.push(limit, offset);
} else if (limit !== null) {
pageSql = " LIMIT ?";
params.push(limit);
} else if (offset !== null) {
pageSql = " LIMIT -1 OFFSET ?";
params.push(offset);
}
}
return { whereSql, orderSql: allowOrder ? orderSql : "", pageSql, params };
}
function rollbackTo(depth) {
if (depth === 0) {
conn.exec("ROLLBACK");
} else {
conn.exec(`ROLLBACK TO SAVEPOINT ae_${depth}`);
conn.exec(`RELEASE SAVEPOINT ae_${depth}`);
}
}
let jobStore;
return {
driver: "sqlite",
__queueStore(create = true) {
if (jobStore) return jobStore;
if (!create && !tableExists("orkalio:jobs")) return null;
const store = __ae_sqlite_queue(conn, prep, dbPath !== ":memory:");
if (!txDepth) jobStore = store;
return store;
},
__queueStorage: dbPath === ":memory:" ? "memory" : "sqlite",
__resetQueue() { this.__queueStore(false)?.reset(); },
__onChange(fn) {
listeners.add(fn);
return () => listeners.delete(fn);
},
__init(nextSchema) {
migrate(nextSchema);
},
all(name) {
const t = tableOf(name);
return prep(`SELECT * FROM ${q(t.name)} ORDER BY _seq ASC`).all().map((r) => hydrate(t, r));
},
find(name, id) {
const t = tableOf(name);
const row = prep(`SELECT * FROM ${q(t.name)} WHERE id = ?`).get(String(id));
return row ? some(hydrate(t, row)) : None;
},
exists(name, id) {
const t = tableOf(name);
return Boolean(prep(`SELECT 1 AS x FROM ${q(t.name)} WHERE id = ?`).get(String(id)));
},
children(name, fkField, parentId) {
return this.where(name, { [String(fkField)]: parentId });
},
parent(name, fkId) {
if (fkId === null || fkId === undefined || (fkId && fkId._tag === "None")) return None;
const key = fkId && fkId._tag === "Some" ? fkId.value : fkId;
if (key === null || key === undefined || key === "") return None;
return this.find(name, key);
},
where(name, filters) {
const t = tableOf(name);
const b = buildQuery(t, filters, true, true);
return prep(`SELECT * FROM ${q(t.name)}${b.whereSql}${b.orderSql}${b.pageSql}`).all(...b.params).map((r) => hydrate(t, r));
},
first(name, filters) {
const t = tableOf(name);
const b = buildQuery(t, filters, true, false);
const row = prep(`SELECT * FROM ${q(t.name)}${b.whereSql}${b.orderSql} LIMIT 1`).get(...b.params);
return row ? some(hydrate(t, row)) : None;
},
count(name, filters) {
const t = tableOf(name);
const b = buildQuery(t, filters, false, false);
const row = prep(`SELECT COUNT(*) AS c FROM ${q(t.name)}${b.whereSql}`).get(...b.params);
return row ? Number(row.c) : 0;
},
search(name, query, opts) {
const t = tableOf(name);
const needle = String(query ?? "").trim().toLowerCase();
const o = opts || {};
const params = [];
let whereSql = "";
if (needle.length > 0) {
const textCols = t.fields.filter((f) => f.kind === "text" || f.kind === "json");
if (textCols.length === 0) return [];
const pat = `%${needle}%`;
whereSql = " WHERE (" + textCols.map((f) => {
params.push(pat);
return `LOWER(COALESCE(CAST(${q(f.name)} AS TEXT), '')) LIKE ?`;
}).join(" OR ") + ")";
}
let pageSql = "";
if (o.limit != null) {
pageSql += ` LIMIT ${Math.max(0, Number(o.limit) || 0)}`;
if (o.offset != null) pageSql += ` OFFSET ${Math.max(0, Number(o.offset) || 0)}`;
} else if (o.offset != null) {
pageSql += ` LIMIT -1 OFFSET ${Math.max(0, Number(o.offset) || 0)}`;
}
return prep(`SELECT * FROM ${q(t.name)}${whereSql} ORDER BY _seq ASC${pageSql}`).all(...params).map((r) => hydrate(t, r));
},
insert(name, record) {
const t = tableOf(name);
t.validate?.(record);
if (!record || record.id === undefined || record.id === null) {
throw new Error(`db.insert("${t.name}") requires a record with an 'id'`);
}
if (prep(`SELECT 1 AS x FROM ${q(t.name)} WHERE id = ?`).get(String(record.id))) {
throw Object.assign(new Error(`db.insert failed: duplicate id '${record.id}' in table '${t.name}' (use db.upsert to replace)`), { __aeConflict: true });
}
insertRow(t, record, ++seq, "");
recordWrite(t.name);
return record;
},
upsert(name, record) {
const t = tableOf(name);
t.validate?.(record);
if (!record || record.id === undefined || record.id === null) {
throw new Error(`db.upsert("${t.name}") requires a record with an 'id'`);
}
const names = ["id", "_seq", ...t.cols.map((f) => f.name)];
const action = t.cols.length
? "DO UPDATE SET " + t.cols.map((f) => `${q(f.name)} = excluded.${q(f.name)}`).join(", ")
: "DO NOTHING";
const sql = `INSERT INTO ${q(t.name)} (${names.map(q).join(", ")}) VALUES (${names.map(() => "?").join(", ")}) ON CONFLICT(id) ${action}`;
prep(sql).run(String(record.id), ++seq, ...t.cols.map((f) => enc(f, valueFor(f, record))));
recordWrite(t.name);
return record;
},
update(name, id, record) {
const t = tableOf(name);
t.validate?.(record);
if (t.cols.length === 0) return record;
const sql = `UPDATE ${q(t.name)} SET ${t.cols.map((f) => `${q(f.name)} = ?`).join(", ")} WHERE id = ?`;
const res = prep(sql).run(...t.cols.map((f) => enc(f, valueFor(f, record))), String(id));
if (Number(res && res.changes) > 0) recordWrite(t.name);
return record;
},
patch(name, id, fields) {
const t = tableOf(name);
t.validate?.(fields);
const keys = Object.keys(fields || {}).filter((k) => k !== "id");
if (keys.length === 0) {
const cur = prep(`SELECT * FROM ${q(t.name)} WHERE id = ?`).get(String(id));
return cur ? some(hydrate(t, cur)) : None;
}
const cols = keys.map((k) => {
const f = t.byName.get(k);
if (!f) throw new Error(`db.patch: model '${t.name}' has no field '${k}'`);
return f;
});
const sql = `UPDATE ${q(t.name)} SET ${cols.map((f) => `${q(f.name)} = ?`).join(", ")} WHERE id = ?`;
const res = prep(sql).run(...cols.map((f) => enc(f, fields[f.name])), String(id));
if (Number(res && res.changes) === 0) return None;
recordWrite(t.name);
const updated = prep(`SELECT * FROM ${q(t.name)} WHERE id = ?`).get(String(id));
return updated ? some(hydrate(t, updated)) : None;
},
delete(name, id) {
const t = tableOf(name);
const res = prep(`DELETE FROM ${q(t.name)} WHERE id = ?`).run(String(id));
const deleted = Number(res && res.changes) > 0;
if (deleted) {
recordWrite(t.name);
markDependentTablesDirty(t.name);
}
return deleted;
},
delete_where(name, filters) {
const t = tableOf(name);
const b = buildQuery(t, filters || {}, false, false);
const res = prep(`DELETE FROM ${q(t.name)}${b.whereSql}`).run(...b.params);
const count = Number(res && res.changes) || 0;
if (count > 0) {
recordWrite(t.name);
markDependentTablesDirty(t.name);
}
return count;
},
transaction(fn) {
const depth = txDepth;
conn.exec(depth === 0 ? "BEGIN IMMEDIATE" : `SAVEPOINT ae_${depth}`);
txDepth = depth + 1;
txDirty.push(new Set());
let result;
try {
result = fn();
} catch (e) {
txDepth = depth;
txDirty.pop();
rollbackTo(depth);
if (e && e.__aeBail === true) return e.v;
throw e;
}
txDepth = depth;
if (__ae_db_is_thenable(result)) {
txDirty.pop();
rollbackTo(depth);
throw new Error("db.transaction callback must be synchronous");
}
if (result && result._tag === "Err") {
txDirty.pop();
rollbackTo(depth);
return result;
}
conn.exec(depth === 0 ? "COMMIT" : `RELEASE SAVEPOINT ae_${depth}`);
const dirty = txDirty.pop();
if (depth === 0) {
if (dirty && dirty.size > 0) emitChange(Array.from(dirty));
} else if (dirty && dirty.size > 0 && txDirty.length > 0) {
for (const m of dirty) txDirty[txDirty.length - 1].add(m);
}
return result;
},
reset() {
if (txDepth > 0) {
try { conn.exec("ROLLBACK"); } catch (_) {}
txDepth = 0;
}
txDirty.length = 0;
try { conn.exec("PRAGMA foreign_keys = OFF;"); } catch (_) {}
try {
for (const t of Object.values(schema)) conn.exec(`DELETE FROM ${q(t.name)}`);
} finally {
try { conn.exec("PRAGMA foreign_keys = ON;"); } catch (_) {}
}
seq = 0;
},
close() {
if (typeof conn.close === "function") conn.close();
}
};
}
async function createAetherDb() {
const isMemory = typeof process !== "undefined" && process.env.AETHER_DB_MEMORY === "1";
const envDriver = typeof process !== "undefined" ? process.env.AETHER_DB_DRIVER : "";
const envPath = typeof process !== "undefined" ? process.env.AETHER_DB_PATH : "";
const wantJson = envDriver === "json" || (!isMemory && envPath && envPath.endsWith(".json"));
if (!wantJson) {
let SqliteCtor = null;
if (typeof Bun !== "undefined") {
try {
const mod = await import("bun:sqlite");
if (mod && mod.Database) SqliteCtor = mod.Database;
} catch (_) {}
}
if (!SqliteCtor) {
try {
const mod = await import("node:sqlite");
if (mod && mod.DatabaseSync) SqliteCtor = mod.DatabaseSync;
} catch (_) {}
}
if (SqliteCtor) {
const dbPath = isMemory
? ":memory:"
: (envPath || (typeof path !== "undefined" && typeof process !== "undefined"
? path.resolve(process.cwd(), ".aether-data/aether.db")
: ":memory:"));
return createSqliteDb(SqliteCtor, dbPath);
}
}
const jsonPath = isMemory
? null
: (envPath || (typeof path !== "undefined" && typeof process !== "undefined" && typeof __aeNodeFs !== "undefined"
? path.resolve(process.cwd(), ".aether-data/db.json")
: null));
return createJsonDb(jsonPath);
}
const db = await createAetherDb();
const __aeAuthStore = new AsyncLocalStorage();
const __aeAuthSecret = (typeof process !== "undefined" && process.env.AETHER_AUTH_SECRET)
|| crypto.randomBytes(32).toString("hex");
let __aeTestAuthUser = null;
function __aeSignPayload(payload) {
const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
const sig = crypto.createHmac("sha256", __aeAuthSecret).update(body).digest("base64url");
return `${body}.${sig}`;
}
function __aeVerifyToken(token) {
if (typeof token !== "string") return null;
const dot = token.indexOf(".");
if (dot <= 0) return null;
const body = token.slice(0, dot);
const sig = token.slice(dot + 1);
const expected = crypto.createHmac("sha256", __aeAuthSecret).update(body).digest("base64url");
const a = Buffer.from(sig, "utf8");
const b = Buffer.from(expected, "utf8");
if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
try {
const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
if (!data || typeof data.id !== "string" || typeof data.role !== "string") return null;
if (typeof data.exp === "number" && Date.now() > data.exp) return null;
return { id: data.id, role: data.role };
} catch (_) {
return null;
}
}
const auth = {
get user() {
const store = __aeAuthStore.getStore();
if (store !== undefined) return store.user;
return __aeTestAuthUser;
},
get admin() {
const u = this.user;
return Boolean(u && u.role === "admin");
},
issue_token(id, role = "user", ttlMs = 7 * 24 * 60 * 60 * 1000) {
const nowMs = Date.now();
return __aeSignPayload({ id: String(id), role: String(role), iat: nowMs, exp: nowMs + Number(ttlMs) });
},
verify_token(token) {
const verified = __aeVerifyToken(token);
return verified ? some(verified) : None;
},
hash_password(password) {
const salt = crypto.randomBytes(16).toString("hex");
const derived = crypto.scryptSync(String(password), salt, 64).toString("hex");
return `scrypt$${salt}$${derived}`;
},
verify_password(password, stored) {
const parts = String(stored || "").split("$");
if (parts.length !== 3 || parts[0] !== "scrypt") return false;
const [, salt, hex] = parts;
if (!salt || !hex || hex.length !== 128) return false;
try {
const derived = crypto.scryptSync(String(password), salt, 64);
const expected = Buffer.from(hex, "hex");
return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
} catch (_) {
return false;
}
},
hmac_sha256(secret, payload) {
return crypto.createHmac("sha256", String(secret)).update(String(payload)).digest("hex");
},
timing_safe_eq(a, b) {
const ba = Buffer.from(String(a ?? ""), "utf8");
const bb = Buffer.from(String(b ?? ""), "utf8");
if (ba.length !== bb.length) return false;
return crypto.timingSafeEqual(ba, bb);
},
act_as(id, role = "user") {
__aeTestAuthUser = { id: String(id), role: String(role) };
},
clear() {
__aeTestAuthUser = null;
},
};
const __aeMemFs = new Map();
function __aeFsSafeRel(rel) {
const clean = String(rel || "").replace(/\\/g, "/").replace(/^\/+/, "");
if (!clean || clean.split("/").some((seg) => seg === ".." || seg === ".")) {
return null;
}
return clean;
}
function __aeFsResolve(rel) {
const clean = __aeFsSafeRel(rel);
if (!clean) return null;
const root = (typeof process !== "undefined" && process.env && process.env.AETHER_FS_ROOT)
? path.resolve(process.env.AETHER_FS_ROOT)
: path.resolve(process.cwd(), ".aether-data/files");
const full = path.resolve(root, clean);
if (full !== root && !full.startsWith(root + path.sep)) return null;
return { root, full, clean };
}
const fs = {
read_text(rel) {
const isMem = typeof process !== "undefined" && process.env && process.env.AETHER_DB_MEMORY === "1";
const clean = __aeFsSafeRel(rel);
if (!clean) return err("Invalid or unsafe file path");
if (isMem || typeof __aeNodeFs === "undefined") {
return __aeMemFs.has(clean) ? ok(__aeMemFs.get(clean)) : err(`File not found: ${clean}`);
}
const target = __aeFsResolve(clean);
if (!target) return err("Invalid or unsafe file path");
try {
return ok(__aeNodeFs.readFileSync(target.full, "utf8"));
} catch (e) {
return err(`fs.read_text failed: ${e && e.message ? e.message : e}`);
}
},
write_text(rel, content) {
const isMem = typeof process !== "undefined" && process.env && process.env.AETHER_DB_MEMORY === "1";
const clean = __aeFsSafeRel(rel);
if (!clean) return err("Invalid or unsafe file path");
if (isMem || typeof __aeNodeFs === "undefined") {
__aeMemFs.set(clean, String(content ?? ""));
return ok(true);
}
const target = __aeFsResolve(clean);
if (!target) return err("Invalid or unsafe file path");
try {
__aeNodeFs.mkdirSync(path.dirname(target.full), { recursive: true });
__aeNodeFs.writeFileSync(target.full, String(content ?? ""), "utf8");
return ok(true);
} catch (e) {
return err(`fs.write_text failed: ${e && e.message ? e.message : e}`);
}
},
exists(rel) {
const isMem = typeof process !== "undefined" && process.env && process.env.AETHER_DB_MEMORY === "1";
const clean = __aeFsSafeRel(rel);
if (!clean) return false;
if (isMem || typeof __aeNodeFs === "undefined") return __aeMemFs.has(clean);
const target = __aeFsResolve(clean);
return Boolean(target && __aeNodeFs.existsSync(target.full));
},
delete(rel) {
const isMem = typeof process !== "undefined" && process.env && process.env.AETHER_DB_MEMORY === "1";
const clean = __aeFsSafeRel(rel);
if (!clean) return err("Invalid or unsafe file path");
if (isMem || typeof __aeNodeFs === "undefined") {
return ok(__aeMemFs.delete(clean));
}
const target = __aeFsResolve(clean);
if (!target) return err("Invalid or unsafe file path");
try {
if (!__aeNodeFs.existsSync(target.full)) return ok(false);
__aeNodeFs.unlinkSync(target.full);
return ok(true);
} catch (e) {
return err(`fs.delete failed: ${e && e.message ? e.message : e}`);
}
},
};
function __ae_fs_reset() { __aeMemFs.clear(); }
const __aeTestHttpHeaders = new Map();
const http = {
header(name) {
const k = String(name || "").toLowerCase();
const store = __aeAuthStore.getStore();
if (store && store.req && store.req.headers) {
const v = store.req.headers[k];
if (v !== undefined) return some(Array.isArray(v) ? v.join(", ") : String(v));
}
if (__aeTestHttpHeaders.has(k)) return some(__aeTestHttpHeaders.get(k));
return None;
},
cookie(name) {
const target = String(name || "").trim();
if (!target) return None;
const hdr = http.header("cookie");
if (!hdr || hdr._tag !== "Some") return None;
for (const part of String(hdr.value).split(";")) {
const eq = part.indexOf("=");
if (eq < 0) continue;
if (part.slice(0, eq).trim() === target) {
try { return some(decodeURIComponent(part.slice(eq + 1).trim())); }
catch (_) { return some(part.slice(eq + 1).trim()); }
}
}
return None;
},
method() {
const store = __aeAuthStore.getStore();
return (store && store.req && store.req.method) || "";
},
path() {
const store = __aeAuthStore.getStore();
return (store && store.req && store.req.path) || "";
},
ip() {
const store = __aeAuthStore.getStore();
return (store && store.req && store.req.ip) || "";
},
set_header(name, val) {
__aeTestHttpHeaders.set(String(name || "").toLowerCase(), String(val ?? ""));
},
clear() {
__aeTestHttpHeaders.clear();
},
};
function __ae_http_reset() { __aeTestHttpHeaders.clear(); }
const __aeEnvOverrides = new Map();
const env = {
get(key) {
const k = String(key);
if (__aeEnvOverrides.has(k)) return some(__aeEnvOverrides.get(k));
const v = typeof process !== "undefined" && process.env ? process.env[k] : undefined;
return v !== undefined ? some(String(v)) : None;
},
require(key) {
const found = env.get(key);
return found._tag === "Some" ? ok(found.value) : err(`Missing required environment variable '${key}'`);
},
set(key, value) {
__aeEnvOverrides.set(String(key), String(value));
},
};
function __ae_env_reset() { __aeEnvOverrides.clear(); }
const __aeWsRooms = new Map();
function __aeWsJoin(channel, client) {
const ch = String(channel || "default");
if (!__aeWsRooms.has(ch)) __aeWsRooms.set(ch, new Set());
__aeWsRooms.get(ch).add(client);
return __aeWsRooms.get(ch).size;
}
function __aeWsLeave(channel, client) {
const ch = String(channel || "default");
const set = __aeWsRooms.get(ch);
if (!set) return 0;
set.delete(client);
if (set.size === 0) __aeWsRooms.delete(ch);
return set.size;
}
function __aeWsBroadcast(channel, payload) {
const ch = String(channel || "default");
const set = __aeWsRooms.get(ch);
if (!set || set.size === 0) return 0;
const frame = JSON.stringify({ channel: ch, payload: String(payload), presence: set.size, ts: Date.now() });
let count = 0;
for (const client of Array.from(set)) {
try { client.send(frame); count++; } catch (_) { set.delete(client); }
}
return count;
}
function __aeWsStats(filterChannel) {
const channels = {};
let total = 0;
for (const [ch, set] of __aeWsRooms.entries()) {
if (!filterChannel || filterChannel === ch) channels[ch] = set.size;
total += set.size;
}
return { channels, total };
}
const realtime = {
async publish(channel, payload) {
__aeWsBroadcast(channel, payload);
return true;
},
async presence(channel) {
const set = __aeWsRooms.get(String(channel || "default"));
return set ? set.size : 0;
},
};
function __ae_sqlite_queue(conn, prep, persistent) {
conn.exec(`
    CREATE TABLE IF NOT EXISTS "orkalio:jobs" (
      seq INTEGER PRIMARY KEY AUTOINCREMENT,
      id TEXT NOT NULL UNIQUE, topic TEXT NOT NULL, payload TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      attempts INTEGER NOT NULL DEFAULT 0, max_attempts INTEGER NOT NULL,
      owner TEXT, lease_until INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS "orkalio:runnable" ON "orkalio:jobs"(seq) WHERE status != 'dead';
    CREATE TABLE IF NOT EXISTS "orkalio:queue_totals" (
      id INTEGER PRIMARY KEY, completed INTEGER NOT NULL DEFAULT 0
    );
    INSERT OR IGNORE INTO "orkalio:queue_totals"(id) VALUES(1);
  `);
const deadline = () => Date.now() + 30000;
const changed = result => Number(result.changes) === 1;
return {
storage: persistent ? "sqlite" : "memory",
reset() {
conn.exec('DELETE FROM "orkalio:jobs"; UPDATE "orkalio:queue_totals" SET completed=0 WHERE id=1;');
},
insert(id, topic, payload, limit) {
prep('INSERT INTO "orkalio:jobs"(id,topic,payload,max_attempts) VALUES(?,?,?,?)').run(id, topic, payload, limit);
},
retry(id) {
return changed(prep(`UPDATE "orkalio:jobs" SET status='pending', attempts=0, owner=NULL, lease_until=0
        WHERE id=? AND status='dead'`).run(id));
},
count(status, topic) {
const sql = 'SELECT count(*) AS n FROM "orkalio:jobs" WHERE status=?';
const row = topic ? prep(sql + ' AND topic=?').get(status, topic) : prep(sql).get(status);
return Number(row.n);
},
stats() {
const row = prep(`SELECT count(*) FILTER (WHERE status='pending') AS pending,
        count(*) FILTER (WHERE status='running') AS running,
        count(*) FILTER (WHERE status='dead') AS dead,
        (SELECT completed FROM "orkalio:queue_totals" WHERE id=1) AS completed FROM "orkalio:jobs"`).get();
return row;
},
*batch(workers) {
const topics = Array.from(workers.keys());
const end = prep(`SELECT MAX(seq) AS seq FROM "orkalio:jobs" WHERE status != 'dead'`).get().seq;
if (!end) return;
const next = prep(`SELECT seq,id,topic,payload FROM "orkalio:jobs"
        WHERE status != 'dead' AND seq > ? AND seq <= ? AND lease_until <= ?
        AND topic IN (${topics.map(() => "?").join(",")}) ORDER BY seq LIMIT 1`);
let cursor = 0;
while (cursor < end) {
const now = Date.now();
const row = next.get(cursor, end, now, ...topics);
if (!row) break;
cursor = row.seq;
const owner = uid();
const claim = prep(`UPDATE "orkalio:jobs" SET status='running', owner=?, lease_until=?
          WHERE seq=? AND status != 'dead' AND lease_until <= ?`).run(owner, deadline(), cursor, now);
if (changed(claim)) yield { ...row, owner };
}
},
renew(job) {
return changed(prep('UPDATE "orkalio:jobs" SET lease_until=? WHERE seq=? AND owner=?')
.run(deadline(), job.seq, job.owner));
},
fail(job) {
const row = prep(`UPDATE "orkalio:jobs" SET attempts=attempts+1,
        status=CASE WHEN attempts+1 >= max_attempts THEN 'dead' ELSE 'running' END,
        lease_until=? WHERE seq=? AND owner=? RETURNING status`).get(deadline(), job.seq, job.owner);
if (!row) return "lost";
return row.status === "dead" ? "dead" : "retry";
},
complete(job) {
return db.transaction(() => {
const removed = prep('DELETE FROM "orkalio:jobs" WHERE seq=? AND owner=?').run(job.seq, job.owner);
if (!changed(removed)) return false;
prep('UPDATE "orkalio:queue_totals" SET completed=completed+1 WHERE id=1').run();
return true;
});
},
};
}
function __ae_memory_queue() {
let jobs = new Map();
let completed = 0;
let sequence = 0;
return {
storage: "memory",
reset() { jobs.clear(); completed = sequence = 0; },
snapshot() {
const old = new Map(jobs);
return () => { jobs = old; };
},
insert(id, topic, payload, limit) {
jobs.set(id, { seq: ++sequence, id, topic, payload, limit, attempts: 0, status: "pending" });
},
retry(id) {
const job = jobs.get(id);
if (!job || job.status !== "dead") return false;
jobs.set(id, { ...job, status: "pending", attempts: 0 });
return true;
},
count(status, topic) {
let n = 0;
for (const j of jobs.values()) if (j.status === status && (!topic || topic === j.topic)) n++;
return n;
},
stats() {
return { pending: this.count("pending"), running: this.count("running"), dead: this.count("dead"), completed };
},
*batch(workers) {
for (const job of Array.from(jobs.values())) {
if (job.status !== "pending" || !workers.has(job.topic)) continue;
job.status = "running";
yield job;
}
},
fail(job) {
if (++job.attempts < job.limit) return "retry";
job.status = "dead";
return "dead";
},
complete(job) { jobs.delete(job.id); completed++; return true; },
};
}
let __aeQueueWorkers = new Map();
let __aeQueueRunning = false;
const __aeVolatileQueue = db.__queueStore ? null : __ae_memory_queue();
function __ae_queue_store() { return __aeVolatileQueue || db.__queueStore(); }
function __ae_queue_register(workers) {
__aeQueueWorkers = new Map(workers.map(w => [w.topic, w]));
if (workers.length) __ae_queue_store();
}
function __ae_queue_reset() { __aeVolatileQueue ? __aeVolatileQueue.reset() : db.__resetQueue(); }
function __ae_queue_stats() {
const store = __aeVolatileQueue || db.__queueStore(false);
const { pending, running, completed, dead } = store
? store.stats() : { pending: 0, running: 0, completed: 0, dead: 0 };
return {
pending, running, completed, dead, total: pending + running + completed + dead,
storage: store ? store.storage : db.__queueStorage, workers: Array.from(__aeQueueWorkers.keys()),
};
}
async function __ae_run_job(store, job) {
const worker = __aeQueueWorkers.get(job.topic);
let owns = true;
const timer = store.renew && setInterval(() => {
try { owns = owns && store.renew(job); } catch (_) { owns = false; }
}, 10000);
try {
while (owns) {
let failed;
try {
const result = await worker.run(job.payload);
failed = result && result._tag === "Err";
} catch (_) {
failed = true;
}
if (!owns) return false;
if (!failed) return store.complete(job);
const outcome = store.fail(job);
if (outcome !== "retry") return outcome === "dead";
}
return false;
} finally {
if (timer) clearInterval(timer);
}
}
const queue = {
enqueue(topic, payload) {
const name = String(topic || "default");
const worker = __aeQueueWorkers.get(name);
const id = "job-" + uid();
__ae_queue_store().insert(id, name, String(payload ?? ""), worker ? worker.retries : 3);
return id;
},
retry(id) { return __ae_queue_store().retry(String(id)); },
pending(topic) { return __ae_queue_store().count("pending", topic); },
dead_letters(topic) { return __ae_queue_store().count("dead", topic); },
async drain() {
if (__aeQueueRunning || !__aeQueueWorkers.size) return 0;
__aeQueueRunning = true;
let processed = 0;
try {
const store = __ae_queue_store();
for (const job of store.batch(__aeQueueWorkers)) {
if (await __ae_run_job(store, job)) processed++;
}
return processed;
} finally {
__aeQueueRunning = false;
}
},
};
function Todo(input = {}) {
const id = input.id;
const title = input.title;
const priority = (input.priority !== undefined && input.priority !== null) ? input.priority : "Media";
const category = (input.category !== undefined && input.category !== null) ? input.category : "Sin categoría";
const done = (input.done !== undefined && input.done !== null) ? input.done : false;
const pinned = (input.pinned !== undefined && input.pinned !== null) ? input.pinned : false;
const archived = (input.archived !== undefined && input.archived !== null) ? input.archived : false;
const created_at = (input.created_at !== undefined && input.created_at !== null) ? input.created_at : 0;
return __ae_validate_Todo({ id, title, priority, category, done, pinned, archived, created_at });
}
function __ae_validate_Todo(__aeRow) {
if (Object.prototype.hasOwnProperty.call(__aeRow, "title")) {
const title = __aeRow.title;
if (!((len(title) >= 1))) throw Object.assign(new Error("Model constraint failed on Todo.title"), { __aeValidation: true });
}
return __aeRow;
}
function __ae_decode_Todo(v, p = "Todo") {
const o = __ae_dec_object(v, p, "Todo");
const input = {};
let f;
f = __ae_own(o, "id");
if (f === undefined || f === null) __ae_fail(p + ".id", "missing required field");
input.id = __ae_dec_string(f, p + ".id");
f = __ae_own(o, "title");
if (f === undefined || f === null) __ae_fail(p + ".title", "missing required field");
input.title = __ae_dec_string(f, p + ".title");
f = __ae_own(o, "priority");
if (f !== undefined && f !== null) input.priority = __ae_dec_string(f, p + ".priority");
f = __ae_own(o, "category");
if (f !== undefined && f !== null) input.category = __ae_dec_string(f, p + ".category");
f = __ae_own(o, "done");
if (f !== undefined && f !== null) input.done = __ae_dec_bool(f, p + ".done");
f = __ae_own(o, "pinned");
if (f !== undefined && f !== null) input.pinned = __ae_dec_bool(f, p + ".pinned");
f = __ae_own(o, "archived");
if (f !== undefined && f !== null) input.archived = __ae_dec_bool(f, p + ".archived");
f = __ae_own(o, "created_at");
if (f !== undefined && f !== null) input.created_at = __ae_dec_int(f, p + ".created_at");
try {
return Todo(input);
} catch (e) {
return __ae_fail(p, __ae_errmsg(e));
}
}
function TodoSummary(input = {}) {
const pending = input.pending;
const completed = input.completed;
const total = input.total;
return { pending, completed, total };
}
function __ae_decode_TodoSummary(v, p = "TodoSummary") {
const o = __ae_dec_object(v, p, "TodoSummary");
const input = {};
let f;
f = __ae_own(o, "pending");
if (f === undefined || f === null) __ae_fail(p + ".pending", "missing required field");
input.pending = __ae_dec_int(f, p + ".pending");
f = __ae_own(o, "completed");
if (f === undefined || f === null) __ae_fail(p + ".completed", "missing required field");
input.completed = __ae_dec_int(f, p + ".completed");
f = __ae_own(o, "total");
if (f === undefined || f === null) __ae_fail(p + ".total", "missing required field");
input.total = __ae_dec_int(f, p + ".total");
try {
return TodoSummary(input);
} catch (e) {
return __ae_fail(p, __ae_errmsg(e));
}
}
function normalize_todo(raw) {
return Todo({ id: raw.id, title: raw.title, priority: raw.priority, category: raw.category, done: raw.done, pinned: raw.pinned, archived: raw.archived, created_at: raw.created_at });
}
function is_valid_priority(priority) {
return ((__ae_eq(priority, "Alta") || __ae_eq(priority, "Media")) || __ae_eq(priority, "Baja"));
}
function is_valid_category(category) {
return (((__ae_eq(category, "Sin categoría") || __ae_eq(category, "Trabajo")) || __ae_eq(category, "Personal")) || __ae_eq(category, "Estudio"));
}
function validate_todo_fields(title, priority, category) {
const clean = title.trim();
if (((len(clean) < 1) || (len(clean) > 120))) {
return err("Escribe un título de 1 a 120 caracteres.");
}
if ((!is_valid_priority(priority))) {
return err("Selecciona una prioridad válida.");
}
if ((!is_valid_category(category))) {
return err("Selecciona una categoría válida.");
}
return ok(clean);
}
const Todos = {
list() {
const normalized = db.all("Todo").map((row) => (normalize_todo(row)));
return ok(normalized);
},
create(id, title, priority, category) {
let __d_4325;
if ((len(id.trim()) > 0)) {
__d_4325 = id.trim();
} else {
__d_4325 = uid();
}
const safe_id = __d_4325;
{
const __m_4394 = db.find("Todo", safe_id);
if (__m_4394 && __m_4394._tag === "Some") {
const existing = __m_4394.value;
return ok(normalize_todo(existing));
}
else if (__m_4394 && __m_4394._tag === "None") {
}
else { throw new Error("Non-exhaustive match"); }
}
{
const __m_4515 = validate_todo_fields(title, priority, category);
if (__m_4515 && __m_4515._tag === "Err") {
const msg = __m_4515.error;
return err(msg);
}
else if (__m_4515 && __m_4515._tag === "Ok") {
const clean_title = __m_4515.value;
const todo = Todo({ id: safe_id, title: clean_title, priority: priority, category: category, done: false, pinned: false, archived: false, created_at: now() });
db.insert("Todo", todo);
return ok(todo);
}
else { throw new Error("Non-exhaustive match"); }
}
},
edit(id, title, priority, category) {
{
const __m_5090 = db.find("Todo", id);
if (__m_5090 && __m_5090._tag === "None") {
return err("Tarea no encontrada.");
}
else if (__m_5090 && __m_5090._tag === "Some") {
const raw = __m_5090.value;
const existing = normalize_todo(raw);
if (existing.archived) {
return err("Restaura la tarea para cambiarla.");
}
{
const __m_5331 = validate_todo_fields(title, priority, category);
if (__m_5331 && __m_5331._tag === "Err") {
const msg = __m_5331.error;
return err(msg);
}
else if (__m_5331 && __m_5331._tag === "Ok") {
const clean_title = __m_5331.value;
const updated = Todo({ id: existing.id, title: clean_title, priority: priority, category: category, done: existing.done, pinned: existing.pinned, archived: existing.archived, created_at: existing.created_at });
db.update("Todo", id, updated);
return ok(updated);
}
else { throw new Error("Non-exhaustive match"); }
}
}
else { throw new Error("Non-exhaustive match"); }
}
},
set_done(id, done) {
{
const __m_6003 = db.find("Todo", id);
if (__m_6003 && __m_6003._tag === "None") {
return err("Tarea no encontrada.");
}
else if (__m_6003 && __m_6003._tag === "Some") {
const raw = __m_6003.value;
const existing = normalize_todo(raw);
if (existing.archived) {
return err("Restaura la tarea para cambiarla.");
}
const updated = Todo({ id: existing.id, title: existing.title, priority: existing.priority, category: existing.category, done: done, pinned: existing.pinned, archived: existing.archived, created_at: existing.created_at });
db.update("Todo", id, updated);
return ok(updated);
}
else { throw new Error("Non-exhaustive match"); }
}
},
set_pinned(id, pinned) {
{
const __m_6736 = db.find("Todo", id);
if (__m_6736 && __m_6736._tag === "None") {
return err("Tarea no encontrada.");
}
else if (__m_6736 && __m_6736._tag === "Some") {
const raw = __m_6736.value;
const existing = normalize_todo(raw);
if (existing.archived) {
return err("Restaura la tarea para cambiarla.");
}
if (existing.done) {
return err("Solo puedes fijar tareas pendientes.");
}
const updated = Todo({ id: existing.id, title: existing.title, priority: existing.priority, category: existing.category, done: existing.done, pinned: pinned, archived: existing.archived, created_at: existing.created_at });
db.update("Todo", id, updated);
return ok(updated);
}
else { throw new Error("Non-exhaustive match"); }
}
},
set_archived(id, archived) {
{
const __m_7571 = db.find("Todo", id);
if (__m_7571 && __m_7571._tag === "None") {
return err("Tarea no encontrada.");
}
else if (__m_7571 && __m_7571._tag === "Some") {
const raw = __m_7571.value;
const existing = normalize_todo(raw);
const updated = Todo({ id: existing.id, title: existing.title, priority: existing.priority, category: existing.category, done: existing.done, pinned: existing.pinned, archived: archived, created_at: existing.created_at });
db.update("Todo", id, updated);
return ok(updated);
}
else { throw new Error("Non-exhaustive match"); }
}
},
};
const __aetherSchema = {
"Todo": { validate: __ae_validate_Todo, fields: [
{ name: "id", kind: "text", opt: false },
{ name: "title", kind: "text", opt: false },
{ name: "priority", kind: "text", opt: false, def: () => ("Media") },
{ name: "category", kind: "text", opt: false, def: () => ("Sin categoría") },
{ name: "done", kind: "bool", opt: false, def: () => (false) },
{ name: "pinned", kind: "bool", opt: false, def: () => (false) },
{ name: "archived", kind: "bool", opt: false, def: () => (false) },
{ name: "created_at", kind: "int", opt: false, def: () => (0) },
] },
};
try {
await db.__init(__aetherSchema);
} catch (e) {
console.error("[aether] " + (e && e.message ? e.message : e));
process.exit(1);
}
const __aetherRpc = {
"Todos.list": { arity: 0, result: true, decode: (a) => [] },
"Todos.create": { arity: 4, result: true, decode: (a) => [__ae_dec_string(a[0], "id"), __ae_dec_string(a[1], "title"), __ae_dec_string(a[2], "priority"), __ae_dec_string(a[3], "category")] },
"Todos.edit": { arity: 4, result: true, decode: (a) => [__ae_dec_string(a[0], "id"), __ae_dec_string(a[1], "title"), __ae_dec_string(a[2], "priority"), __ae_dec_string(a[3], "category")] },
"Todos.set_done": { arity: 2, result: true, decode: (a) => [__ae_dec_string(a[0], "id"), __ae_dec_bool(a[1], "done")] },
"Todos.set_pinned": { arity: 2, result: true, decode: (a) => [__ae_dec_string(a[0], "id"), __ae_dec_bool(a[1], "pinned")] },
"Todos.set_archived": { arity: 2, result: true, decode: (a) => [__ae_dec_string(a[0], "id"), __ae_dec_bool(a[1], "archived")] },
};
const __aeRuntimeVersion = "aether-v1.5.0-dev.12";
function __ae_routeParts(path) {
const clean = String(path || "/").split(/[?#]/, 1)[0].replace(/\/+$/, "");
return clean ? clean.slice(1).split("/") : [];
}
function __ae_routeTable(routes) {
const byLength = new Map();
let fallback = routes[0];
for (const route of routes) {
const parts = __ae_routeParts(route.path);
if (!parts.length) fallback = route;
if (!byLength.has(parts.length)) byLength.set(parts.length, []);
byLength.get(parts.length).push({route, parts});
}
for (const group of byLength.values()) {
group.sort((a, b) => {
for (let i = 0; i < a.parts.length; i++) {
const diff = Number(a.parts[i].startsWith(":")) - Number(b.parts[i].startsWith(":"));
if (diff) return diff;
}
return 0;
});
}
return {byLength, fallback};
}
function __ae_matchRoute(table, pathname, method = null) {
const actual = __ae_routeParts(pathname).map(part => {
try { return decodeURIComponent(part); } catch { return part; }
});
const allowedMethods = [];
for (const {route, parts} of table.byLength.get(actual.length) || []) {
if (!parts.every((part, i) => part.startsWith(":") ? actual[i] !== "" : part === actual[i])) continue;
if (method !== null && route.method !== method) {
if (!allowedMethods.includes(route.method)) allowedMethods.push(route.method);
continue;
}
const params = Object.create(null);
for (let i = 0; i < parts.length; i++) {
if (parts[i].startsWith(":")) params[parts[i].slice(1)] = actual[i];
}
return {route, params, allowedMethods};
}
if (method !== null) return {route: null, params: {}, allowedMethods};
return table.fallback ? {route: table.fallback, params: {}} : null;
}
function __ae_parseScalar(raw, kind, name) {
if (raw == null) throw new Error(`missing required parameter '${name}'`);
const s = String(raw);
if (kind === "Int") {
const n = Number(s);
if (!/^-?\d+$/.test(s.trim()) || !Number.isSafeInteger(n)) {
throw new Error(`parameter '${name}' must be a safe integer`);
}
return n;
}
if (kind === "Float") {
const n = Number(s);
if (!s.trim() || !Number.isFinite(n)) throw new Error(`parameter '${name}' must be a number`);
return n;
}
if (kind === "Bool") {
const l = s.trim().toLowerCase();
if (l === "true" || l === "1") return true;
if (l === "false" || l === "0") return false;
throw new Error(`parameter '${name}' must be a boolean`);
}
return s;
}
function __ae_restJson(value) {
if (value == null || typeof value !== "object") return value;
if (Array.isArray(value)) return value.map(__ae_restJson);
const keys = Object.keys(value);
if (value._tag === "None" && keys.length === 1) return null;
if (value._tag === "Some" && keys.length === 2 && Object.prototype.hasOwnProperty.call(value, "value")) {
return __ae_restJson(value.value);
}
const out = {};
for (const k of keys) out[k] = __ae_restJson(value[k]);
return out;
}
function __ae_httpResponse(route, result) {
if (route.returnsResult && result?._tag === "Err") {
const error = String(result.error || "Request failed");
const status = /not found|no encontrad/i.test(error) ? 404
: /unauthorized|no autorizado/i.test(error) ? 401
: /forbidden|denegado/i.test(error) ? 403 : 400;
return {status, payload: {error}};
}
if (route.returnsOption && result?._tag === "None") {
return {status: 404, payload: {error: "Not found"}};
}
const wrapped = (route.returnsResult && result?._tag === "Ok")
|| (route.returnsOption && result?._tag === "Some");
return {status: 200, payload: __ae_restJson((wrapped ? result.value : result) ?? null)};
}
function __ae_rpcArguments(meta, body) {
if (!body || typeof body !== "object" || Array.isArray(body)) {
throw new Error('body must be a JSON object like { "args": [...] }');
}
const args = body.args === undefined ? [] : body.args;
if (!Array.isArray(args)) throw new Error("'args' must be an array");
if (!meta) throw new Error("Unknown RPC method");
if (args.length !== meta.arity) throw new Error(`expected ${meta.arity} argument(s), got ${args.length}`);
return meta.decode(args);
}
function __ae_dataFailure(error) {
if (error?.__aeValidation) return {status: 400, message: error.message};
if (error?.__aeConflict || error?.code === "23505" ||
error?.code === "SQLITE_CONSTRAINT_UNIQUE" || error?.code === "SQLITE_CONSTRAINT_PRIMARYKEY" ||
error?.errcode === 2067 || error?.errcode === 1555 ||
/^UNIQUE constraint failed:/.test(error?.message || "")) {
return {status: 409, message: "A record with this unique value already exists"};
}
return null;
}
const __aetherHttpRoutes = [
];
const __ae_httpTable = __ae_routeTable(__aetherHttpRoutes);
const __aetherPolicy = {
};
const __aetherOpenApiJson = "{\"openapi\":\"3.1.0\",\"info\":{\"title\":\"Mis tareas — Aether Todo\",\"version\":\"1.0.0\",\"description\":\"Generated by Aether v1.5.0-dev.12\"},\"paths\":{\"/_aether/rpc/Todos/create\":{\"post\":{\"operationId\":\"rpc.Todos.create\",\"tags\":[\"RPC: Todos\"],\"summary\":\"Todos.create(id: String, title: String, priority: String, category: String)\",\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"args\":{\"type\":\"array\",\"prefixItems\":[{\"type\":\"string\"},{\"type\":\"string\"},{\"type\":\"string\"},{\"type\":\"string\"}]}},\"required\":[\"args\"]}}}},\"responses\":{\"200\":{\"description\":\"RPC result envelope { result }\"},\"400\":{\"description\":\"Invalid arguments or model constraint\"},\"409\":{\"description\":\"Duplicate unique value\"},\"415\":{\"description\":\"Expected application/json\"}},\"x-aether-uses\":[\"db.read\",\"db.write\",\"net\"]}},\"/_aether/rpc/Todos/edit\":{\"post\":{\"operationId\":\"rpc.Todos.edit\",\"tags\":[\"RPC: Todos\"],\"summary\":\"Todos.edit(id: String, title: String, priority: String, category: String)\",\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"args\":{\"type\":\"array\",\"prefixItems\":[{\"type\":\"string\"},{\"type\":\"string\"},{\"type\":\"string\"},{\"type\":\"string\"}]}},\"required\":[\"args\"]}}}},\"responses\":{\"200\":{\"description\":\"RPC result envelope { result }\"},\"400\":{\"description\":\"Invalid arguments or model constraint\"},\"409\":{\"description\":\"Duplicate unique value\"},\"415\":{\"description\":\"Expected application/json\"}},\"x-aether-uses\":[\"db.read\",\"db.write\",\"net\"]}},\"/_aether/rpc/Todos/list\":{\"post\":{\"operationId\":\"rpc.Todos.list\",\"tags\":[\"RPC: Todos\"],\"summary\":\"Todos.list()\",\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"args\":{\"type\":\"array\",\"prefixItems\":[]}},\"required\":[\"args\"]}}}},\"responses\":{\"200\":{\"description\":\"RPC result envelope { result }\"},\"400\":{\"description\":\"Invalid arguments or model constraint\"},\"409\":{\"description\":\"Duplicate unique value\"},\"415\":{\"description\":\"Expected application/json\"}},\"x-aether-uses\":[\"db.read\",\"net\"]}},\"/_aether/rpc/Todos/set_archived\":{\"post\":{\"operationId\":\"rpc.Todos.set_archived\",\"tags\":[\"RPC: Todos\"],\"summary\":\"Todos.set_archived(id: String, archived: Bool)\",\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"args\":{\"type\":\"array\",\"prefixItems\":[{\"type\":\"string\"},{\"type\":\"boolean\"}]}},\"required\":[\"args\"]}}}},\"responses\":{\"200\":{\"description\":\"RPC result envelope { result }\"},\"400\":{\"description\":\"Invalid arguments or model constraint\"},\"409\":{\"description\":\"Duplicate unique value\"},\"415\":{\"description\":\"Expected application/json\"}},\"x-aether-uses\":[\"db.read\",\"db.write\",\"net\"]}},\"/_aether/rpc/Todos/set_done\":{\"post\":{\"operationId\":\"rpc.Todos.set_done\",\"tags\":[\"RPC: Todos\"],\"summary\":\"Todos.set_done(id: String, done: Bool)\",\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"args\":{\"type\":\"array\",\"prefixItems\":[{\"type\":\"string\"},{\"type\":\"boolean\"}]}},\"required\":[\"args\"]}}}},\"responses\":{\"200\":{\"description\":\"RPC result envelope { result }\"},\"400\":{\"description\":\"Invalid arguments or model constraint\"},\"409\":{\"description\":\"Duplicate unique value\"},\"415\":{\"description\":\"Expected application/json\"}},\"x-aether-uses\":[\"db.read\",\"db.write\",\"net\"]}},\"/_aether/rpc/Todos/set_pinned\":{\"post\":{\"operationId\":\"rpc.Todos.set_pinned\",\"tags\":[\"RPC: Todos\"],\"summary\":\"Todos.set_pinned(id: String, pinned: Bool)\",\"requestBody\":{\"required\":true,\"content\":{\"application/json\":{\"schema\":{\"type\":\"object\",\"properties\":{\"args\":{\"type\":\"array\",\"prefixItems\":[{\"type\":\"string\"},{\"type\":\"boolean\"}]}},\"required\":[\"args\"]}}}},\"responses\":{\"200\":{\"description\":\"RPC result envelope { result }\"},\"400\":{\"description\":\"Invalid arguments or model constraint\"},\"409\":{\"description\":\"Duplicate unique value\"},\"415\":{\"description\":\"Expected application/json\"}},\"x-aether-uses\":[\"db.read\",\"db.write\",\"net\"]}}},\"components\":{\"securitySchemes\":{\"BearerAuth\":{\"type\":\"http\",\"scheme\":\"bearer\",\"bearerFormat\":\"Aether-HMAC\"}},\"schemas\":{\"Todo\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"},\"title\":{\"type\":\"string\",\"minLength\":1},\"priority\":{\"type\":\"string\"},\"category\":{\"type\":\"string\"},\"done\":{\"type\":\"boolean\"},\"pinned\":{\"type\":\"boolean\"},\"archived\":{\"type\":\"boolean\"},\"created_at\":{\"type\":\"integer\"}},\"required\":[\"id\",\"title\"]},\"TodoSummary\":{\"type\":\"object\",\"properties\":{\"pending\":{\"type\":\"integer\"},\"completed\":{\"type\":\"integer\"},\"total\":{\"type\":\"integer\"}},\"required\":[\"pending\",\"completed\",\"total\"]},\"ErrorResponse\":{\"type\":\"object\",\"properties\":{\"error\":{\"type\":\"string\"}},\"required\":[\"error\"]}}}}";
const __aetherJobs = [
];
const __aetherWorkers = [
];
__ae_queue_register(__aetherWorkers);
const __aetherServices = { Todos };
const __aetherAuthMeta = {};
const __aeCompilerName = "Aether";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(__dirname, "../web");
const PORT = process.env.PORT !== undefined && process.env.PORT !== "" ? Number(process.env.PORT) : 3000;
const __aeHost = process.env.ORKALIO_HOST || undefined;
const __aeOrigins = process.env.ORKALIO_ORIGINS === undefined ? null : new Set(
process.env.ORKALIO_ORIGINS.split(",").map(value => {
const text = value.trim();
let url;
try { url = new URL(text); } catch {}
if (!url || !["https:", "http:"].includes(url.protocol) || url.origin !== text) {
throw new Error("ORKALIO_ORIGINS expects a comma-separated list of exact HTTP(S) origins");
}
return text;
})
);
function __aeOriginAllowed(origin) {
return !__aeOrigins || origin == null || __aeOrigins.has(origin);
}
const MIME = {
".html": "text/html; charset=utf-8",
".js": "application/javascript; charset=utf-8",
".mjs": "application/javascript; charset=utf-8",
".css": "text/css; charset=utf-8",
".json": "application/json; charset=utf-8",
".svg": "image/svg+xml",
".png": "image/png",
".jpg": "image/jpeg",
".jpeg": "image/jpeg",
".webp": "image/webp",
".ico": "image/x-icon",
".txt": "text/plain; charset=utf-8",
".md": "text/markdown; charset=utf-8",
".pdf": "application/pdf",
".gif": "image/gif",
".csv": "text/csv; charset=utf-8",
".mp4": "video/mp4",
".mp3": "audio/mpeg",
".zip": "application/zip",
};
let __aeDevHook = null;
if (process.env.AETHER_DEV_HOOK) {
try {
const mod = await import(process.env.AETHER_DEV_HOOK);
__aeDevHook = mod && (mod.default || mod);
} catch (e) {
console.error("[aether] Failed to load AETHER_DEV_HOOK:", e);
}
}
const __aeMetrics = {
startedAt: Date.now(),
httpRequests: 0,
httpErrors: 0,
rpcCalls: 0,
restCalls: 0,
cacheHits: 0,
cacheMisses: 0,
rateLimited: 0,
dbWrites: 0,
latencies: [],
latencyIdx: 0,
routes: Object.create(null),
};
function __aeRecordMetric(method, pathname, status, durMs) {
if (pathname === "/_aether/metrics") return;
__aeMetrics.httpRequests += 1;
if (status >= 400) __aeMetrics.httpErrors += 1;
if (__aeMetrics.latencies.length < 512) __aeMetrics.latencies.push(durMs);
else {
__aeMetrics.latencies[__aeMetrics.latencyIdx] = durMs;
__aeMetrics.latencyIdx = (__aeMetrics.latencyIdx + 1) % 512;
}
const key = `${method} ${pathname}`;
__aeMetrics.routes[key] = (__aeMetrics.routes[key] || 0) + 1;
}
function __aeMetricsSnapshot() {
const ws = __aeWsStats(null);
const xs = __aeMetrics.latencies.slice().sort((a, b) => a - b);
const avg = xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
const p95 = xs.length ? xs[Math.min(xs.length - 1, Math.floor(xs.length * 0.95))] : 0;
return {
runtime: __aeRuntimeVersion,
uptime_seconds: Number(((Date.now() - __aeMetrics.startedAt) / 1000).toFixed(2)),
http_requests_total: __aeMetrics.httpRequests,
http_errors_total: __aeMetrics.httpErrors,
rpc_calls_total: __aeMetrics.rpcCalls,
rest_calls_total: __aeMetrics.restCalls,
cache_hits_total: __aeMetrics.cacheHits,
cache_misses_total: __aeMetrics.cacheMisses,
rate_limited_total: __aeMetrics.rateLimited,
db_writes_total: __aeMetrics.dbWrites,
ws_active_clients: ws.total,
sse_active_clients: __aeLiveClients.size,
http_duration_ms_avg: Number(avg.toFixed(3)),
http_duration_ms_p95: Number(p95.toFixed(3)),
routes: __aeMetrics.routes,
};
}
function __aeMetricsPrometheus() {
const s = __aeMetricsSnapshot();
return [
'# HELP aether_uptime_seconds Process uptime in seconds.',
'# TYPE aether_uptime_seconds gauge',
`aether_uptime_seconds ${s.uptime_seconds}`,
'# HELP aether_http_requests_total Total HTTP requests handled.',
'# TYPE aether_http_requests_total counter',
`aether_http_requests_total ${s.http_requests_total}`,
'# HELP aether_http_errors_total Total HTTP 4xx/5xx responses.',
'# TYPE aether_http_errors_total counter',
`aether_http_errors_total ${s.http_errors_total}`,
'# HELP aether_rpc_calls_total Total typed RPC calls handled.',
'# TYPE aether_rpc_calls_total counter',
`aether_rpc_calls_total ${s.rpc_calls_total}`,
'# HELP aether_rest_calls_total Total declarative REST/Webhook route calls handled.',
'# TYPE aether_rest_calls_total counter',
`aether_rest_calls_total ${s.rest_calls_total}`,
'# HELP aether_cache_hits_total Response cache hits.',
'# TYPE aether_cache_hits_total counter',
`aether_cache_hits_total ${s.cache_hits_total}`,
'# HELP aether_cache_misses_total Response cache misses.',
'# TYPE aether_cache_misses_total counter',
`aether_cache_misses_total ${s.cache_misses_total}`,
'# HELP aether_rate_limited_total Requests rejected with HTTP 429.',
'# TYPE aether_rate_limited_total counter',
`aether_rate_limited_total ${s.rate_limited_total}`,
'# HELP aether_db_writes_total Total committed database write mutations.',
'# TYPE aether_db_writes_total counter',
`aether_db_writes_total ${s.db_writes_total}`,
'# HELP aether_ws_active_clients Currently connected WebSocket clients.',
'# TYPE aether_ws_active_clients gauge',
`aether_ws_active_clients ${s.ws_active_clients}`,
'# HELP aether_sse_active_clients Currently connected Live SSE clients.',
'# TYPE aether_sse_active_clients gauge',
`aether_sse_active_clients ${s.sse_active_clients}`,
'# HELP aether_http_duration_ms_avg Rolling average HTTP duration in milliseconds.',
'# TYPE aether_http_duration_ms_avg gauge',
`aether_http_duration_ms_avg ${s.http_duration_ms_avg}`,
'# HELP aether_http_duration_ms_p95 Rolling 95th percentile HTTP duration in milliseconds.',
'# TYPE aether_http_duration_ms_p95 gauge',
`aether_http_duration_ms_p95 ${s.http_duration_ms_p95}`,
"",
].join("\n");
}
function sendJson(res, status, payload, extraHeaders = null) {
const raw = Buffer.from(JSON.stringify(payload), "utf8");
const useGzip = Boolean(res.__aeAcceptGzip) && raw.length >= 1024;
const body = useGzip ? __aeNodeZlib.gzipSync(raw, { level: 6 }) : raw;
const headers = {
"Content-Type": "application/json; charset=utf-8",
"Content-Length": String(body.length),
"X-Content-Type-Options": "nosniff",
"X-Frame-Options": "DENY",
"Referrer-Policy": "strict-origin-when-cross-origin",
"Access-Control-Allow-Origin": "*",
"Access-Control-Allow-Headers": "Content-Type, Authorization",
"Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
};
if (useGzip) {
headers["Content-Encoding"] = "gzip";
headers["Vary"] = "Accept-Encoding";
}
if (extraHeaders) Object.assign(headers, extraHeaders);
res.writeHead(status, headers);
res.end(body);
}
const __aeOpenApiBuf = Buffer.from(__aetherOpenApiJson, "utf8");
const __aeOpenApiGzip = __aeNodeZlib.gzipSync(__aeOpenApiBuf, { level: 6 });
const __aeOpenApiEtag = `W/"oa-${crypto.createHash("sha1").update(__aeOpenApiBuf).digest("hex").slice(0, 12)}"`;
const __aeStaticCache = new Map();
const __aeCompressibleExts = new Set([".html", ".js", ".mjs", ".css", ".json", ".svg", ".txt", ".md"]);
function __ae_getStaticAsset(filePath) {
let cached = __aeStaticCache.get(filePath);
if (cached) return cached;
const stat = __aeNodeFs.statSync(filePath);
const raw = __aeNodeFs.readFileSync(filePath);
const ext = path.extname(filePath);
const mime = MIME[ext] || "application/octet-stream";
const etag = `W/"${stat.size}-${Math.trunc(stat.mtimeMs)}"`;
const gzip = __aeCompressibleExts.has(ext) && raw.length >= 1024
? __aeNodeZlib.gzipSync(raw, { level: 6 })
: null;
cached = { raw, gzip, etag, mime, ext };
if (__aeStaticCache.size < 256) __aeStaticCache.set(filePath, cached);
return cached;
}
const __aeRateBuckets = new Map();
function __ae_checkRateLimit(key, rpm) {
if (!rpm || rpm <= 0) return { ok: true, headers: null };
const nowMs = Date.now();
const windowMs = 60_000;
let stamps = __aeRateBuckets.get(key);
if (!stamps) {
if (__aeRateBuckets.size > 4096) __aeRateBuckets.clear();
stamps = [];
__aeRateBuckets.set(key, stamps);
}
while (stamps.length > 0 && nowMs - stamps[0] >= windowMs) stamps.shift();
if (stamps.length >= rpm) {
const retryAfter = Math.max(1, Math.ceil((windowMs - (nowMs - stamps[0])) / 1000));
return {
ok: false,
headers: {
"Retry-After": String(retryAfter),
"X-RateLimit-Limit": String(rpm),
"X-RateLimit-Remaining": "0",
},
};
}
stamps.push(nowMs);
return {
ok: true,
headers: {
"X-RateLimit-Limit": String(rpm),
"X-RateLimit-Remaining": String(Math.max(0, rpm - stamps.length)),
},
};
}
const __aeCache = new Map();
let __aeDbWriteGen = 0;
function __ae_cacheGet(key) {
const entry = __aeCache.get(key);
if (!entry) return null;
if (entry.gen !== __aeDbWriteGen || Date.now() > entry.expiresAt) {
__aeCache.delete(key);
return null;
}
return entry;
}
function __ae_cacheSet(key, status, payload, ttlSecs, gen) {
if (!ttlSecs || ttlSecs <= 0 || gen !== __aeDbWriteGen) return;
if (__aeCache.size >= 500) {
const first = __aeCache.keys().next().value;
if (first !== undefined) __aeCache.delete(first);
}
__aeCache.set(key, { status, payload, gen, expiresAt: Date.now() + ttlSecs * 1000 });
}
const __AETHER_DOCS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${__aeCompilerName} API Explorer</title>
<style>
  :root{--bg:#0b0f19;--surface:#131a2a;--border:#23304d;--text:#eef2ff;--muted:#94a3b8;--accent:#6366f1;--ok:#10b981;--warn:#f59e0b;--err:#f43f5e}
  *{box-sizing:border-box} body{margin:0;font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text);line-height:1.5}
  header{padding:20px 28px;border-bottom:1px solid var(--border);display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;background:var(--surface)}
  .title{font-size:20px;font-weight:700;display:flex;align-items:center;gap:10px}
  .pill{font-size:11px;padding:3px 9px;border-radius:999px;background:rgba(99,102,241,.2);color:#a5b4fc;font-weight:700}
  .bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  input,textarea{background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:8px;padding:8px 10px;font:13px ui-monospace,SFMono-Regular,monospace}
  a.btn,button{background:var(--accent);color:#fff;border:0;border-radius:8px;padding:8px 13px;font-weight:600;font-size:13px;cursor:pointer;text-decoration:none}
  button.sec{background:var(--surface);border:1px solid var(--border);color:var(--text)}
  main{max-width:1040px;margin:24px auto;padding:0 20px 60px;display:flex;flex-direction:column;gap:14px}
  .op{background:var(--surface);border:1px solid var(--border);border-radius:12px;overflow:hidden}
  .op-head{padding:12px 16px;display:flex;align-items:center;gap:10px;cursor:pointer;flex-wrap:wrap}
  .m{font-size:11px;font-weight:800;padding:3px 8px;border-radius:6px;text-transform:uppercase;min-width:58px;text-align:center}
  .m-get{background:rgba(16,185,129,.2);color:#6ee7b7}.m-post{background:rgba(99,102,241,.25);color:#a5b4fc}.m-put,.m-patch{background:rgba(245,158,11,.2);color:#fcd34d}.m-delete{background:rgba(244,63,94,.2);color:#fda4af}
  .path{font:14px ui-monospace,SFMono-Regular,monospace;font-weight:600}
  .meta{margin-left:auto;display:flex;gap:6px;font-size:11px;color:var(--muted)}
  .tag{padding:2px 7px;border-radius:999px;border:1px solid var(--border)}
  .op-body{display:none;padding:14px 16px;border-top:1px solid var(--border);gap:10px;flex-direction:column}
  .op.open .op-body{display:flex}
  pre{margin:0;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:12px;overflow:auto;font-size:12px;max-height:320px}
</style>
</head>
<body>
<header>
  <div class="title"><span>✦</span><span id="api-title">${__aeCompilerName} API Explorer</span><span class="pill">OpenAPI 3.1</span></div>
  <div class="bar">
    <input id="bearer" placeholder="Bearer token (optional)" size="28" />
    <a class="btn" href="/_aether/openapi.json" target="_blank">openapi.json</a>
  </div>
</header>
<main id="ops">Loading OpenAPI schema...</main>
<script>
(async () => {
  const spec = await (await fetch("/_aether/openapi.json")).json();
  document.getElementById("api-title").textContent = (spec.info && spec.info.title) || "${__aeCompilerName} API Explorer";
  const root = document.getElementById("ops");
  root.innerHTML = "";
  const entries = Object.entries(spec.paths || {});
  entries.sort(([a], [b]) => (a.startsWith("/_aether/") === b.startsWith("/_aether/") ? a.localeCompare(b) : a.startsWith("/_aether/") ? 1 : -1));
  for (const [path, methods] of entries) {
    for (const [method, op] of Object.entries(methods)) {
      const card = document.createElement("div");
      card.className = "op";
      const badges = [];
      if (op.security) badges.push('<span class="tag">Bearer Auth</span>');
      if (op["x-aether-rate-limit-rpm"]) badges.push('<span class="tag">' + op["x-aether-rate-limit-rpm"] + ' rpm</span>');
      if (op["x-aether-cache-ttl"]) badges.push('<span class="tag">cache ' + op["x-aether-cache-ttl"] + 's</span>');
      card.innerHTML = '<div class="op-head"><span class="m m-' + method + '">' + method + '</span><span class="path">' + path + '</span><div class="meta">' + badges.join("") + '</div></div>';
      const body = document.createElement("div");
      body.className = "op-body";
      const urlInput = document.createElement("input");
      urlInput.value = path;
      body.appendChild(urlInput);
      let reqArea = null;
      if (["post","put","patch"].includes(method)) {
        reqArea = document.createElement("textarea");
        reqArea.rows = 3;
        reqArea.value = path.startsWith("/_aether/rpc/") ? '{"args": []}' : '{}';
        body.appendChild(reqArea);
      }
      const btn = document.createElement("button");
      btn.textContent = "Send " + method.toUpperCase();
      const out = document.createElement("pre");
      out.textContent = "// Response will appear here";
      btn.onclick = async () => {
        const headers = {};
        const tok = document.getElementById("bearer").value.trim();
        if (tok) headers["Authorization"] = "Bearer " + tok;
        const init = { method: method.toUpperCase(), headers };
        if (reqArea) { headers["Content-Type"] = "application/json"; init.body = reqArea.value; }
        const t0 = performance.now();
        const r = await fetch(urlInput.value, init);
        const txt = await r.text();
        const ms = Math.round(performance.now() - t0);
        let fmt = txt;
        try { fmt = JSON.stringify(JSON.parse(txt), null, 2); } catch (_) {}
        const cacheHdr = r.headers.get("x-aether-cache");
        out.textContent = "HTTP " + r.status + " (" + ms + "ms)" + (cacheHdr ? " [cache: " + cacheHdr + "]" : "") + "\n\n" + fmt;
      };
      body.appendChild(btn);
      body.appendChild(out);
      card.querySelector(".op-head").onclick = () => card.classList.toggle("open");
      card.appendChild(body);
      root.appendChild(card);
    }
  }
})();
</script>
</body>
</html>`;
function __ae_cronFieldMatches(field, val, isDow) {
for (const part of String(field).split(",")) {
const [base, stepStr] = part.split("/");
const step = stepStr ? Number(stepStr) : 1;
if (!Number.isInteger(step) || step <= 0) continue;
const check = (n) => (isDow && n === 7 ? 0 : n);
if (base === "*") {
if (val % step === 0) return true;
} else if (base.includes("-")) {
const [aStr, bStr] = base.split("-");
const a = Number(aStr);
const b = Number(bStr);
for (let x = a; x <= b; x += step) {
if (check(x) === val) return true;
}
} else {
const n = Number(base);
if (stepStr) {
if (val >= n && (val - n) % step === 0) return true;
} else if (check(n) === val) {
return true;
}
}
}
return false;
}
function __ae_cronMatches(expr, date) {
const parts = String(expr).trim().split(/\s+/);
if (parts.length !== 5) return false;
return (
__ae_cronFieldMatches(parts[0], date.getMinutes(), false) &&
__ae_cronFieldMatches(parts[1], date.getHours(), false) &&
__ae_cronFieldMatches(parts[2], date.getDate(), false) &&
__ae_cronFieldMatches(parts[3], date.getMonth() + 1, false) &&
__ae_cronFieldMatches(parts[4], date.getDay(), true)
);
}
const MAX_BODY_BYTES = 1024 * 1024; // 1 MiB RPC body limit
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MiB binary upload limit
const UPLOAD_ACCESS = process.env.ORKALIO_UPLOAD_ACCESS ?? "public";
if (UPLOAD_ACCESS !== "public" && UPLOAD_ACCESS !== "private") {
throw new Error("ORKALIO_UPLOAD_ACCESS must be public or private");
}
const UPLOADS_DIR = process.env.AETHER_UPLOADS_DIR
? path.resolve(process.env.AETHER_UPLOADS_DIR)
: process.env.AETHER_DB_MEMORY === "1"
? path.join(path.resolve(process.env.TMPDIR || "/tmp"), `aether-uploads-${process.pid}`)
: path.resolve(__dirname, "../data/uploads");
function readBodyBuffer(req, maxBytes = MAX_UPLOAD_BYTES) {
return new Promise((resolve, reject) => {
const chunks = [];
let size = 0;
let aborted = false;
req.on("data", (chunk) => {
if (aborted) return;
const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
size += buf.length;
if (size > maxBytes) {
aborted = true;
const err = new Error("Payload too large");
err.statusCode = 413;
chunks.length = 0;
reject(err);
return;
}
chunks.push(buf);
});
req.on("end", () => { if (!aborted) resolve(Buffer.concat(chunks)); });
req.on("error", (e) => { if (!aborted) reject(e); });
});
}
function __aeParseMultipartFile(buf, contentType) {
const m = /boundary=(?:"([^"]+)"|([^\s;]+))/i.exec(String(contentType || ""));
if (!m) return null;
const boundary = Buffer.from("--" + (m[1] || m[2]));
let pos = buf.indexOf(boundary);
while (pos >= 0) {
pos += boundary.length;
if (buf[pos] === 0x2d && buf[pos + 1] === 0x2d) break;
if (buf[pos] === 0x0d && buf[pos + 1] === 0x0a) pos += 2;
const hdrEnd = buf.indexOf(Buffer.from("\r\n\r\n"), pos);
if (hdrEnd < 0) break;
const hdrText = buf.subarray(pos, hdrEnd).toString("utf8");
const nextBoundary = buf.indexOf(boundary, hdrEnd + 4);
const dataEnd = nextBoundary >= 2 ? nextBoundary - 2 : buf.length;
const fnMatch = /filename="([^"]+)"/i.exec(hdrText);
if (fnMatch) {
const ctMatch = /content-type:\s*([^\r\n;]+)/i.exec(hdrText);
return {
filename: fnMatch[1],
contentType: ctMatch ? ctMatch[1].trim() : "application/octet-stream",
data: buf.subarray(hdrEnd + 4, Math.max(hdrEnd + 4, dataEnd)),
};
}
pos = nextBoundary;
}
return null;
}
function __aeUploadDirectory(req, res) {
if (UPLOAD_ACCESS === "public") return UPLOADS_DIR;
res.setHeader("Cache-Control", "private, no-store");
res.setHeader("Vary", "Authorization");
const user = extractBearerUser(req);
if (!user || !user.id) {
sendJson(res, 401, { error: "Sign in to access files" });
return null;
}
const owner = crypto.createHash("sha256").update(user.id).digest("hex");
return path.join(UPLOADS_DIR, ".private", owner);
}
function __aeSaveUploadedFile(directory, filename, dataBuf, contentType) {
__aeNodeFs.mkdirSync(directory, { recursive: true, mode: 0o700 });
const rawName = path.basename(String(filename || "upload.bin"));
const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, "_").replace(/\.{2,}/g, "_").slice(0, 80) || "upload.bin";
const hash = UPLOAD_ACCESS === "private" ? crypto.randomBytes(16).toString("hex")
: crypto.createHash("sha256").update(dataBuf).digest("hex").slice(0, 16);
const key = `${hash}-${safeName}`;
const fullPath = path.join(directory, key);
__aeNodeFs.writeFileSync(fullPath, dataBuf, { mode: 0o600 });
const ext = path.extname(safeName).toLowerCase();
const mime = contentType && contentType !== "application/octet-stream"
? contentType
: (MIME[ext] || "application/octet-stream");
return { ok: true, id: key, filename: safeName, url: `/_aether/files/${key}`, size: dataBuf.length, content_type: mime };
}
function readBody(req) {
return new Promise((resolve, reject) => {
const chunks = [];
let size = 0;
let aborted = false;
req.on("data", (chunk) => {
if (aborted) return;
const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
size += buf.length;
if (size > MAX_BODY_BYTES) {
aborted = true;
const err = new Error("Payload too large");
err.statusCode = 413;
reject(err);
return;
}
chunks.push(buf);
});
req.on("end", () => { if (!aborted) resolve(Buffer.concat(chunks).toString("utf8")); });
req.on("error", (e) => { if (!aborted) reject(e); });
});
}
function extractBearerUser(req) {
const header = String(req.headers["authorization"] || "");
if (!header.toLowerCase().startsWith("bearer ")) return null;
const token = header.slice(7).trim();
return token ? __aeVerifyToken(token) : null;
}
const __aeCloudSync = (() => {
const rawUrl = String(process.env.AETHER_DB_URL || process.env.TURSO_DATABASE_URL || "").trim();
const token = String(process.env.AETHER_DB_TOKEN || process.env.TURSO_AUTH_TOKEN || "").trim();
if (db.driver === "postgres" || !rawUrl || process.env.AETHER_DB_MEMORY === "1") {
return { enabled: false, mode: "local", pushed: 0, errors: 0, hydrate: async () => {}, enqueue() {}, flush: async () => {} };
}
const httpBase = rawUrl.replace(/^libsql:\/\//i, "https://").replace(/\/+$/, "");
const endpoint = `${httpBase}/v2/pipeline`;
let hydrating = false;
let readyPromise = null;
let pushed = 0;
let errors = 0;
let queue = Promise.resolve();
async function execPipeline(stmts) {
const requests = stmts.map((s) => ({
type: "execute",
stmt: s.args ? { sql: s.sql, args: s.args.map((a) => ({ type: "text", value: String(a) })) } : { sql: s.sql },
}));
requests.push({ type: "close" });
const hdrs = { "Content-Type": "application/json" };
if (token) hdrs["Authorization"] = `Bearer ${token}`;
const res = await fetch(endpoint, { method: "POST", headers: hdrs, body: JSON.stringify({ requests }) });
if (!res.ok) throw new Error(`LibSQL HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
return res.json();
}
return {
enabled: true,
mode: "libsql-http",
get pushed() { return pushed; },
get errors() { return errors; },
get ready() { return readyPromise; },
hydrate() {
if (readyPromise) return readyPromise;
readyPromise = (async () => {
const models = Object.keys(__aetherSchema || {});
if (models.length === 0) return;
hydrating = true;
try {
const stmts = [];
for (const m of models) {
stmts.push({ sql: `CREATE TABLE IF NOT EXISTS "${m}" (id TEXT PRIMARY KEY, _json TEXT NOT NULL)` });
stmts.push({ sql: `SELECT id, _json FROM "${m}"` });
}
const data = await execPipeline(stmts);
const results = Array.isArray(data && data.results) ? data.results : [];
for (let i = 0; i < models.length; i++) {
const m = models[i];
const sel = results[i * 2 + 1];
const rows = sel && sel.response && sel.response.result && Array.isArray(sel.response.result.rows)
? sel.response.result.rows
: [];
for (const row of rows) {
const rawJson = row[1] && row[1].value !== undefined ? row[1].value : row[1];
if (typeof rawJson === "string") {
try { db.upsert(m, JSON.parse(rawJson)); } catch (_) {}
}
}
}
} catch (e) {
errors += 1;
console.error("[aether] cloud DB hydrate warning:", e && e.message ? e.message : e);
} finally {
hydrating = false;
readyPromise = null;
}
})();
return readyPromise;
},
enqueue(models) {
if (hydrating || !Array.isArray(models) || models.length === 0) return;
const snapshot = models.map((m) => ({ name: m, rows: db.all(m) }));
queue = queue.then(async () => {
try {
const stmts = [];
for (const { name, rows } of snapshot) {
stmts.push({ sql: `CREATE TABLE IF NOT EXISTS "${name}" (id TEXT PRIMARY KEY, _json TEXT NOT NULL)` });
stmts.push({ sql: `DELETE FROM "${name}"` });
for (const row of rows) {
stmts.push({
sql: `INSERT OR REPLACE INTO "${name}" (id, _json) VALUES (?, ?)`,
args: [String(row.id), JSON.stringify(row)],
});
}
}
await execPipeline(stmts);
pushed += 1;
} catch (e) {
errors += 1;
console.error("[aether] cloud DB sync error:", e && e.message ? e.message : e);
}
});
},
async flush() { await queue; },
};
})();
const __aeLiveClients = new Set();
let __aeLiveSeq = 0;
if (db && typeof db.__onChange === "function") {
db.__onChange((models) => {
__aeDbWriteGen += 1;
__aeMetrics.dbWrites += 1;
__aeCache.clear();
__aeCloudSync.enqueue(models);
__aeLiveSeq += 1;
for (const client of __aeLiveClients) {
const hit = client.filter ? models.filter((m) => client.filter.has(m)) : models;
if (hit.length === 0) continue;
try {
client.res.write(`event: change\ndata: ${JSON.stringify({ models: hit, seq: __aeLiveSeq })}\n\n`);
} catch (_) {
__aeLiveClients.delete(client);
}
}
});
}
setInterval(() => {
for (const client of __aeLiveClients) {
try { client.res.write(": ping\n\n"); } catch (_) { __aeLiveClients.delete(client); }
}
}, 25000).unref();
function __ae_reqCtx(req, url) {
const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
const ip = fwd || (req.socket && req.socket.remoteAddress) || "127.0.0.1";
return { headers: req.headers || {}, method: req.method || "GET", path: url.pathname || "/", ip };
}
const __aeHandleHttp = async (req, res) => {
if (__aeCloudSync.ready) { try { await __aeCloudSync.ready; } catch (_) {} }
const __reqStart = Date.now();
const __reqHrStart = typeof performance !== "undefined" ? performance.now() : __reqStart;
const incomingId = String(req.headers["x-request-id"] || "").trim();
const __reqId = /^[A-Za-z0-9_.:-]{1,128}$/.test(incomingId) ? incomingId : ("ae-" + __reqStart.toString(36) + "-" + Math.random().toString(36).slice(2, 8));
res.__aeAcceptGzip = /\bgzip\b/i.test(String(req.headers["accept-encoding"] || ""));
const url = new URL(req.url || "/", "http://localhost");
if (url.pathname.startsWith("/_orkalio/")) url.pathname = "/_aether/" + url.pathname.slice(10);
const __origWriteHead = res.writeHead.bind(res);
let __metricRecorded = false;
res.writeHead = (code, hdrs) => {
const dur = Math.max(0, (typeof performance !== "undefined" ? performance.now() : Date.now()) - __reqHrStart);
if (!__metricRecorded) {
__metricRecorded = true;
__aeRecordMetric(req.method || "GET", url.pathname, Number(code) || 200, dur);
}
const merged = Object.assign({}, hdrs || {});
if (__aeOrigins) {
const origin = req.headers.origin;
delete merged["Access-Control-Allow-Origin"];
if (__aeOrigins.has(origin)) merged["Access-Control-Allow-Origin"] = origin;
merged["Vary"] = merged["Vary"] ? merged["Vary"] + ", Origin" : "Origin";
}
if (!merged["X-Request-Id"]) merged["X-Request-Id"] = __reqId;
if (!merged["Server-Timing"]) merged["Server-Timing"] = `app;dur=${dur.toFixed(2)}`;
return __origWriteHead(code, merged);
};
if (process.env.AETHER_LOG === "json") {
res.on("finish", () => {
const ctx = __ae_reqCtx(req, url);
console.log(JSON.stringify({
ts: new Date().toISOString(),
request_id: __reqId,
method: ctx.method,
path: ctx.path,
status: res.statusCode,
duration_ms: Number(((typeof performance !== "undefined" ? performance.now() : Date.now()) - __reqHrStart).toFixed(2)),
ip: ctx.ip,
}));
});
}
if (!__aeOriginAllowed(req.headers.origin)) {
sendJson(res, 403, {error: "Origin not allowed"});
return;
}
if (req.method === "OPTIONS") {
res.writeHead(204, {
"Access-Control-Allow-Origin": "*",
"Access-Control-Allow-Headers": "Content-Type, Authorization",
"Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
});
res.end();
return;
}
if (__aeDevHook && typeof __aeDevHook.handleRequest === "function") {
const handled = await __aeDevHook.handleRequest(req, res, url);
if (handled) return;
}
if (url.pathname === "/_aether/health") {
const wsStats = __aeWsStats(null);
sendJson(res, 200, {
ok: true,
runtime: __aeRuntimeVersion,
db_driver: db.driver,
cloud_sync: __aeCloudSync.mode,
cloud_sync_pushed: __aeCloudSync.pushed,
cloud_sync_errors: __aeCloudSync.errors,
live_clients: __aeLiveClients.size,
ws_clients: wsStats.total,
services: Object.keys(__aetherServices),
http_routes: __aetherHttpRoutes.length,
jobs: __aetherJobs.length,
workers: __aetherWorkers.length,
openapi: "/_aether/openapi.json",
docs: "/_aether/docs",
metrics: "/_aether/metrics",
queues: "/_aether/queues",
mailbox: "/_aether/mailbox",
ws: "/_aether/ws",
upload: "/_aether/upload",
});
return;
}
if (url.pathname === "/_aether/queues" && req.method === "GET") {
sendJson(res, 200, await __ae_queue_stats(), { "Cache-Control": "no-store" });
return;
}
if (url.pathname === "/_aether/mailbox" && req.method === "GET") {
sendJson(res, 200, { count: __aeMailbox.length, messages: __aeMailbox }, { "Cache-Control": "no-store" });
return;
}
if (url.pathname === "/_aether/metrics" && req.method === "GET") {
const wantJson = url.searchParams.get("format") === "json"
|| String(req.headers["accept"] || "").includes("application/json");
if (wantJson) {
sendJson(res, 200, __aeMetricsSnapshot(), { "Cache-Control": "no-store" });
} else {
const text = __aeMetricsPrometheus();
res.writeHead(200, {
"Content-Type": "text/plain; version=0.0.4; charset=utf-8",
"Content-Length": String(Buffer.byteLength(text)),
"Cache-Control": "no-store",
"Access-Control-Allow-Origin": "*",
});
res.end(text);
}
return;
}
if (url.pathname === "/_aether/upload" && req.method === "POST") {
const directory = __aeUploadDirectory(req, res);
if (!directory) return;
try {
const ct = String(req.headers["content-type"] || "application/octet-stream");
const multipart = ct.toLowerCase().includes("multipart/form-data");
const rawBuf = await readBodyBuffer(req, MAX_UPLOAD_BYTES + (multipart ? 16 * 1024 : 0));
if (rawBuf.length === 0) {
sendJson(res, 400, { error: "Empty upload payload" });
return;
}
if (multipart) {
const part = __aeParseMultipartFile(rawBuf, ct);
if (!part || !part.data || part.data.length === 0) {
sendJson(res, 400, { error: "Multipart upload missing file part" });
return;
}
if (part.data.length > MAX_UPLOAD_BYTES) {
sendJson(res, 413, { error: "Uploaded file exceeds 5 MiB limit" });
return;
}
sendJson(res, 201, __aeSaveUploadedFile(directory, part.filename, part.data, part.contentType));
return;
}
if (ct.toLowerCase().includes("application/json")) {
const parsed = JSON.parse(rawBuf.toString("utf8"));
const b64 = String(parsed.data_base64 || parsed.data || "").replace(/^data:[^;]+;base64,/, "");
if (!b64) {
sendJson(res, 400, { error: "JSON upload requires 'data_base64'" });
return;
}
const dataBuf = Buffer.from(b64, "base64");
if (dataBuf.length > MAX_UPLOAD_BYTES) {
sendJson(res, 413, { error: "Uploaded file exceeds 5 MiB limit" });
return;
}
sendJson(res, 201, __aeSaveUploadedFile(directory, parsed.filename || "upload.bin", dataBuf, parsed.content_type || "application/octet-stream"));
return;
}
const headerName = String(req.headers["x-filename"] || url.searchParams.get("filename") || "upload.bin");
sendJson(res, 201, __aeSaveUploadedFile(directory, headerName, rawBuf, ct.split(";")[0].trim()));
} catch (e) {
if (e && e.statusCode === 413) {
sendJson(res, 413, { error: "Uploaded file exceeds 5 MiB limit" });
return;
}
sendJson(res, 400, { error: "Upload failed" });
}
return;
}
if (url.pathname.startsWith("/_aether/files/") && req.method === "GET") {
const directory = __aeUploadDirectory(req, res);
if (!directory) return;
const rawKey = url.pathname.slice("/_aether/files/".length);
if (!/^(?:[a-f0-9]{16}|[a-f0-9]{32})-[a-zA-Z0-9._-]{1,80}$/.test(rawKey) || rawKey.includes("..")) {
sendJson(res, 400, { error: "Invalid file key" });
return;
}
const target = path.join(directory, rawKey);
if (!__aeNodeFs.existsSync(target) || __aeNodeFs.statSync(target).isDirectory()) {
sendJson(res, 404, { error: "File not found" });
return;
}
const buf = __aeNodeFs.readFileSync(target);
if (UPLOAD_ACCESS === "private") {
res.writeHead(200, {
"Content-Type": "application/octet-stream",
"Content-Disposition": 'attachment; filename="' + rawKey.slice(rawKey.indexOf("-") + 1) + '"',
"Content-Length": String(buf.length),
"X-Content-Type-Options": "nosniff",
"Access-Control-Allow-Origin": "*"
});
res.end(buf);
return;
}
const etag = `W/"f-${rawKey.slice(0, 16)}-${buf.length}"`;
if (req.headers["if-none-match"] === etag) {
res.writeHead(304, { ETag: etag, "Access-Control-Allow-Origin": "*" });
res.end();
return;
}
const ext = path.extname(rawKey).toLowerCase();
res.writeHead(200, {
"Content-Type": MIME[ext] || "application/octet-stream",
"Content-Length": String(buf.length),
"ETag": etag,
"Cache-Control": "public, max-age=31536000, immutable",
"X-Content-Type-Options": "nosniff",
"Access-Control-Allow-Origin": "*",
});
res.end(buf);
return;
}
if (url.pathname === "/_aether/ws/stats" && req.method === "GET") {
sendJson(res, 200, __aeWsStats(url.searchParams.get("channel")));
return;
}
if (url.pathname === "/_aether/ws/publish" && req.method === "POST") {
try {
const raw = await readBody(req);
const parsed = raw ? JSON.parse(raw) : {};
const ch = String(parsed.channel || "default");
const payload = String(parsed.payload ?? "");
const recipients = __aeWsBroadcast(ch, payload);
sendJson(res, 200, { ok: true, channel: ch, recipients });
} catch (e) {
sendJson(res, 400, { error: String(e && e.message ? e.message : "Invalid JSON") });
}
return;
}
if (url.pathname === "/_aether/openapi.json") {
if (req.headers["if-none-match"] === __aeOpenApiEtag) {
res.writeHead(304, { ETag: __aeOpenApiEtag, "Access-Control-Allow-Origin": "*" });
res.end();
return;
}
const body = res.__aeAcceptGzip ? __aeOpenApiGzip : __aeOpenApiBuf;
const hdrs = {
"Content-Type": "application/json; charset=utf-8",
"Content-Length": String(body.length),
"ETag": __aeOpenApiEtag,
"Cache-Control": "public, max-age=60",
"X-Content-Type-Options": "nosniff",
"Access-Control-Allow-Origin": "*",
};
if (res.__aeAcceptGzip) {
hdrs["Content-Encoding"] = "gzip";
hdrs["Vary"] = "Accept-Encoding";
}
res.writeHead(200, hdrs);
res.end(body);
return;
}
if (url.pathname === "/_aether/docs") {
res.writeHead(200, {
"Content-Type": "text/html; charset=utf-8",
"Content-Length": String(Buffer.byteLength(__AETHER_DOCS_HTML)),
"X-Content-Type-Options": "nosniff",
"Referrer-Policy": "strict-origin-when-cross-origin",
});
res.end(__AETHER_DOCS_HTML);
return;
}
if (url.pathname === "/_aether/events") {
if (req.method !== "GET") {
sendJson(res, 405, { error: "Method Not Allowed: /_aether/events requires GET" });
return;
}
const rawModels = url.searchParams.get("models");
const filter = rawModels
? new Set(rawModels.split(",").map((s) => s.trim()).filter(Boolean))
: null;
res.writeHead(200, {
"Content-Type": "text/event-stream; charset=utf-8",
"Cache-Control": "no-cache, no-transform",
"Connection": "keep-alive",
"X-Accel-Buffering": "no",
"Access-Control-Allow-Origin": "*",
});
res.write(": connected\n\n");
const client = { res, filter };
__aeLiveClients.add(client);
req.on("close", () => __aeLiveClients.delete(client));
return;
}
if (url.pathname.startsWith("/_aether/rpc/")) {
if (req.method !== "POST") {
sendJson(res, 405, { error: "Method Not Allowed: RPC endpoints require POST" });
return;
}
const contentType = String(req.headers["content-type"] || "").toLowerCase();
if (!contentType.includes("application/json")) {
sendJson(res, 415, { error: "Content-Type must be application/json" });
return;
}
const parts = url.pathname.slice("/_aether/rpc/".length).split("/");
const [svcName, methodName] = parts;
const svc = Object.prototype.hasOwnProperty.call(__aetherServices, svcName)
? __aetherServices[svcName]
: null;
if (!svc || !Object.prototype.hasOwnProperty.call(svc, methodName) || typeof svc[methodName] !== "function") {
sendJson(res, 404, { error: `Unknown RPC endpoint ${svcName}.${methodName}` });
return;
}
const reqUser = extractBearerUser(req);
const requiredAuth = __aetherAuthMeta[`${svcName}.${methodName}`];
if (requiredAuth === "user" || requiredAuth === "admin") {
if (!reqUser) {
sendJson(res, 401, { error: "No autorizado: token ausente o inválido" });
return;
}
if (requiredAuth === "admin" && reqUser.role !== "admin") {
sendJson(res, 403, { error: "Acceso denegado: se requiere rol admin" });
return;
}
}
try {
const raw = await readBody(req);
let parsed;
try {
parsed = raw ? JSON.parse(raw) : { args: [] };
} catch (_) {
sendJson(res, 400, { error: "Invalid JSON body" });
return;
}
const rpcKey = `${svcName}.${methodName}`;
const policy = Object.prototype.hasOwnProperty.call(__aetherPolicy, rpcKey) ? __aetherPolicy[rpcKey] : null;
const reqCtx = __ae_reqCtx(req, url);
const extraHdrs = {};
if (policy && policy.rateLimit > 0) {
const rl = __ae_checkRateLimit(`${reqCtx.ip}:rpc:${rpcKey}`, policy.rateLimit);
if (rl.headers) Object.assign(extraHdrs, rl.headers);
if (!rl.ok) {
__aeMetrics.rateLimited += 1;
sendJson(res, 429, { error: "Too Many Requests" }, extraHdrs);
return;
}
}
const cacheKey = policy && policy.cacheTtl > 0
? `rpc:${rpcKey}:${reqUser ? reqUser.id + ":" + reqUser.role : "anon"}:${raw}`
: null;
if (cacheKey) {
const hit = __ae_cacheGet(cacheKey);
if (hit) {
__aeMetrics.cacheHits += 1;
__aeMetrics.rpcCalls += 1;
extraHdrs["X-Aether-Cache"] = "HIT";
sendJson(res, hit.status, hit.payload, extraHdrs);
return;
}
}
const rpcMeta = Object.prototype.hasOwnProperty.call(__aetherRpc, rpcKey) ? __aetherRpc[rpcKey] : null;
let args;
try {
args = __ae_rpcArguments(rpcMeta, parsed);
} catch (e) {
const msg = `Invalid RPC arguments for ${rpcKey}: ${e && e.message ? e.message : e}`;
if (rpcMeta && rpcMeta.result) {
sendJson(res, 200, { result: err(msg) });
} else {
sendJson(res, 400, { error: msg });
}
return;
}
const genBefore = __aeDbWriteGen;
__aeMetrics.rpcCalls += 1;
const result = await __aeAuthStore.run({ user: reqUser, req: reqCtx }, () => svc[methodName](...args));
const payload = { result };
if (cacheKey) {
__aeMetrics.cacheMisses += 1;
__ae_cacheSet(cacheKey, 200, payload, policy.cacheTtl, genBefore);
extraHdrs["X-Aether-Cache"] = "MISS";
}
sendJson(res, 200, payload, Object.keys(extraHdrs).length ? extraHdrs : null);
} catch (e) {
if (e && e.statusCode === 413) {
sendJson(res, 413, { error: "Request payload exceeds 1 MiB limit" });
return;
}
if (e && (e.statusCode === 401 || e.statusCode === 403)) {
sendJson(res, e.statusCode, { error: e.message || "Unauthorized" });
return;
}
const failure = __ae_dataFailure(e);
if (failure) {
sendJson(res, failure.status, { error: failure.message });
return;
}
console.error("[aether] RPC error:", e);
sendJson(res, 500, { error: "Internal RPC error" });
}
return;
}
if (__aetherHttpRoutes.length > 0) {
const matched = __ae_matchRoute(__ae_httpTable, url.pathname, req.method || "GET");
if (matched.route) {
const r = matched.route;
const reqUser = extractBearerUser(req);
if (r.auth === "user" || r.auth === "admin") {
if (!reqUser) {
sendJson(res, 401, { error: "No autorizado: token ausente o inválido" });
return;
}
if (r.auth === "admin" && reqUser.role !== "admin") {
sendJson(res, 403, { error: "Acceso denegado: se requiere rol admin" });
return;
}
}
try {
const reqCtx = __ae_reqCtx(req, url);
const extraHdrs = {};
if (r.rateLimit > 0) {
const rl = __ae_checkRateLimit(`${reqCtx.ip}:http:${r.method}:${r.path}`, r.rateLimit);
if (rl.headers) Object.assign(extraHdrs, rl.headers);
if (!rl.ok) {
__aeMetrics.rateLimited += 1;
sendJson(res, 429, { error: "Too Many Requests" }, extraHdrs);
return;
}
}
const cacheKey = r.cacheTtl > 0 && r.method === "GET"
? `http:${url.pathname}${url.search}:${reqUser ? reqUser.id + ":" + reqUser.role : "anon"}`
: null;
if (cacheKey) {
const hit = __ae_cacheGet(cacheKey);
if (hit) {
__aeMetrics.cacheHits += 1;
__aeMetrics.restCalls += 1;
extraHdrs["X-Aether-Cache"] = "HIT";
sendJson(res, hit.status, hit.payload, extraHdrs);
return;
}
}
let rawBody = "";
let parsedJson = undefined;
if (r.method === "POST" || r.method === "PUT" || r.method === "PATCH") {
rawBody = await readBody(req);
if (!r.rawBodyOnly && rawBody.trim().length > 0) {
try {
parsedJson = JSON.parse(rawBody);
} catch (_) {
sendJson(res, 400, { error: "Invalid JSON body" });
return;
}
}
}
let args;
try {
args = r.extract(matched.params, url, rawBody, parsedJson);
} catch (e) {
sendJson(res, 400, { error: String((e && e.message) || e) });
return;
}
const genBefore = __aeDbWriteGen;
__aeMetrics.restCalls += 1;
const svc = __aetherServices[r.service];
const result = await __aeAuthStore.run({ user: reqUser, req: reqCtx }, () => svc[r.fnName](...args));
const {status: outStatus, payload: outPayload} = __ae_httpResponse(r, result);
if (cacheKey && outStatus === 200) {
__aeMetrics.cacheMisses += 1;
__ae_cacheSet(cacheKey, outStatus, outPayload, r.cacheTtl, genBefore);
extraHdrs["X-Aether-Cache"] = "MISS";
}
sendJson(res, outStatus, outPayload, Object.keys(extraHdrs).length ? extraHdrs : null);
} catch (e) {
if (e && e.statusCode === 413) {
sendJson(res, 413, { error: "Request payload exceeds 1 MiB limit" });
return;
}
if (e && (e.statusCode === 401 || e.statusCode === 403)) {
sendJson(res, e.statusCode, { error: e.message || "Unauthorized" });
return;
}
const failure = __ae_dataFailure(e);
if (failure) {
sendJson(res, failure.status, { error: failure.message });
return;
}
console.error("[aether] HTTP route error:", e);
sendJson(res, 500, { error: "Internal server error" });
}
return;
} else if (matched.allowedMethods.length > 0) {
sendJson(
res,
405,
{ error: `Method Not Allowed: ${req.method} ${url.pathname}` },
{ Allow: matched.allowedMethods.join(", ") }
);
return;
}
}
if (req.method !== "GET" && req.method !== "HEAD") {
sendJson(res, 404, {
error: `No route for ${req.method} ${url.pathname}`,
routes: __aetherHttpRoutes.map((r) => `${r.method} ${r.path}`),
});
return;
}
let relPath = url.pathname === "/" ? "index.html" : url.pathname.replace(/^\/+/, "");
let filePath = path.resolve(WEB_DIR, relPath);
const insideWeb = filePath === WEB_DIR || filePath.startsWith(WEB_DIR + path.sep);
if (!insideWeb || !__aeNodeFs.existsSync(filePath) || __aeNodeFs.statSync(filePath).isDirectory()) {
filePath = path.join(WEB_DIR, "index.html");
}
if (__aeNodeFs.existsSync(filePath)) {
const ext = path.extname(filePath);
if (__aeDevHook) {
if (ext === ".html" && typeof __aeDevHook.transformHtml === "function") {
const html = __aeDevHook.transformHtml(__aeNodeFs.readFileSync(filePath, "utf8"));
res.writeHead(200, { "Content-Type": MIME[ext] || "text/html; charset=utf-8" });
res.end(html);
return;
}
res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
__aeNodeFs.createReadStream(filePath).pipe(res);
return;
}
const asset = __ae_getStaticAsset(filePath);
if (req.headers["if-none-match"] === asset.etag) {
res.writeHead(304, { ETag: asset.etag });
res.end();
return;
}
const useGzip = Boolean(res.__aeAcceptGzip && asset.gzip);
const body = useGzip ? asset.gzip : asset.raw;
const hdrs = {
"Content-Type": asset.mime,
"Content-Length": String(body.length),
"ETag": asset.etag,
"Cache-Control": asset.ext === ".html" ? "no-cache" : "public, max-age=300",
"X-Content-Type-Options": "nosniff",
"Referrer-Policy": "strict-origin-when-cross-origin",
};
if (useGzip) {
hdrs["Content-Encoding"] = "gzip";
hdrs["Vary"] = "Accept-Encoding";
}
res.writeHead(200, hdrs);
res.end(body);
} else {
res.writeHead(404, { "Content-Type": "text/plain" });
res.end("Not found");
}
};
function __aeWsEncodeText(text) {
const payload = Buffer.from(String(text), "utf8");
const len = payload.length;
if (len < 126) return Buffer.concat([Buffer.from([0x81, len]), payload]);
if (len < 65536) {
const hdr = Buffer.alloc(4);
hdr[0] = 0x81; hdr[1] = 126; hdr.writeUInt16BE(len, 2);
return Buffer.concat([hdr, payload]);
}
const hdr = Buffer.alloc(10);
hdr[0] = 0x81; hdr[1] = 127; hdr.writeBigUInt64BE(BigInt(len), 2);
return Buffer.concat([hdr, payload]);
}
function __aeNodeWsUpgrade(req, socket) {
const url = new URL(req.url || "/", "http://localhost");
if (url.pathname.startsWith("/_orkalio/")) url.pathname = "/_aether/" + url.pathname.slice(10);
if (url.pathname !== "/_aether/ws" || !__aeOriginAllowed(req.headers.origin)) {
socket.destroy();
return;
}
const key = req.headers["sec-websocket-key"];
if (!key) { socket.destroy(); return; }
const accept = crypto
.createHash("sha1")
.update(String(key) + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11")
.digest("base64");
socket.write(
"HTTP/1.1 101 Switching Protocols\r\n" +
"Upgrade: websocket\r\n" +
"Connection: Upgrade\r\n" +
`Sec-WebSocket-Accept: ${accept}\r\n\r\n`
);
const channel = url.searchParams.get("channel") || "default";
const client = {
send(text) {
if (!socket.destroyed) socket.write(__aeWsEncodeText(text));
},
};
__aeWsJoin(channel, client);
let buf = Buffer.alloc(0);
socket.on("data", (chunk) => {
buf = Buffer.concat([buf, chunk]);
while (buf.length >= 2) {
const opcode = buf[0] & 0x0f;
const masked = (buf[1] & 0x80) !== 0;
let len = buf[1] & 0x7f;
let offset = 2;
if (len === 126) {
if (buf.length < 4) return;
len = buf.readUInt16BE(2);
offset = 4;
} else if (len === 127) {
if (buf.length < 10) return;
len = Number(buf.readBigUInt64BE(2));
offset = 10;
}
const need = offset + (masked ? 4 : 0) + len;
if (buf.length < need) return;
let data = buf.subarray(offset + (masked ? 4 : 0), need);
if (masked) {
const mask = buf.subarray(offset, offset + 4);
const unmasked = Buffer.alloc(len);
for (let i = 0; i < len; i++) unmasked[i] = data[i] ^ mask[i & 3];
data = unmasked;
}
buf = buf.subarray(need);
if (opcode === 0x8) {
socket.end();
return;
} else if (opcode === 0x9) {
if (!socket.destroyed) socket.write(Buffer.concat([Buffer.from([0x8a, data.length]), data]));
} else if (opcode === 0x1) {
const msg = data.toString("utf8");
let ch = channel;
let payload = msg;
try {
const parsed = JSON.parse(msg);
if (parsed && typeof parsed.payload === "string") {
payload = parsed.payload;
if (parsed.channel) ch = String(parsed.channel);
}
} catch (_) {}
__aeWsBroadcast(ch, payload);
}
}
});
const cleanup = () => __aeWsLeave(channel, client);
socket.on("close", cleanup);
socket.on("error", cleanup);
}
let server;
const __useBunNative = typeof Bun !== "undefined" && typeof Bun.serve === "function" && !__aeDevHook;
if (__useBunNative) {
const __bunSrv = Bun.serve({
port: PORT,
...(__aeHost ? {hostname: __aeHost} : {}),
fetch(webReq, bunServer) {
if (!__aeOriginAllowed(webReq.headers.get("origin"))) {
return Response.json({error: "Origin not allowed"}, {status: 403, headers: {Vary: "Origin"}});
}
const u = new URL(webReq.url);
if (u.pathname.startsWith("/_orkalio/")) u.pathname = "/_aether/" + u.pathname.slice(10);
if (u.pathname === "/_aether/ws") {
const ch = u.searchParams.get("channel") || "default";
if (bunServer.upgrade(webReq, { data: { channel: ch } })) return;
return new Response("WebSocket upgrade failed", { status: 400 });
}
const headers = {};
webReq.headers.forEach((v, k) => { headers[k.toLowerCase()] = v; });
return (async () => {
const bodyBuf = (webReq.method !== "GET" && webReq.method !== "HEAD")
? Buffer.from(await webReq.arrayBuffer())
: Buffer.alloc(0);
const req = Object.assign(new __AeEventEmitter(), {
method: webReq.method,
url: u.pathname + u.search,
headers,
socket: { remoteAddress: (bunServer.requestIP && bunServer.requestIP(webReq)?.address) || "127.0.0.1" },
destroy() {},
});
return new Promise((resolve) => {
let status = 200;
const outHeaders = new Headers();
let streamCtrl = null;
let resolved = false;
const chunks = [];
const isStream = () => (outHeaders.get("content-type") || "").includes("text/event-stream");
const res = Object.assign(new __AeEventEmitter(), {
statusCode: 200,
headersSent: false,
setHeader(k, v) { outHeaders.set(k, String(v)); },
writeHead(code, hdrs = {}) {
status = code;
this.statusCode = code;
for (const [k, v] of Object.entries(hdrs)) if (v !== undefined) outHeaders.set(k, String(v));
this.headersSent = true;
if (isStream() && !resolved) {
resolved = true;
const rs = new ReadableStream({
start(ctrl) { streamCtrl = ctrl; },
cancel() { req.emit("close"); },
});
resolve(new Response(rs, { status, headers: outHeaders }));
}
},
write(chunk) {
const b = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
if (streamCtrl) { try { streamCtrl.enqueue(b); } catch (_) {} }
else chunks.push(b);
return true;
},
end(chunk) {
if (chunk !== undefined) this.write(chunk);
this.emit("finish");
if (streamCtrl) { try { streamCtrl.close(); } catch (_) {} return; }
if (!resolved) {
resolved = true;
resolve(new Response(status === 204 || status === 304 ? null : Buffer.concat(chunks), { status, headers: outHeaders }));
}
},
});
Promise.resolve(__aeHandleHttp(req, res)).catch((e) => {
if (!resolved) {
resolved = true;
resolve(new Response(JSON.stringify({ error: "Internal server error" }), { status: 500, headers: { "Content-Type": "application/json" } }));
}
});
queueMicrotask(() => {
if (bodyBuf.length) req.emit("data", bodyBuf);
req.emit("end");
});
});
})();
},
websocket: {
open(ws) {
const ch = (ws.data && ws.data.channel) || "default";
const client = { send(text) { ws.send(String(text)); } };
ws.data = { channel: ch, client };
__aeWsJoin(ch, client);
},
message(ws, raw) {
const msg = typeof raw === "string" ? raw : Buffer.from(raw).toString("utf8");
let ch = (ws.data && ws.data.channel) || "default";
let payload = msg;
try {
const parsed = JSON.parse(msg);
if (parsed && typeof parsed.payload === "string") {
payload = parsed.payload;
if (parsed.channel) ch = String(parsed.channel);
}
} catch (_) {}
__aeWsBroadcast(ch, payload);
},
close(ws) {
if (ws.data && ws.data.client) __aeWsLeave(ws.data.channel, ws.data.client);
},
},
});
server = {
address() { return { port: __bunSrv.port }; },
close(cb) { try { __bunSrv.stop(true); } catch (_) {} if (cb) cb(); },
closeAllConnections() {},
listen(_p, _host, cb) { if (cb) cb(); },
};
} else {
server = __aeNodeHttp.createServer((req, res) => {
__aeHandleHttp(req, res).catch(() => {
if (!res.headersSent) sendJson(res, 500, {error: "Internal server error"});
else res.end();
});
});
server.on("upgrade", __aeNodeWsUpgrade);
}
if (__aeDevHook && typeof __aeDevHook.attachServer === "function") {
__aeDevHook.attachServer(server, db);
}
const __aeJobTimers = [];
if (process.env.AETHER_DISABLE_JOBS !== "1" && __aetherWorkers.length > 0) {
let reportedQueueFailure = false;
const qt = setInterval(() => {
queue.drain().then(() => { reportedQueueFailure = false; }, () => {
if (!reportedQueueFailure) console.error("Queue storage unavailable. Retrying on next poll.");
reportedQueueFailure = true;
});
}, 250);
qt.unref();
__aeJobTimers.push(qt);
}
if (process.env.AETHER_DISABLE_JOBS !== "1" && __aetherJobs.length > 0) {
for (const job of __aetherJobs) {
let running = false;
const runJob = async () => {
if (running) return;
running = true;
try {
const svc = __aetherServices[job.service];
await __aeAuthStore.run({ user: null }, () => svc[job.fnName]());
} catch (e) {
console.error(`[aether] job '${job.name}' error:`, e);
} finally {
running = false;
}
};
if (job.kind === "every") {
const t = setInterval(runJob, Math.max(1, job.seconds) * 1000);
t.unref();
__aeJobTimers.push(t);
} else if (job.kind === "cron") {
let lastMinuteKey = "";
const tick = () => {
const d = new Date();
const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${d.getHours()}-${d.getMinutes()}`;
if (key === lastMinuteKey) return;
if (__ae_cronMatches(job.expr, d)) {
lastMinuteKey = key;
runJob();
}
};
const t = setInterval(tick, 15000);
t.unref();
__aeJobTimers.push(t);
}
}
}
const __aeShutdown = async () => {
for (const t of __aeJobTimers) { try { clearInterval(t); } catch (_) {} }
try { await __aeCloudSync.flush(); } catch (_) {}
try { if (typeof server.closeAllConnections === "function") server.closeAllConnections(); } catch (_) {}
try { server.close(() => { try { if (db && typeof db.close === "function") db.close(); } catch (_) {} process.exit(0); }); } catch (_) { process.exit(0); }
};
process.on("SIGTERM", __aeShutdown);
process.on("SIGINT", __aeShutdown);
Promise.resolve(__aeCloudSync.hydrate()).finally(() => {
server.listen(PORT, __aeHost, () => {
const addr = server.address();
const boundPort = addr && typeof addr === "object" ? addr.port : PORT;
console.log(`[aether] Full-stack server running at http://localhost:${boundPort} (db=${db.driver}, sync=${__aeCloudSync.mode})`);
});
});
