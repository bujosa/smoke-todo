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
const __ae_themes = new Map([]);
const __AE_NET_ERR = "No se pudo conectar. Inténtalo de nuevo.";
let __aeAuthToken = (() => {
try {
if (typeof localStorage !== "undefined") return localStorage.getItem("__ae_token") || "";
} catch (_) {}
return "";
})();
let __ae_onRouteChange = null;
function __ae_subscribeChannel(channel, handler) {
if (typeof WebSocket === "undefined" || typeof location === "undefined") {
return () => {};
}
let closed = false;
let ws = null;
let timer = null;
let delay = 800;
const proto = location.protocol === "https:" ? "wss:" : "ws:";
const url = `${proto}//${location.host}/_aether/ws?channel=${encodeURIComponent(String(channel))}`;
function connect() {
if (closed) return;
try {
ws = new WebSocket(url);
ws.onopen = () => { delay = 800; };
ws.onmessage = (ev) => {
if (closed) return;
let payload = String(ev.data ?? "");
try {
const parsed = JSON.parse(payload);
if (parsed && typeof parsed.payload === "string") payload = parsed.payload;
} catch (_) {}
try { Promise.resolve(handler(payload)).catch(() => {}); } catch (_) {}
};
ws.onclose = () => {
ws = null;
if (!closed) {
timer = setTimeout(connect, delay);
delay = Math.min(delay * 2, 5000);
}
};
ws.onerror = () => { try { ws && ws.close(); } catch (_) {} };
} catch (_) {}
}
connect();
return () => {
closed = true;
if (timer) clearTimeout(timer);
if (ws) { try { ws.close(); } catch (_) {} }
};
}
const realtime = {
async publish(channel, payload) {
try {
const headers = { "Content-Type": "application/json" };
if (__aeAuthToken) headers["Authorization"] = `Bearer ${__aeAuthToken}`;
const res = await fetch("/_aether/ws/publish", {
method: "POST",
headers,
body: JSON.stringify({ channel: String(channel), payload: String(payload) }),
});
return res.ok;
} catch (_) {
return false;
}
},
async presence(channel) {
try {
const res = await fetch(`/_aether/ws/stats?channel=${encodeURIComponent(String(channel))}`);
if (!res.ok) return 0;
const data = await res.json();
return Number((data && data.channels && data.channels[String(channel)]) || 0);
} catch (_) {
return 0;
}
},
};
function __ae_subscribeLive(models, handler) {
if (typeof EventSource === "undefined" || !Array.isArray(models) || models.length === 0) {
return () => {};
}
let closed = false;
let es = null;
let reconnectTimer = null;
let debounceTimer = null;
let delay = 1000;
let reconnecting = false;
const url = `/_aether/events?models=${encodeURIComponent(models.join(","))}`;
function trigger() {
if (closed) return;
if (debounceTimer) clearTimeout(debounceTimer);
debounceTimer = setTimeout(() => {
debounceTimer = null;
if (!closed) {
try { Promise.resolve(handler()).catch(() => {}); } catch (_) {}
}
}, 60);
}
function connect() {
if (closed) return;
try {
const stream = new EventSource(url);
es = stream;
stream.onopen = () => {
if (closed || es !== stream) return;
delay = 1000;
if (reconnecting) trigger();
reconnecting = false;
};
stream.addEventListener("change", trigger);
stream.onerror = () => {
if (es !== stream) return;
es = null;
try { stream.close(); } catch (_) {}
retry();
};
} catch (_) { retry(); }
}
function retry() {
if (closed) return;
reconnecting = true;
reconnectTimer = setTimeout(connect, delay);
delay = Math.min(delay * 2, 5000);
}
connect();
return () => {
closed = true;
if (debounceTimer) clearTimeout(debounceTimer);
if (reconnectTimer) clearTimeout(reconnectTimer);
if (es) { try { es.close(); } catch (_) {} es = null; }
};
}
async function __ae_rpc(service, method, args, expectResult = false) {
const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
const timer = controller ? setTimeout(() => controller.abort(), 10000) : null;
try {
const headers = { "Content-Type": "application/json" };
if (__aeAuthToken) headers["Authorization"] = `Bearer ${__aeAuthToken}`;
const res = await fetch(`/_aether/rpc/${service}/${method}`, {
method: "POST",
headers,
body: JSON.stringify({ args }),
signal: controller ? controller.signal : undefined,
});
if (!res.ok) {
try {
const errBody = await res.json();
if (errBody && typeof errBody.error === "string") return err(errBody.error);
} catch (_) {}
return err(__AE_NET_ERR);
}
const data = await res.json();
if (!data || typeof data !== "object" || !Object.prototype.hasOwnProperty.call(data, "result")) {
return err(__AE_NET_ERR);
}
const r = data.result;
if (expectResult) {
if (!r || typeof r !== "object" || (r._tag !== "Ok" && r._tag !== "Err")) {
return err(__AE_NET_ERR);
}
if (r._tag === "Err" && typeof r.error !== "string") {
return err(__AE_NET_ERR);
}
}
return r;
} catch (_) {
return err(__AE_NET_ERR);
} finally {
if (timer) clearTimeout(timer);
}
}
let __aePendingFocus = null;
function __ae_flushFocus() {
if (!__aePendingFocus || typeof document === "undefined") return;
const id = __aePendingFocus;
__aePendingFocus = null;
const target = document.querySelector(`[data-ae-id="${CSS.escape(String(id))}"]`);
if (target && typeof target.focus === "function" && !target.disabled) {
target.focus();
}
}
const ui = {
toast(msg) {
if (typeof document === "undefined") {
console.log("[ui.toast]", msg);
return;
}
let host = document.getElementById("__ae_toast_host");
if (!host) {
host = document.createElement("div");
host.id = "__ae_toast_host";
host.className = "ae-toast-host";
host.setAttribute("role", "status");
host.setAttribute("aria-live", "polite");
document.body.appendChild(host);
}
const item = document.createElement("div");
item.className = "ae-toast";
item.innerHTML = `<span class="ae-toast-dot"></span><span class="ae-toast-text"></span>`;
item.querySelector(".ae-toast-text").textContent = String(msg);
host.appendChild(item);
setTimeout(() => {
item.classList.add("ae-toast-out");
setTimeout(() => item.remove(), 260);
}, 2600);
},
celebrate() {
if (typeof document === "undefined" || typeof window === "undefined") return;
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
const canvas = document.createElement("canvas");
canvas.className = "ae-confetti-canvas";
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
document.body.appendChild(canvas);
const ctx = canvas.getContext("2d");
if (!ctx) { canvas.remove(); return; }
const colors = ["#14634C", "#10B981", "#F59E0B", "#6366F1", "#EC4899", "#34D399"];
const pieces = Array.from({ length: 72 }, (_, i) => {
const angle = (Math.PI * 2 * i) / 72 + (Math.random() - 0.5) * 0.4;
const speed = 4 + Math.random() * 7;
return {
x: canvas.width * (0.35 + Math.random() * 0.3),
y: canvas.height * 0.35,
vx: Math.cos(angle) * speed,
vy: Math.sin(angle) * speed - 4.5,
size: 5 + Math.random() * 6,
rot: Math.random() * Math.PI * 2,
vrot: (Math.random() - 0.5) * 0.25,
color: colors[i % colors.length],
life: 1,
};
});
let frame = 0;
function tick() {
frame++;
ctx.clearRect(0, 0, canvas.width, canvas.height);
let alive = false;
for (const p of pieces) {
p.x += p.vx;
p.y += p.vy;
p.vy += 0.22;
p.vx *= 0.985;
p.rot += p.vrot;
p.life -= 0.014;
if (p.life > 0 && p.y < canvas.height + 20) {
alive = true;
ctx.save();
ctx.globalAlpha = Math.max(0, p.life);
ctx.translate(p.x, p.y);
ctx.rotate(p.rot);
ctx.fillStyle = p.color;
ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
ctx.restore();
}
}
if (alive && frame < 110) requestAnimationFrame(tick);
else canvas.remove();
}
requestAnimationFrame(tick);
},
pulse(controlId) {
if (typeof document === "undefined" || !controlId) return;
setTimeout(() => {
const el = document.querySelector(`[data-ae-id="${CSS.escape(String(controlId))}"]`);
if (!el) return;
el.classList.remove("ae-pop-anim");
void el.offsetWidth;
el.classList.add("ae-pop-anim");
setTimeout(() => el.classList.remove("ae-pop-anim"), 380);
}, 0);
},
burst(controlId, label = "+1") {
if (typeof document === "undefined" || !controlId) return;
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
const el = document.querySelector(`[data-ae-id="${CSS.escape(String(controlId))}"]`);
if (!el) return;
const rect = el.getBoundingClientRect();
const chip = document.createElement("span");
chip.className = "ae-float-chip";
chip.textContent = String(label);
chip.style.left = `${rect.left + rect.width / 2}px`;
chip.style.top = `${rect.top}px`;
document.body.appendChild(chip);
setTimeout(() => chip.remove(), 700);
},
alert(msg) { if (typeof window !== "undefined") window.alert(msg); },
copy(text) {
const val = String(text ?? "");
try {
if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
navigator.clipboard.writeText(val).catch(() => {});
return;
}
} catch (_) {}
if (typeof document !== "undefined") {
try {
const ta = document.createElement("textarea");
ta.value = val;
ta.style.position = "fixed";
ta.style.opacity = "0";
document.body.appendChild(ta);
ta.select();
document.execCommand("copy");
ta.remove();
} catch (_) {}
}
},
focus(controlId) {
if (!controlId) return;
__aePendingFocus = String(controlId);
setTimeout(() => __ae_flushFocus(), 0);
},
set_token(token) {
__aeAuthToken = String(token || "");
try { if (typeof localStorage !== "undefined") localStorage.setItem("__ae_token", __aeAuthToken); } catch (_) {}
},
clear_token() {
__aeAuthToken = "";
try { if (typeof localStorage !== "undefined") localStorage.removeItem("__ae_token"); } catch (_) {}
},
get_token() {
return __aeAuthToken;
},
navigate(path) {
if (typeof window !== "undefined") {
const target = String(path || "/");
if (window.location.pathname !== target) {
window.history.pushState({}, "", target);
}
if (typeof __ae_onRouteChange === "function") __ae_onRouteChange();
if (typeof window.scrollTo === "function") window.scrollTo(0, 0);
}
},
back() {
if (typeof window !== "undefined") {
if (window.history.length > 1) {
window.history.back();
} else {
ui.navigate("/");
}
}
},
};
const __aeMemStorage = new Map();
const storage = {
get(key) {
const k = String(key);
try {
if (typeof localStorage !== "undefined") {
const v = localStorage.getItem(`__ae_s:${k}`);
if (v !== null) return v;
}
} catch (_) {}
return __aeMemStorage.get(k) || "";
},
set(key, val) {
const k = String(key);
const v = String(val ?? "");
__aeMemStorage.set(k, v);
try {
if (typeof localStorage !== "undefined") localStorage.setItem(`__ae_s:${k}`, v);
} catch (_) {}
},
remove(key) {
const k = String(key);
__aeMemStorage.delete(k);
try {
if (typeof localStorage !== "undefined") localStorage.removeItem(`__ae_s:${k}`);
} catch (_) {}
},
};
const device = {
haptics: {
impact(style = "medium") {
try {
if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
navigator.vibrate(style === "heavy" ? 35 : style === "light" ? 10 : 20);
}
} catch (_) {}
},
},
camera: {
async capture() {
return err("device.camera.capture requires a mobile runtime");
},
},
gps: {
async current() {
if (typeof navigator === "undefined" || !navigator.geolocation) {
return err("Geolocation unavailable in this browser");
}
return new Promise((resolve) => {
navigator.geolocation.getCurrentPosition(
(pos) => resolve(ok(`${pos.coords.latitude},${pos.coords.longitude}`)),
(e) => resolve(err(String((e && e.message) || "Location denied"))),
{ timeout: 8000 }
);
});
},
},
biometrics: {
async authenticate(_reason = "") {
return err("device.biometrics.authenticate requires a mobile runtime");
},
},
push: {
async request_permission() {
if (typeof Notification === "undefined" || typeof Notification.requestPermission !== "function") {
return err("Notifications unavailable in this browser");
}
try {
const res = await Notification.requestPermission();
return res === "granted" ? ok("granted") : err("Notification permission denied");
} catch (e) {
return err(String((e && e.message) || e));
}
},
},
};
let __aeModalClose = null;
if (typeof document !== "undefined") {
document.addEventListener("pointermove", (e) => {
const card = e.target && e.target.closest ? e.target.closest(".ae-card-product, .ae-card-elevated") : null;
if (!card) return;
const rect = card.getBoundingClientRect();
card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
card.style.setProperty("--my", `${e.clientY - rect.top}px`);
}, { passive: true });
document.addEventListener("keydown", (e) => {
if (e.key === "Escape" && typeof __aeModalClose === "function") {
e.preventDefault();
__aeModalClose();
}
});
}
const __ae_builtinBars = new Map([["ocean","#081526"],["dark","#0b0d14"],["docs","#090b10"],["store","#0f172a"],["focus","#6366f1"]]);
let __ae_activeMotion = {};
function __ae_useTheme(value) {
const name = __ae_themes.has(value) || __ae_builtinBars.has(value) ? value : "dark";
const custom = __ae_themes.get(name);
__ae_activeMotion = custom?.motion || {};
if (typeof document !== "undefined") {
const root = document.documentElement;
if (root.dataset.aeTheme !== name) {
root.dataset.aeTheme = root.dataset.theme = name;
const dark = custom?.dark ?? (name !== "focus" && name !== "store");
root.dataset.aeScheme = dark ? "dark" : "light";
const meta = document.querySelector('meta[name="theme-color"]');
if (meta) meta.content = custom?.background ?? __ae_builtinBars.get(name);
}
}
return name;
}
function __ae_h(tag, props, children, key = null, cssClass) {
if (cssClass) {
props.className = props.className ? props.className + " " + cssClass : cssClass;
}
return { tag, props: props || {}, children: (children || []).flat(), key };
}
function __ae_tabKey(event) {
const current = event.currentTarget;
const tabs = Array.from(current.parentElement.children);
const index = tabs.indexOf(current);
let next;
switch (event.key) {
case "Home": next = 0; break;
case "End": next = tabs.length - 1; break;
case "ArrowRight": next = (index + 1) % tabs.length; break;
case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
default: return;
}
event.preventDefault();
tabs[next].click();
}
const __aeSvgTags = new Set(["svg", "g", "defs", "linearGradient", "stop", "path", "rect", "polyline", "polygon", "circle", "line", "text", "title"]);
function __ae_renderChart(kind, title, labels, values, tone, height, key = null, cssClass) {
const ls = Array.isArray(labels) ? labels.map(String) : [];
const vs = Array.isArray(values) ? values.map((v) => Number(v) || 0) : [];
const n = Math.max(ls.length, vs.length);
const h = Math.max(110, Number(height) || 180);
const w = 480;
const padL = 28, padR = 16, padT = 18, padB = 30;
const cw = w - padL - padR;
const ch = h - padT - padB;
const maxVal = Math.max(1, ...vs.map((v) => Math.abs(v)));
const colors = { accent: "#6366f1", success: "#10b981", warning: "#f59e0b", danger: "#ef4444", neutral: "#64748b" };
const stroke = colors[String(tone || "accent")] || colors.accent;
const svgKids = [
__ae_h("line", { x1: padL, y1: padT + ch, x2: w - padR, y2: padT + ch, stroke: "rgba(148,163,184,0.28)", "stroke-width": "1" }, []),
__ae_h("line", { x1: padL, y1: padT + ch / 2, x2: w - padR, y2: padT + ch / 2, stroke: "rgba(148,163,184,0.14)", "stroke-dasharray": "3 3", "stroke-width": "1" }, []),
];
const k = String(kind || "bar").toLowerCase();
if (n > 0) {
if (k === "line" || k === "area") {
const pts = [];
for (let i = 0; i < n; i++) {
const val = vs[i] || 0;
const x = padL + (n === 1 ? cw / 2 : (i / (n - 1)) * cw);
const y = padT + ch - (Math.max(0, val) / maxVal) * ch;
pts.push([x, y, val, ls[i] || String(i + 1)]);
}
const ptStr = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
if (k === "area") {
const poly = `${padL},${padT + ch} ${ptStr} ${pts[pts.length - 1][0].toFixed(1)},${padT + ch}`;
svgKids.push(__ae_h("polygon", { points: poly, fill: stroke, "fill-opacity": "0.18" }, []));
}
svgKids.push(__ae_h("polyline", { points: ptStr, fill: "none", stroke, "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round" }, []));
for (const [x, y, val, lbl] of pts) {
svgKids.push(__ae_h("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: "4", fill: stroke }, [__ae_h("title", {}, [`${lbl}: ${val}`])]));
svgKids.push(__ae_h("text", { x: x.toFixed(1), y: (h - 8).toFixed(1), "text-anchor": "middle", fill: "currentColor", opacity: "0.68", "font-size": "10.5" }, [lbl.slice(0, 10)]));
}
} else {
const slot = cw / n;
const bw = Math.max(10, Math.min(44, slot * 0.62));
for (let i = 0; i < n; i++) {
const val = vs[i] || 0;
const lbl = ls[i] || String(i + 1);
const bh = Math.max(2, (Math.max(0, val) / maxVal) * ch);
const x = padL + i * slot + (slot - bw) / 2;
const y = padT + ch - bh;
svgKids.push(__ae_h("rect", { x: x.toFixed(1), y: y.toFixed(1), width: bw.toFixed(1), height: bh.toFixed(1), rx: "5", fill: stroke, opacity: "0.9" }, [__ae_h("title", {}, [`${lbl}: ${val}`])]));
svgKids.push(__ae_h("text", { x: (x + bw / 2).toFixed(1), y: Math.max(11, y - 5).toFixed(1), "text-anchor": "middle", fill: "currentColor", opacity: "0.78", "font-size": "10" }, [String(val)]));
svgKids.push(__ae_h("text", { x: (x + bw / 2).toFixed(1), y: (h - 8).toFixed(1), "text-anchor": "middle", fill: "currentColor", opacity: "0.68", "font-size": "10.5" }, [lbl.slice(0, 10)]));
}
}
}
const kids = [];
if (title) kids.push(__ae_h("div", { className: "ae-chart-title" }, [String(title)]));
kids.push(__ae_h("svg", { className: "ae-chart-svg", viewBox: `0 0 ${w} ${h}`, preserveAspectRatio: "xMidYMid meet" }, svgKids));
return __ae_h("div", { className: "ae-chart" }, kids, key, cssClass);
}
function __ae_applyProps(el, prevProps, nextProps) {
el.__aeHandlers = el.__aeHandlers || {};
const keys = new Set([...Object.keys(prevProps || {}), ...Object.keys(nextProps || {})]);
for (const k of keys) {
const v = nextProps[k];
if (k === "__film" && el.localName === "orkalio-canvas") {
el.scene = v;
continue;
}
if (k === "className") {
const nextCls = v || "";
if (typeof SVGElement !== "undefined" && el instanceof SVGElement) {
if (el.getAttribute("class") !== nextCls) el.setAttribute("class", nextCls);
} else if (el.className !== nextCls) {
el.className = nextCls;
}
} else if (k === "style") {
if (v == null) el.removeAttribute("style");
else if (el.getAttribute("style") !== v) el.setAttribute("style", v);
} else if (k === "value") {
if (!el.__aeComposing) {
const nextVal = String(v ?? "");
if (el.value !== nextVal) el.value = nextVal;
}
} else if (k === "maxLength") {
if (v == null) el.removeAttribute("maxlength");
else el.setAttribute("maxlength", String(v));
} else if (k === "checked") {
el.checked = Boolean(v);
} else if (k === "selected") {
el.selected = Boolean(v);
} else if (k === "disabled") {
el.disabled = Boolean(v);
} else if (k.startsWith("on")) {
const ev = k.slice(2).toLowerCase();
if (el.__aeHandlers[ev]) {
el.removeEventListener(ev, el.__aeHandlers[ev]);
delete el.__aeHandlers[ev];
}
if (typeof v === "function") {
el.__aeHandlers[ev] = v;
el.addEventListener(ev, v);
}
} else if (v === null || v === undefined || v === false) {
if (el.hasAttribute(k)) el.removeAttribute(k);
} else if (prevProps[k] !== v) {
el.setAttribute(k, String(v));
}
}
}
function __ae_createDom(vnode) {
if (typeof vnode === "string" || typeof vnode === "number") {
return document.createTextNode(String(vnode));
}
const el = __aeSvgTags.has(vnode.tag)
? document.createElementNS("http://www.w3.org/2000/svg", vnode.tag)
: document.createElement(vnode.tag);
for (const child of vnode.children) {
el.appendChild(__ae_createDom(child));
}
__ae_applyProps(el, {}, vnode.props);
vnode._el = el;
return el;
}
function __ae_isKeyed(vnode) {
return vnode && typeof vnode === "object" && vnode.key !== null && vnode.key !== undefined;
}
function __ae_patchChildren(parent, oldChildren, newChildren) {
const hasKeyed = newChildren.some(__ae_isKeyed) || oldChildren.some(__ae_isKeyed);
if (!hasKeyed) {
const maxLen = Math.max(oldChildren.length, newChildren.length);
for (let i = 0; i < maxLen; i++) {
__ae_patchNode(parent, oldChildren[i], newChildren[i], i);
}
while (parent.childNodes.length > newChildren.length) {
parent.removeChild(parent.lastChild);
}
return;
}
const oldByKey = new Map();
for (let i = 0; i < oldChildren.length; i++) {
const oc = oldChildren[i];
if (__ae_isKeyed(oc)) {
oldByKey.set(String(oc.key), oc);
}
}
const usedKeys = new Set();
for (let i = 0; i < newChildren.length; i++) {
const nc = newChildren[i];
let dom = null;
if (__ae_isKeyed(nc)) {
const k = String(nc.key);
const match = oldByKey.get(k);
if (match && match.tag === nc.tag && match._el) {
usedKeys.add(k);
dom = match._el;
nc._el = dom;
__ae_applyProps(dom, match.props, nc.props);
__ae_patchChildren(dom, match.children, nc.children);
} else {
dom = __ae_createDom(nc);
}
} else {
const previous = oldChildren[i];
if (previous && !__ae_isKeyed(previous) && previous._el?.parentNode === parent && previous.tag === nc.tag) {
dom = previous._el;
nc._el = dom;
__ae_applyProps(dom, previous.props, nc.props);
__ae_patchChildren(dom, previous.children, nc.children);
} else {
dom = __ae_createDom(nc);
}
}
const refNode = parent.childNodes[i] || null;
if (refNode !== dom) {
if (dom.parentNode === parent && dom.contains(document.activeElement)) {
const after = dom.nextSibling;
while (parent.childNodes[i] !== dom) parent.insertBefore(parent.childNodes[i], after);
} else {
parent.insertBefore(dom, refNode);
}
}
}
for (const [k, oc] of oldByKey.entries()) {
if (!usedKeys.has(k) && oc._el && oc._el.parentNode === parent) {
parent.removeChild(oc._el);
}
}
while (parent.childNodes.length > newChildren.length) {
parent.removeChild(parent.lastChild);
}
}
function __ae_patchNode(parent, oldVNode, newVNode, index) {
const existing = parent.childNodes[index];
if (oldVNode == null) {
if (newVNode != null) parent.appendChild(__ae_createDom(newVNode));
return newVNode;
}
if (newVNode == null) {
if (existing) parent.removeChild(existing);
return null;
}
const oldText = typeof oldVNode === "string" || typeof oldVNode === "number";
const newText = typeof newVNode === "string" || typeof newVNode === "number";
if (oldText || newText || oldVNode.tag !== newVNode.tag) {
const dom = __ae_createDom(newVNode);
if (existing) parent.replaceChild(dom, existing);
else parent.appendChild(dom);
return newVNode;
}
const el = oldVNode._el || existing;
newVNode._el = el;
__ae_applyProps(el, oldVNode.props, newVNode.props);
__ae_patchChildren(el, oldVNode.children, newVNode.children);
return newVNode;
}
function __ae_hlCode(code, lang) {
const src = String(code ?? "");
const l = String(lang || "ae").toLowerCase();
if (!["ae", "aether", "toco", "oki", "orkalio"].includes(l)) return [src];
const re = new RegExp(
"(\\/\\/[^\\n]*)|(r#\"(?:[^\"]|\"(?!#))*\"#|r\"[^\"]*\"|\"(?:\\\\.|[^\"\\\\])*\")|(@[a-z_]+)|\\b(model|api|crud|page|service|view|enum|route|test|import|as|from|extern|fn|let|mut|state|derived|render|on_mount|on_live|uses|requires|ensures|where|if|else|match|for|in|while|break|continue|return|assert|bind|true|false|ok|err|some|None|Ok|Err|Some)\\b|\\b(String|Int|Float|Bool|Void|List|Map|Option|Result|Action|Page|Column|Row|Grid|Split|Card|Motion|Scene|Shape|Solid|Landscape|Canvas|Circle|Rect|Line|Particles|Shader|Divider|Slot|Heading|Subheading|Text|Badge|Stat|ProgressBar|Banner|EmptyState|Image|Price|SpecRow|Link|Spinner|Avatar|Table|CodeBlock|Splash|Modal|Input|Textarea|Select|Button|Checkbox|Tabs)\\b|\\b(\\d+(?:\\.\\d+)?)\\b",
"g"
);
const out = [];
let last = 0;
let m;
while ((m = re.exec(src)) !== null) {
if (m.index > last) out.push(src.slice(last, m.index));
const cls = m[1] ? "ae-tok-cm" : m[2] ? "ae-tok-str" : m[3] ? "ae-tok-dec" : m[4] ? "ae-tok-kw" : m[5] ? "ae-tok-ty" : "ae-tok-num";
out.push(__ae_h("span", { className: cls }, [m[0]]));
last = re.lastIndex;
}
if (last < src.length) out.push(src.slice(last));
return out;
}
function __ae_patch(root, oldVNode, newVNode) {
return __ae_patchNode(root, oldVNode, newVNode, 0);
}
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
function priority_rank(priority) {
if (__ae_eq(priority, "Alta")) {
return 0;
} else if (__ae_eq(priority, "Media")) {
return 1;
} else {
return 2;
}
}
function priority_tone(priority) {
if (__ae_eq(priority, "Alta")) {
return "danger";
} else if (__ae_eq(priority, "Media")) {
return "warning";
} else {
return "neutral";
}
}
function status_group(todo) {
if (((!todo.done) && todo.pinned)) {
return 0;
} else if ((!todo.done)) {
return 1;
} else {
return 2;
}
}
function compare_ties(a, b) {
if ((!__ae_eq(a.created_at, b.created_at))) {
return (b.created_at - a.created_at);
}
if ((a.id < b.id)) {
return (-1);
}
if ((a.id > b.id)) {
return 1;
}
return 0;
}
function compare_todos(a, b, status, order) {
if ((!__ae_eq(status, "Archivadas"))) {
const ga = status_group(a);
const gb = status_group(b);
if ((!__ae_eq(ga, gb))) {
return (ga - gb);
}
}
if (__ae_eq(order, "Prioridad")) {
const pa = priority_rank(a.priority);
const pb = priority_rank(b.priority);
if ((!__ae_eq(pa, pb))) {
return (pa - pb);
}
}
return compare_ties(a, b);
}
function matches_filters(todo, status, category, query) {
if (__ae_eq(status, "Archivadas")) {
if ((!todo.archived)) {
return false;
}
} else if (__ae_eq(status, "Pendientes")) {
if ((todo.archived || todo.done)) {
return false;
}
} else if (__ae_eq(status, "Completadas")) {
if ((todo.archived || (!todo.done))) {
return false;
}
} else if (todo.archived) {
return false;
}
if (((!__ae_eq(category, "Todas las categorías")) && (!__ae_eq(todo.category, category)))) {
return false;
}
const q = query.trim().toLowerCase();
if (((len(q) > 0) && (!__ae_includes(todo.title.toLowerCase(), q)))) {
return false;
}
return true;
}
function visible_todos(items, status, category, query, order) {
return [...(items.filter((t) => (matches_filters(t, status, category, query))))].sort((a, b) => (compare_todos(a, b, status, order)));
}
function summarize_todos(items) {
const active = items.filter((t) => ((!t.archived)));
const completed = len(active.filter((t) => (t.done)));
const total = len(active);
const pending = (total - completed);
return TodoSummary({ pending: pending, completed: completed, total: total });
}
function upsert_todo(items, updated) {
const exists = items.some((t) => (__ae_eq(t.id, updated.id)));
if (exists) {
return items.map((t) => ((() => { if (__ae_eq(t.id, updated.id)) {
return updated;
} else {
return t;
} })()));
}
let next = items.map((t) => (t));
next.push(updated);
return next;
}
const Todos = {
async list(...args) { return __ae_rpc("Todos", "list", args, true); },
async create(...args) { return __ae_rpc("Todos", "create", args, true); },
async edit(...args) { return __ae_rpc("Todos", "edit", args, true); },
async set_done(...args) { return __ae_rpc("Todos", "set_done", args, true); },
async set_pinned(...args) { return __ae_rpc("Todos", "set_pinned", args, true); },
async set_archived(...args) { return __ae_rpc("Todos", "set_archived", args, true); },
};
function mount_TodoApp(root, __routeParams = {}) {
if (root && root.getAttribute && root.getAttribute("data-ae-ssr")) { root.innerHTML = ""; root.removeAttribute("data-ae-ssr"); }
const state = {};
state.todos = [];
state.loaded = false;
state.busy = false;
state.saving = false;
state.load_error = "";
state.new_title = "";
state.new_priority = "Media";
state.new_category = "Sin categoría";
state.pending_create_id = "";
state.pending_create_title = "";
state.pending_create_priority = "Media";
state.pending_create_category = "Sin categoría";
state.create_error = "";
state.create_can_retry = false;
state.editing_id = "";
state.edit_title = "";
state.edit_priority = "Media";
state.edit_category = "Sin categoría";
state.edit_error = "";
state.row_error = "";
state.row_error_id = "";
state.undo_id = "";
state.status_filter = "Todas";
state.category_filter = "Todas las categorías";
state.search_query = "";
state.sort_order = "Más recientes";
const derived_is_editing = () => ((!__ae_eq(state.editing_id, "")));
const derived_summary = () => (summarize_todos(state.todos));
const derived_visible_items = () => (visible_todos(state.todos, state.status_filter, state.category_filter, state.search_query, state.sort_order));
const derived_has_search_or_category = () => (((len(state.search_query.trim()) > 0) || (!__ae_eq(state.category_filter, "Todas las categorías"))));
const __ae_snapshotState = () => Object.fromEntries(Object.entries(state).map(([k, v]) => [k, Array.isArray(v) ? v.slice() : v]));
const __ae_restoreState = (snap) => { Object.assign(state, snap); __ae_schedule(); };
let __disposed = false;
let __scheduled = false;
let __prevVNode = null;
const __compStates = new Map();
const __compMounted = new Set();
const __compCleanups = new Map();
const __liveCleanups = [];
let __pendingCompMounts = [];
const __compCtx = {
states: __compStates,
mounted: __compMounted,
active: new Set(),
schedule: __ae_schedule,
queueMount(fn) { __pendingCompMounts.push(fn); },
addCleanup(ck, fn) { if (!__compCleanups.has(ck)) __compCleanups.set(ck, []); __compCleanups.get(ck).push(fn); },
};
function __flushCompMounts() {
const q = __pendingCompMounts;
__pendingCompMounts = [];
for (const mf of q) { if (!__disposed) mf(); }
}
function __ae_schedule() {
if (__disposed || __scheduled) return;
__scheduled = true;
queueMicrotask(() => {
__scheduled = false;
if (__disposed) return;
const next = renderView();
__prevVNode = __ae_patch(root, __prevVNode, next);
__ae_flushFocus();
__flushCompMounts();
});
}
async function refresh_list() {
if (state.busy) {
return;
}
state.busy = true; __ae_schedule();
state.load_error = ""; __ae_schedule();
{
const __m_9564 = (await Todos.list());
if (__m_9564 && __m_9564._tag === "Ok") {
const items = __m_9564.value;
state.todos = items; __ae_schedule();
state.loaded = true; __ae_schedule();
}
else if (__m_9564 && __m_9564._tag === "Err") {
const msg = __m_9564.error;
state.load_error = msg; __ae_schedule();
state.loaded = true; __ae_schedule();
}
else { throw new Error("Non-exhaustive match"); }
}
state.busy = false; __ae_schedule();
}
async function submit_create() {
if ((state.busy || derived_is_editing())) {
return;
}
state.busy = true; __ae_schedule();
state.saving = true; __ae_schedule();
state.create_error = ""; __ae_schedule();
state.create_can_retry = false; __ae_schedule();
state.row_error = ""; __ae_schedule();
state.row_error_id = ""; __ae_schedule();
const same_as_pending = ((((!__ae_eq(state.pending_create_id, "")) && __ae_eq(state.new_title, state.pending_create_title)) && __ae_eq(state.new_priority, state.pending_create_priority)) && __ae_eq(state.new_category, state.pending_create_category));
let __d_10169;
if (same_as_pending) {
__d_10169 = state.pending_create_id;
} else {
__d_10169 = uid();
}
const req_id = __d_10169;
const req_title = state.new_title;
const req_priority = state.new_priority;
const req_category = state.new_category;
{
const __m_10345 = (await Todos.create(req_id, req_title, req_priority, req_category));
if (__m_10345 && __m_10345._tag === "Ok") {
const created = __m_10345.value;
state.todos = upsert_todo(state.todos, created); __ae_schedule();
if (((__ae_eq(state.new_title, req_title) && __ae_eq(state.new_priority, req_priority)) && __ae_eq(state.new_category, req_category))) {
state.new_title = ""; __ae_schedule();
state.new_priority = "Media"; __ae_schedule();
state.new_category = "Sin categoría"; __ae_schedule();
}
state.pending_create_id = ""; __ae_schedule();
state.pending_create_title = ""; __ae_schedule();
state.pending_create_priority = "Media"; __ae_schedule();
state.pending_create_category = "Sin categoría"; __ae_schedule();
state.create_error = ""; __ae_schedule();
state.create_can_retry = false; __ae_schedule();
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
return ui.focus("new-title");
}
else if (__m_10345 && __m_10345._tag === "Err") {
const msg = __m_10345.error;
state.create_error = msg; __ae_schedule();
if (__ae_eq(msg, "No se pudo conectar. Inténtalo de nuevo.")) {
state.pending_create_id = req_id; __ae_schedule();
state.pending_create_title = req_title; __ae_schedule();
state.pending_create_priority = req_priority; __ae_schedule();
state.pending_create_category = req_category; __ae_schedule();
state.create_can_retry = true; __ae_schedule();
} else {
state.pending_create_id = ""; __ae_schedule();
state.pending_create_title = ""; __ae_schedule();
state.create_can_retry = false; __ae_schedule();
}
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
}
else { throw new Error("Non-exhaustive match"); }
}
}
async function retry_create() {
if (((state.busy || derived_is_editing()) || __ae_eq(state.pending_create_id, ""))) {
return;
}
state.busy = true; __ae_schedule();
state.saving = true; __ae_schedule();
state.create_error = ""; __ae_schedule();
state.create_can_retry = false; __ae_schedule();
state.row_error = ""; __ae_schedule();
state.row_error_id = ""; __ae_schedule();
const req_id = state.pending_create_id;
const req_title = state.pending_create_title;
const req_priority = state.pending_create_priority;
const req_category = state.pending_create_category;
{
const __m_11919 = (await Todos.create(req_id, req_title, req_priority, req_category));
if (__m_11919 && __m_11919._tag === "Ok") {
const created = __m_11919.value;
state.todos = upsert_todo(state.todos, created); __ae_schedule();
if (((__ae_eq(state.new_title, req_title) && __ae_eq(state.new_priority, req_priority)) && __ae_eq(state.new_category, req_category))) {
state.new_title = ""; __ae_schedule();
state.new_priority = "Media"; __ae_schedule();
state.new_category = "Sin categoría"; __ae_schedule();
}
state.pending_create_id = ""; __ae_schedule();
state.pending_create_title = ""; __ae_schedule();
state.pending_create_priority = "Media"; __ae_schedule();
state.pending_create_category = "Sin categoría"; __ae_schedule();
state.create_error = ""; __ae_schedule();
state.create_can_retry = false; __ae_schedule();
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
return ui.focus("new-title");
}
else if (__m_11919 && __m_11919._tag === "Err") {
const msg = __m_11919.error;
state.create_error = msg; __ae_schedule();
if (__ae_eq(msg, "No se pudo conectar. Inténtalo de nuevo.")) {
state.create_can_retry = true; __ae_schedule();
} else {
state.pending_create_id = ""; __ae_schedule();
state.pending_create_title = ""; __ae_schedule();
state.create_can_retry = false; __ae_schedule();
}
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
}
else { throw new Error("Non-exhaustive match"); }
}
}
async function start_edit(todo) {
if (((state.busy || derived_is_editing()) || todo.archived)) {
return;
}
state.editing_id = todo.id; __ae_schedule();
state.edit_title = todo.title; __ae_schedule();
state.edit_priority = todo.priority; __ae_schedule();
state.edit_category = todo.category; __ae_schedule();
state.edit_error = ""; __ae_schedule();
state.row_error = ""; __ae_schedule();
state.row_error_id = ""; __ae_schedule();
return ui.focus("edit-title");
}
async function cancel_edit() {
if ((state.busy || (!derived_is_editing()))) {
return;
}
const closed_id = state.editing_id;
state.editing_id = ""; __ae_schedule();
state.edit_title = ""; __ae_schedule();
state.edit_error = ""; __ae_schedule();
return ui.focus(`edit-${closed_id}`);
}
async function save_edit() {
if ((state.busy || (!derived_is_editing()))) {
return;
}
state.busy = true; __ae_schedule();
state.saving = true; __ae_schedule();
state.edit_error = ""; __ae_schedule();
const target_id = state.editing_id;
{
const __m_13600 = (await Todos.edit(target_id, state.edit_title, state.edit_priority, state.edit_category));
if (__m_13600 && __m_13600._tag === "Ok") {
const updated = __m_13600.value;
state.todos = upsert_todo(state.todos, updated); __ae_schedule();
state.editing_id = ""; __ae_schedule();
state.edit_title = ""; __ae_schedule();
state.edit_error = ""; __ae_schedule();
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
const still_visible = derived_visible_items().some((t) => (__ae_eq(t.id, target_id)));
if (still_visible) {
return ui.focus(`edit-${target_id}`);
} else {
return ui.focus(`filter-${state.status_filter}`);
}
}
else if (__m_13600 && __m_13600._tag === "Err") {
const msg = __m_13600.error;
state.edit_error = msg; __ae_schedule();
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
}
else { throw new Error("Non-exhaustive match"); }
}
}
async function change_done(id, next_done) {
if ((state.busy || derived_is_editing())) {
return;
}
state.busy = true; __ae_schedule();
state.saving = true; __ae_schedule();
state.row_error = ""; __ae_schedule();
state.row_error_id = ""; __ae_schedule();
{
const __m_14372 = (await Todos.set_done(id, next_done));
if (__m_14372 && __m_14372._tag === "Ok") {
const updated = __m_14372.value;
state.todos = upsert_todo(state.todos, updated); __ae_schedule();
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
const still_visible = derived_visible_items().some((t) => (__ae_eq(t.id, id)));
if (still_visible) {
return ui.focus(`check-${id}`);
} else {
return ui.focus(`filter-${state.status_filter}`);
}
}
else if (__m_14372 && __m_14372._tag === "Err") {
const msg = __m_14372.error;
state.row_error = msg; __ae_schedule();
state.row_error_id = id; __ae_schedule();
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
}
else { throw new Error("Non-exhaustive match"); }
}
}
async function toggle_pin(todo) {
if ((state.busy || derived_is_editing())) {
return;
}
state.busy = true; __ae_schedule();
state.saving = true; __ae_schedule();
state.row_error = ""; __ae_schedule();
state.row_error_id = ""; __ae_schedule();
{
const __m_15028 = (await Todos.set_pinned(todo.id, (!todo.pinned)));
if (__m_15028 && __m_15028._tag === "Ok") {
const updated = __m_15028.value;
state.todos = upsert_todo(state.todos, updated); __ae_schedule();
}
else if (__m_15028 && __m_15028._tag === "Err") {
const msg = __m_15028.error;
state.row_error = msg; __ae_schedule();
state.row_error_id = todo.id; __ae_schedule();
}
else { throw new Error("Non-exhaustive match"); }
}
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
}
async function archive_todo(id) {
if ((state.busy || derived_is_editing())) {
return;
}
state.busy = true; __ae_schedule();
state.saving = true; __ae_schedule();
state.row_error = ""; __ae_schedule();
state.row_error_id = ""; __ae_schedule();
{
const __m_15455 = (await Todos.set_archived(id, true));
if (__m_15455 && __m_15455._tag === "Ok") {
const updated = __m_15455.value;
state.todos = upsert_todo(state.todos, updated); __ae_schedule();
state.undo_id = id; __ae_schedule();
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
return ui.focus("undo-archive");
}
else if (__m_15455 && __m_15455._tag === "Err") {
const msg = __m_15455.error;
state.row_error = msg; __ae_schedule();
state.row_error_id = id; __ae_schedule();
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
}
else { throw new Error("Non-exhaustive match"); }
}
}
async function undo_archive() {
if ((state.busy || __ae_eq(state.undo_id, ""))) {
return;
}
state.busy = true; __ae_schedule();
state.saving = true; __ae_schedule();
state.row_error = ""; __ae_schedule();
state.row_error_id = ""; __ae_schedule();
const restore_target = state.undo_id;
{
const __m_15994 = (await Todos.set_archived(restore_target, false));
if (__m_15994 && __m_15994._tag === "Ok") {
const updated = __m_15994.value;
state.todos = upsert_todo(state.todos, updated); __ae_schedule();
state.undo_id = ""; __ae_schedule();
}
else if (__m_15994 && __m_15994._tag === "Err") {
const msg = __m_15994.error;
state.row_error = msg; __ae_schedule();
state.row_error_id = ""; __ae_schedule();
}
else { throw new Error("Non-exhaustive match"); }
}
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
}
async function dismiss_undo() {
state.undo_id = ""; __ae_schedule();
}
async function restore_todo(id) {
if ((state.busy || derived_is_editing())) {
return;
}
state.busy = true; __ae_schedule();
state.saving = true; __ae_schedule();
state.row_error = ""; __ae_schedule();
state.row_error_id = ""; __ae_schedule();
{
const __m_16479 = (await Todos.set_archived(id, false));
if (__m_16479 && __m_16479._tag === "Ok") {
const updated = __m_16479.value;
state.todos = upsert_todo(state.todos, updated); __ae_schedule();
if (__ae_eq(state.undo_id, id)) {
state.undo_id = ""; __ae_schedule();
}
}
else if (__m_16479 && __m_16479._tag === "Err") {
const msg = __m_16479.error;
state.row_error = msg; __ae_schedule();
state.row_error_id = id; __ae_schedule();
}
else { throw new Error("Non-exhaustive match"); }
}
state.busy = false; __ae_schedule();
state.saving = false; __ae_schedule();
}
async function set_status_filter(next) {
if ((state.busy || derived_is_editing())) {
return;
}
state.status_filter = next; __ae_schedule();
}
async function clear_search_and_category() {
if ((state.busy || derived_is_editing())) {
return;
}
state.search_query = ""; __ae_schedule();
state.category_filter = "Todas las categorías"; __ae_schedule();
}
function renderView() {
__aeModalClose = null;
__compCtx.active = new Set();
const __children = [];
const __pageTheme_0 = __ae_useTheme("focus");
const __c_0 = [];
const __c_1 = [];
const __c_2 = [];
const __c_3 = [];
__c_3.push(__ae_h("p", { className: "ae-subheading" }, [String("Aether Todo")], null));
__c_3.push(__ae_h("h1", { className: "ae-heading" }, [String("Mis tareas")], null));
__c_2.push(__ae_h("div", { className: `ae-col`, style: `gap:${2}px;padding:${0}px` }, __c_3, null));
const __c_6 = [];
if (state.saving) {
__c_6.push(__ae_h("span", { className: `ae-text${(false) ? " ae-strike" : ""}${(true) ? " ae-muted" : ""}` }, [String("Guardando…")], null));
}
__c_6.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"secondary"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "refresh-btn", "aria-label": null, onClick: refresh_list, onKeyDown: null }, [String("Actualizar")], null));
__c_2.push(__ae_h("div", { className: `ae-row ae-row-compact-${"keep"}`, style: `gap:${8}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("end")}` }, __c_6, null));
__c_1.push(__ae_h("div", { className: `ae-row ae-row-compact-${"keep"}`, style: `gap:${12}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("between")}` }, __c_2, null));
const __c_9 = [];
{ const __pv = Number(derived_summary().completed) || 0; const __pm = Number(derived_summary().total) || 0; const __pct = __pm <= 0 ? 0 : Math.min(100, Math.max(0, Math.round((__pv / __pm) * 100))); __c_9.push(__ae_h("div", { className: "ae-progress-wrap" }, [__ae_h("div", { className: "ae-progress-head" }, [__ae_h("span", { className: "ae-progress-label" }, [String(`${derived_summary().pending} pendientes · ${derived_summary().completed} completadas`)]), __ae_h("span", { className: "ae-progress-pct" }, [`${__pct} %`])]), __ae_h("div", { className: "ae-progress-track", role: "progressbar", "aria-label": String(`${derived_summary().pending} pendientes · ${derived_summary().completed} completadas`), "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(__pct) }, [__ae_h("div", { className: "ae-progress-fill", style: `width:${__pct}%` }, [])])], null)); }
__c_1.push(__ae_h("div", { className: `ae-card ae-card-${"elevated"}`, style: `padding:${16}px` }, __c_9, null));
const __c_11 = [];
const __c_12 = [];
__c_12.push(__ae_h("span", { className: `ae-text${(false) ? " ae-strike" : ""}${(true) ? " ae-muted" : ""}` }, [String("Nueva tarea")], null));
const __c_14 = [];
__c_14.push(__ae_h("input", { type: ("text" || "text"), className: (true) ? "ae-input ae-input-grow" : "ae-input", value: state.new_title, placeholder: "Escribe una nueva tarea...", "aria-label": "Título de nueva tarea", disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "new-title", onInput: (e) => { state.new_title = e.target.value; __ae_schedule(); }, onKeyDown: (e) => { if (e.key === "Enter") { e.preventDefault(); (submit_create)(); } } }, [], "__ae_form_15"));
__c_14.push(__ae_h("select", { className: "ae-select", value: state.new_priority, "aria-label": "Prioridad", disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "new-priority", onChange: (e) => { state.new_priority = e.target.value; __ae_schedule(); }, onKeyDown: null }, (["Alta", "Media", "Baja"]).map((opt) => __ae_h("option", { value: String(opt), selected: String(opt) === String(state.new_priority) }, [String(opt)])), "__ae_form_16"));
__c_14.push(__ae_h("select", { className: "ae-select", value: state.new_category, "aria-label": "Categoría", disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "new-category", onChange: (e) => { state.new_category = e.target.value; __ae_schedule(); }, onKeyDown: null }, (["Sin categoría", "Trabajo", "Personal", "Estudio"]).map((opt) => __ae_h("option", { value: String(opt), selected: String(opt) === String(state.new_category) }, [String(opt)])), "__ae_form_17"));
__c_14.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"primary"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "add-btn", "aria-label": null, onClick: submit_create, onKeyDown: null }, [String("Agregar")], null));
__c_12.push(__ae_h("div", { className: `ae-row ae-row-compact-${"stack"}`, style: `gap:${8}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("between")}` }, __c_14, null));
if ((!__ae_eq(state.create_error, ""))) {
const __c_19 = [];
if (state.create_can_retry) {
__c_19.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"secondary"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean(state.busy), "data-ae-id": null, "aria-label": null, onClick: retry_create, onKeyDown: null }, [String("Reintentar")], null));
}
__c_12.push(__ae_h("div", { className: `ae-banner ae-banner-${"error"}` }, [__ae_h("span", { className: "ae-banner-msg", role: "status", "aria-live": "polite" }, [String(state.create_error)]), ...(Array.isArray(__c_19) && __c_19.length ? [__ae_h("div", { className: "ae-banner-actions" }, __c_19)] : [])], null));
}
__c_11.push(__ae_h("div", { className: `ae-col`, style: `gap:${10}px;padding:${0}px` }, __c_12, null));
__c_1.push(__ae_h("div", { className: `ae-card ae-card-${"elevated"}`, style: `padding:${16}px` }, __c_11, null));
const __c_21 = [];
const __c_22 = [];
const __c_23 = [];
__c_23.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"ghost"} ae-btn-size-${"md"}${(__ae_eq(state.status_filter, "Todas")) ? " ae-btn-active" : ""}`, "aria-pressed": String(Boolean(__ae_eq(state.status_filter, "Todas"))), disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "filter-Todas", "aria-label": null, onClick: async () => ((await set_status_filter("Todas"))), onKeyDown: null }, [String("Todas")], null));
__c_23.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"ghost"} ae-btn-size-${"md"}${(__ae_eq(state.status_filter, "Pendientes")) ? " ae-btn-active" : ""}`, "aria-pressed": String(Boolean(__ae_eq(state.status_filter, "Pendientes"))), disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "filter-Pendientes", "aria-label": null, onClick: async () => ((await set_status_filter("Pendientes"))), onKeyDown: null }, [String("Pendientes")], null));
__c_23.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"ghost"} ae-btn-size-${"md"}${(__ae_eq(state.status_filter, "Completadas")) ? " ae-btn-active" : ""}`, "aria-pressed": String(Boolean(__ae_eq(state.status_filter, "Completadas"))), disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "filter-Completadas", "aria-label": null, onClick: async () => ((await set_status_filter("Completadas"))), onKeyDown: null }, [String("Completadas")], null));
__c_23.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"ghost"} ae-btn-size-${"md"}${(__ae_eq(state.status_filter, "Archivadas")) ? " ae-btn-active" : ""}`, "aria-pressed": String(Boolean(__ae_eq(state.status_filter, "Archivadas"))), disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "filter-Archivadas", "aria-label": null, onClick: async () => ((await set_status_filter("Archivadas"))), onKeyDown: null }, [String("Archivadas")], null));
__c_22.push(__ae_h("div", { className: `ae-row ae-row-compact-${"wrap"}`, style: `gap:${6}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("start")}` }, __c_23, null));
const __c_28 = [];
__c_28.push(__ae_h("select", { className: "ae-select", value: state.category_filter, "aria-label": "Filtrar por categoría", disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "filter-category", onChange: (e) => { state.category_filter = e.target.value; __ae_schedule(); }, onKeyDown: null }, (["Todas las categorías", "Sin categoría", "Trabajo", "Personal", "Estudio"]).map((opt) => __ae_h("option", { value: String(opt), selected: String(opt) === String(state.category_filter) }, [String(opt)])), "__ae_form_29"));
__c_28.push(__ae_h("select", { className: "ae-select", value: state.sort_order, "aria-label": "Ordenar tareas", disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "sort-order", onChange: (e) => { state.sort_order = e.target.value; __ae_schedule(); }, onKeyDown: null }, (["Más recientes", "Prioridad"]).map((opt) => __ae_h("option", { value: String(opt), selected: String(opt) === String(state.sort_order) }, [String(opt)])), "__ae_form_30"));
__c_28.push(__ae_h("input", { type: ("text" || "text"), className: (true) ? "ae-input ae-input-grow" : "ae-input", value: state.search_query, placeholder: "Buscar...", "aria-label": "Buscar tareas", disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "search-input", onInput: (e) => { state.search_query = e.target.value; __ae_schedule(); }, onKeyDown: null }, [], "__ae_form_31"));
__c_22.push(__ae_h("div", { className: `ae-row ae-row-compact-${"wrap"}`, style: `gap:${8}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("start")}` }, __c_28, null));
__c_21.push(__ae_h("div", { className: `ae-row ae-row-compact-${"wrap"}`, style: `gap:${8}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("between")}` }, __c_22, null));
__c_1.push(__ae_h("div", { className: `ae-col`, style: `gap:${10}px;padding:${0}px` }, __c_21, null));
if ((!__ae_eq(state.load_error, ""))) {
const __c_32 = [];
__c_32.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"secondary"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean(state.busy), "data-ae-id": null, "aria-label": null, onClick: refresh_list, onKeyDown: null }, [String("Reintentar")], null));
__c_1.push(__ae_h("div", { className: `ae-banner ae-banner-${"error"}` }, [__ae_h("span", { className: "ae-banner-msg", role: "status", "aria-live": "polite" }, [String(state.load_error)]), ...(Array.isArray(__c_32) && __c_32.length ? [__ae_h("div", { className: "ae-banner-actions" }, __c_32)] : [])], null));
}
if (((!__ae_eq(state.row_error, "")) && (__ae_eq(state.row_error_id, "") || (!derived_visible_items().some((t) => (__ae_eq(t.id, state.row_error_id))))))) {
__c_1.push(__ae_h("div", { className: `ae-banner ae-banner-${"error"}` }, [__ae_h("span", { className: "ae-banner-msg", role: "status", "aria-live": "polite" }, [String(state.row_error)]), ...(Array.isArray([]) && [].length ? [__ae_h("div", { className: "ae-banner-actions" }, [])] : [])], null));
}
if ((!__ae_eq(state.undo_id, ""))) {
const __c_35 = [];
__c_35.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"secondary"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": "undo-archive", "aria-label": null, onClick: undo_archive, onKeyDown: null }, [String("Deshacer")], null));
__c_35.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"ghost"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": null, "aria-label": null, onClick: dismiss_undo, onKeyDown: null }, [String("Descartar")], null));
__c_1.push(__ae_h("div", { className: `ae-banner ae-banner-${"info"}` }, [__ae_h("span", { className: "ae-banner-msg", role: "status", "aria-live": "polite" }, [String("Tarea archivada")]), ...(Array.isArray(__c_35) && __c_35.length ? [__ae_h("div", { className: "ae-banner-actions" }, __c_35)] : [])], null));
}
if ((((!state.loaded) && __ae_eq(len(state.todos), 0)) && __ae_eq(state.load_error, ""))) {
__c_1.push(__ae_h("div", { className: "ae-empty" }, [__ae_h("div", { className: "ae-empty-title" }, [String("Cargando tareas…")]), __ae_h("div", { className: "ae-empty-sub" }, [String("Conectando con el servidor")]), ...(Array.isArray([]) && [].length ? [__ae_h("div", { className: "ae-empty-actions" }, [])] : [])], null));
} else {
if (__ae_eq(len(derived_visible_items()), 0)) {
if (derived_has_search_or_category()) {
const __c_39 = [];
__c_39.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"secondary"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": null, "aria-label": null, onClick: clear_search_and_category, onKeyDown: null }, [String("Limpiar búsqueda y categoría")], null));
__c_1.push(__ae_h("div", { className: "ae-empty" }, [__ae_h("div", { className: "ae-empty-title" }, [String("No hay coincidencias")]), __ae_h("div", { className: "ae-empty-sub" }, [String("Ninguna tarea coincide con tu búsqueda o categoría actual")]), ...(Array.isArray(__c_39) && __c_39.length ? [__ae_h("div", { className: "ae-empty-actions" }, __c_39)] : [])], null));
} else {
if (__ae_eq(state.status_filter, "Archivadas")) {
__c_1.push(__ae_h("div", { className: "ae-empty" }, [__ae_h("div", { className: "ae-empty-title" }, [String("No hay tareas archivadas")]), __ae_h("div", { className: "ae-empty-sub" }, [String("Las tareas que archives aparecerán aquí para restaurarlas")]), ...(Array.isArray([]) && [].length ? [__ae_h("div", { className: "ae-empty-actions" }, [])] : [])], null));
} else {
if (__ae_eq(state.status_filter, "Completadas")) {
__c_1.push(__ae_h("div", { className: "ae-empty" }, [__ae_h("div", { className: "ae-empty-title" }, [String("No hay tareas completadas")]), __ae_h("div", { className: "ae-empty-sub" }, [String("Marca una casilla para completar tu primera tarea")]), ...(Array.isArray([]) && [].length ? [__ae_h("div", { className: "ae-empty-actions" }, [])] : [])], null));
} else {
if ((__ae_eq(state.status_filter, "Pendientes") && (len(state.todos) > 0))) {
__c_1.push(__ae_h("div", { className: "ae-empty" }, [__ae_h("div", { className: "ae-empty-title" }, [String("No hay tareas pendientes")]), __ae_h("div", { className: "ae-empty-sub" }, [String("Todas tus tareas activas están completadas")]), ...(Array.isArray([]) && [].length ? [__ae_h("div", { className: "ae-empty-actions" }, [])] : [])], null));
} else {
__c_1.push(__ae_h("div", { className: "ae-empty" }, [__ae_h("div", { className: "ae-empty-title" }, [String("Sin tareas")]), __ae_h("div", { className: "ae-empty-sub" }, [String("Agrega una tarea para empezar")]), ...(Array.isArray([]) && [].length ? [__ae_h("div", { className: "ae-empty-actions" }, [])] : [])], null));
}
}
}
}
} else {
const __c_45 = [];
let __fi_46 = 0;
for (const todo of derived_visible_items()) {
const __fk_46 = (todo && typeof todo === "object" && todo.id != null) ? String(todo.id) : String(__fi_46++);
const __c_47 = [];
if (__ae_eq(state.editing_id, todo.id)) {
const __c_48 = [];
const __c_49 = [];
__c_49.push(__ae_h("input", { type: ("text" || "text"), className: (true) ? "ae-input ae-input-grow" : "ae-input", value: state.edit_title, placeholder: "Título de la tarea", "aria-label": "Editar título", disabled: Boolean(state.busy), "data-ae-id": "edit-title", onInput: (e) => { state.edit_title = e.target.value; __ae_schedule(); }, onKeyDown: (e) => { if (e.key === "Enter") { e.preventDefault(); (save_edit)(); } else if (e.key === "Escape") { e.preventDefault(); (cancel_edit)(); } } }, [], JSON.stringify(["__ae_form_50", __fk_46])));
__c_49.push(__ae_h("select", { className: "ae-select", value: state.edit_priority, "aria-label": "Editar prioridad", disabled: Boolean(state.busy), "data-ae-id": null, onChange: (e) => { state.edit_priority = e.target.value; __ae_schedule(); }, onKeyDown: (e) => { if (e.key === "Escape") { e.preventDefault(); (cancel_edit)(); } } }, (["Alta", "Media", "Baja"]).map((opt) => __ae_h("option", { value: String(opt), selected: String(opt) === String(state.edit_priority) }, [String(opt)])), JSON.stringify(["__ae_form_51", __fk_46])));
__c_49.push(__ae_h("select", { className: "ae-select", value: state.edit_category, "aria-label": "Editar categoría", disabled: Boolean(state.busy), "data-ae-id": null, onChange: (e) => { state.edit_category = e.target.value; __ae_schedule(); }, onKeyDown: (e) => { if (e.key === "Escape") { e.preventDefault(); (cancel_edit)(); } } }, (["Sin categoría", "Trabajo", "Personal", "Estudio"]).map((opt) => __ae_h("option", { value: String(opt), selected: String(opt) === String(state.edit_category) }, [String(opt)])), JSON.stringify(["__ae_form_52", __fk_46])));
__c_48.push(__ae_h("div", { className: `ae-row ae-row-compact-${"stack"}`, style: `gap:${8}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("between")}` }, __c_49, null));
if ((!__ae_eq(state.edit_error, ""))) {
__c_48.push(__ae_h("div", { className: `ae-banner ae-banner-${"error"}` }, [__ae_h("span", { className: "ae-banner-msg", role: "status", "aria-live": "polite" }, [String(state.edit_error)]), ...(Array.isArray([]) && [].length ? [__ae_h("div", { className: "ae-banner-actions" }, [])] : [])], null));
}
const __c_54 = [];
__c_54.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"primary"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean(state.busy), "data-ae-id": null, "aria-label": null, onClick: save_edit, onKeyDown: (e) => { if (e.key === "Escape") { e.preventDefault(); (cancel_edit)(); } } }, [String("Guardar")], null));
__c_54.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"secondary"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean(state.busy), "data-ae-id": null, "aria-label": null, onClick: cancel_edit, onKeyDown: (e) => { if (e.key === "Escape") { e.preventDefault(); (cancel_edit)(); } } }, [String("Cancelar")], null));
__c_48.push(__ae_h("div", { className: `ae-row ae-row-compact-${"wrap"}`, style: `gap:${8}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("end")}` }, __c_54, null));
__c_47.push(__ae_h("div", { className: `ae-col`, style: `gap:${10}px;padding:${0}px` }, __c_48, null));
} else {
const __c_57 = [];
const __c_58 = [];
const __c_59 = [];
if ((!todo.archived)) {
__c_59.push(__ae_h("input", { type: "checkbox", className: "ae-checkbox", checked: Boolean(todo.done), "aria-label": `Completar ${todo.title}`, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": `check-${todo.id}`, onChange: (e) => { const __next = Boolean(e.target.checked); e.target.checked = Boolean(todo.done); (async (checked) => ((await change_done(todo.id, checked))))(__next); } }, [], JSON.stringify(["__ae_form_60", __fk_46])));
}
const __c_61 = [];
__c_61.push(__ae_h("span", { className: `ae-text${(todo.done) ? " ae-strike" : ""}${(false) ? " ae-muted" : ""}` }, [String(todo.title)], null));
const __c_63 = [];
if (((todo.pinned && (!todo.done)) && (!todo.archived))) {
__c_63.push(__ae_h("span", { className: `ae-badge ae-badge-${"accent"}`, "data-ae-id": null }, [String("Fijada")], null));
}
__c_63.push(__ae_h("span", { className: `ae-badge ae-badge-${priority_tone(todo.priority)}`, "data-ae-id": null }, [String(todo.priority)], null));
__c_63.push(__ae_h("span", { className: `ae-badge ae-badge-${"neutral"}`, "data-ae-id": null }, [String(todo.category)], null));
__c_61.push(__ae_h("div", { className: `ae-row ae-row-compact-${"wrap"}`, style: `gap:${6}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("start")}` }, __c_63, null));
__c_59.push(__ae_h("div", { className: `ae-col`, style: `gap:${4}px;padding:${0}px` }, __c_61, null));
__c_58.push(__ae_h("div", { className: `ae-row ae-row-compact-${"keep"}`, style: `gap:${12}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("start")}` }, __c_59, null));
const __c_67 = [];
if (todo.archived) {
__c_67.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"ghost"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": `restore-${todo.id}`, "aria-label": null, onClick: async () => ((await restore_todo(todo.id))), onKeyDown: null }, [String("Restaurar")], null));
} else {
if ((!todo.done)) {
if (todo.pinned) {
__c_67.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"ghost"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": `pin-${todo.id}`, "aria-label": null, onClick: async () => ((await toggle_pin(todo))), onKeyDown: null }, [String("Desfijar")], null));
} else {
__c_67.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"ghost"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": `pin-${todo.id}`, "aria-label": null, onClick: async () => ((await toggle_pin(todo))), onKeyDown: null }, [String("Fijar")], null));
}
}
__c_67.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"ghost"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": `edit-${todo.id}`, "aria-label": null, onClick: async () => ((await start_edit(todo))), onKeyDown: null }, [String("Editar")], null));
__c_67.push(__ae_h("button", { type: "button", className: `ae-btn ae-btn-${"ghost"} ae-btn-size-${"md"}${(false) ? " ae-btn-active" : ""}`, "aria-pressed": null, disabled: Boolean((state.busy || derived_is_editing())), "data-ae-id": `archive-${todo.id}`, "aria-label": null, onClick: async () => ((await archive_todo(todo.id))), onKeyDown: null }, [String("Archivar")], null));
}
__c_58.push(__ae_h("div", { className: `ae-row ae-row-compact-${"wrap"}`, style: `gap:${4}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("end")}` }, __c_67, null));
__c_57.push(__ae_h("div", { className: `ae-row ae-row-compact-${"wrap"}`, style: `gap:${12}px;align-items:${"center"};justify-content:${(v => v === "between" ? "space-between" : v === "end" ? "flex-end" : v === "center" ? "center" : "flex-start")("between")}` }, __c_58, null));
if (((!__ae_eq(state.row_error, "")) && __ae_eq(state.row_error_id, todo.id))) {
__c_57.push(__ae_h("div", { className: `ae-banner ae-banner-${"error"}` }, [__ae_h("span", { className: "ae-banner-msg", role: "status", "aria-live": "polite" }, [String(state.row_error)]), ...(Array.isArray([]) && [].length ? [__ae_h("div", { className: "ae-banner-actions" }, [])] : [])], null));
}
__c_47.push(__ae_h("div", { className: `ae-col`, style: `gap:${8}px;padding:${0}px` }, __c_57, null));
}
__c_45.push(__ae_h("div", { className: `ae-card ae-card-${"item"}`, style: `padding:${14}px` }, __c_47, todo.id));
}
__c_1.push(__ae_h("div", { className: `ae-card ae-card-${"list"}`, style: `padding:${0}px` }, __c_45, null));
}
}
__c_0.push(__ae_h("div", { className: `ae-col`, style: `gap:${16}px;padding:${0}px` }, __c_1, null));
if (typeof document !== "undefined") document.title = String("Mis tareas — Aether Todo");
__children.push(__ae_h("main", { className: `ae-page ae-page-${__pageTheme_0}` }, __c_0, null));
for (const __ck of Array.from(__compStates.keys())) {
if (!__compCtx.active.has(__ck)) {
__compStates.delete(__ck);
__compMounted.delete(__ck);
const __cl = __compCleanups.get(__ck);
if (__cl) { for (const __fn of __cl) { try { __fn(); } catch (_) {} } __compCleanups.delete(__ck); }
}
}
return __children.length === 1 ? __children[0] : __ae_h("div", { className: "ae-root" }, __children);
}
__prevVNode = __ae_patch(root, null, renderView());
__ae_flushFocus();
__flushCompMounts();
(async () => {
(await refresh_list());
})();
return () => {
__disposed = true;
for (const __fn of __liveCleanups) { try { __fn(); } catch (_) {} }
__liveCleanups.length = 0;
for (const __cl of __compCleanups.values()) { for (const __fn of __cl) { try { __fn(); } catch (_) {} } }
__compCleanups.clear();
__compStates.clear();
__compMounted.clear();
};
}
mount_TodoApp(document.getElementById("app"));
