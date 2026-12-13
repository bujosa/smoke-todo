function ok(value) { return { _tag: "Ok", value }; }
function err(error) { return { _tag: "Err", error }; }
function some(value) { return { _tag: "Some", value }; }
const None = { _tag: "None" };
function none() { return None; }
function Ok(value) { return ok(value); }
function Err(error) { return err(error); }
function Some(value) { return some(value); }
function __ae_to_string(v) {
return v != null && typeof v === "object" && typeof v._tag === "string" ? v._tag : String(v);
}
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
let __aeNetMocks = null; // null = real network; array = test mode (unmocked calls return Err)
function __ae_net_glob(pattern, target) {
const parts = String(pattern).split("*").map((s) => s.replace(/[.+?^${}()|[\]\\\/-]/g, "\\$&"));
return new RegExp("^" + parts.join(".*") + "$").test(target);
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
const __ae_themes = new Map([]);
const __AE_NET_ERR = "No se pudo conectar. Inténtalo de nuevo.";
let __aeAuthToken = (() => {
try {
if (typeof localStorage !== "undefined") return localStorage.getItem("__ae_token") || "";
} catch (_) {}
return "";
})();
let __ae_onRouteChange = null;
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
