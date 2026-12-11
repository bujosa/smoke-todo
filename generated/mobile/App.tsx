import React, { useState, useRef, useEffect } from "react";
import { SafeAreaView, ScrollView, View, Text, TextInput, Pressable, Switch, Modal, Image, ActivityIndicator, Linking, Vibration, StyleSheet, useWindowDimensions, AccessibilityInfo, findNodeHandle } from "react-native";
const AETHER_API_URL = (typeof process !== "undefined" && process.env && process.env.EXPO_PUBLIC_AETHER_API_URL) || "http://localhost:3123";
const __AE_NET_ERR = "No se pudo conectar. Inténtalo de nuevo.";
let __aeAuthToken = "";
const __aeMemStorage = new Map<string, string>();
function __ae_optMod(name: string): any {
try {
const reg = (globalThis as any).__aetherNative;
if (reg && reg[name]) return reg[name];
const req = (globalThis as any).require;
if (typeof req === "function") {
const m = req(name);
return m && m.default ? m.default : m;
}
} catch (_) {}
return null;
}
function __ae_asyncStorage(): any {
return __ae_optMod("@react-native-async-storage/async-storage");
}
async function __ae_hydrateStorage(): Promise<boolean> {
const as = __ae_asyncStorage();
if (!as || typeof as.getAllKeys !== "function") return false;
try {
const keys: string[] = await as.getAllKeys();
const aeKeys = (keys || []).filter((k) => k === "__ae_auth_token" || k.startsWith("__ae_s:"));
if (!aeKeys.length) return false;
const pairs: [string, string | null][] = typeof as.multiGet === "function"
? await as.multiGet(aeKeys)
: await Promise.all(aeKeys.map(async (k) => [k, await as.getItem(k)] as [string, string | null]));
let changed = false;
for (const [k, v] of pairs) {
if (v == null) continue;
if (k === "__ae_auth_token") {
if (__aeAuthToken !== v) { __aeAuthToken = v; changed = true; }
} else if (k.startsWith("__ae_s:")) {
const sk = k.slice(7);
if (__aeMemStorage.get(sk) !== v) { __aeMemStorage.set(sk, v); changed = true; }
}
}
return changed;
} catch (_) {
return false;
}
}
const storage = {
get(k: string) { return __aeMemStorage.get(String(k)) || ""; },
set(k: string, v: string) {
const sk = String(k);
const sv = String(v ?? "");
__aeMemStorage.set(sk, sv);
const as = __ae_asyncStorage();
if (as && typeof as.setItem === "function") as.setItem(`__ae_s:${sk}`, sv).catch(() => {});
},
remove(k: string) {
const sk = String(k);
__aeMemStorage.delete(sk);
const as = __ae_asyncStorage();
if (as && typeof as.removeItem === "function") as.removeItem(`__ae_s:${sk}`).catch(() => {});
},
};
function __ae_persistToken(tok: string) {
__aeAuthToken = String(tok || "");
const as = __ae_asyncStorage();
if (!as) return;
if (__aeAuthToken && typeof as.setItem === "function") {
as.setItem("__ae_auth_token", __aeAuthToken).catch(() => {});
} else if (!__aeAuthToken && typeof as.removeItem === "function") {
as.removeItem("__ae_auth_token").catch(() => {});
}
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
function __ae_unwrap(v) {
if (v && (v._tag === "Ok" || v._tag === "Some")) return v.value;
throw new Error("Aether unwrap failed: " + JSON.stringify(v));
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
function print(...args) { console.log(...args); }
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
const time = {
wait(ms) { return new Promise((resolve) => setTimeout(resolve, Math.max(0, Number(ms) || 0))); },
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
const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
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
if (timer) clearTimeout(timer);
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
if (typeof globalThis !== "undefined" && globalThis.__aeEdgeEnv && globalThis.__aeEdgeEnv[k]) {
return String(globalThis.__aeEdgeEnv[k]);
}
if (typeof process !== "undefined" && process.env && process.env[k]) {
return String(process.env[k]);
}
return "";
}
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
const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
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
if (timer) clearTimeout(timer);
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
const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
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
if (timer) clearTimeout(timer);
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
const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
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
if (timer) clearTimeout(timer);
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
const __aeMailbox = [];
let __aeEmailTestMode = false;
function __ae_email_reset() { __aeMailbox.length = 0; __aeEmailTestMode = true; }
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
const device = {
haptics: {
impact(style: string = "medium") {
try {
const Haptics = __ae_optMod("expo-haptics");
if (Haptics && typeof Haptics.impactAsync === "function") {
const S = Haptics.ImpactFeedbackStyle || {};
const chosen = style === "heavy" ? (S.Heavy ?? "heavy") : style === "light" ? (S.Light ?? "light") : (S.Medium ?? "medium");
Haptics.impactAsync(chosen).catch(() => {});
return;
}
Vibration.vibrate(style === "heavy" ? 35 : style === "light" ? 10 : 20);
} catch (_) {}
},
},
camera: {
async capture() {
const IP = __ae_optMod("expo-image-picker");
if (!IP || typeof IP.launchCameraAsync !== "function") {
return err("Install expo-image-picker to use device.camera.capture()");
}
try {
if (typeof IP.requestCameraPermissionsAsync === "function") {
const perm = await IP.requestCameraPermissionsAsync();
if (perm && perm.status !== "granted") return err("Camera permission denied");
}
const res = await IP.launchCameraAsync({ quality: 0.8 });
if (!res || res.canceled) return err("Camera capture canceled");
const uri = res.assets && res.assets[0] ? res.assets[0].uri : res.uri;
return uri ? ok(String(uri)) : err("No image captured");
} catch (e: any) {
return err(String((e && e.message) || e));
}
},
},
gps: {
async current() {
const Loc = __ae_optMod("expo-location");
if (Loc && typeof Loc.getCurrentPositionAsync === "function") {
try {
if (typeof Loc.requestForegroundPermissionsAsync === "function") {
const perm = await Loc.requestForegroundPermissionsAsync();
if (perm && perm.status !== "granted") return err("Location permission denied");
}
const pos = await Loc.getCurrentPositionAsync({});
return ok(`${pos.coords.latitude},${pos.coords.longitude}`);
} catch (e: any) {
return err(String((e && e.message) || e));
}
}
const nav: any = typeof navigator !== "undefined" ? navigator : null;
if (nav && nav.geolocation) {
return new Promise((resolve) => {
nav.geolocation.getCurrentPosition(
(pos: any) => resolve(ok(`${pos.coords.latitude},${pos.coords.longitude}`)),
(e: any) => resolve(err(String((e && e.message) || "Location denied"))),
{ timeout: 8000 }
);
});
}
return err("Install expo-location to use device.gps.current()");
},
},
biometrics: {
async authenticate(reason: string = "Confirm identity") {
const LA = __ae_optMod("expo-local-authentication");
if (!LA || typeof LA.authenticateAsync !== "function") {
return err("Install expo-local-authentication to use device.biometrics.authenticate()");
}
try {
const res = await LA.authenticateAsync({ promptMessage: String(reason || "Confirm identity") });
return res && res.success ? ok(true) : err(String((res && res.error) || "Authentication failed"));
} catch (e: any) {
return err(String((e && e.message) || e));
}
},
},
push: {
async request_permission() {
const Notif = __ae_optMod("expo-notifications");
if (!Notif || typeof Notif.requestPermissionsAsync !== "function") {
return err("Install expo-notifications to use device.push.request_permission()");
}
try {
const perm = await Notif.requestPermissionsAsync();
if (!perm || perm.status !== "granted") return err("Push notification permission denied");
if (typeof Notif.getExpoPushTokenAsync === "function") {
try {
const tok = await Notif.getExpoPushTokenAsync();
if (tok && tok.data) return ok(String(tok.data));
} catch (_) {}
}
return ok("granted");
} catch (e: any) {
return err(String((e && e.message) || e));
}
},
},
};
const realtime = {
async publish(channel: string, payload: string): Promise<boolean> {
try {
const headers: Record<string, string> = { "Content-Type": "application/json" };
if (__aeAuthToken) headers["Authorization"] = `Bearer ${__aeAuthToken}`;
const res = await fetch(`${AETHER_API_URL}/_aether/ws/publish`, {
method: "POST",
headers,
body: JSON.stringify({ channel: String(channel), payload: String(payload) }),
});
return res.ok;
} catch (_) {
return false;
}
},
async presence(channel: string): Promise<number> {
try {
const res = await fetch(`${AETHER_API_URL}/_aether/ws/stats?channel=${encodeURIComponent(String(channel))}`);
if (!res.ok) return 0;
const data: any = await res.json();
return Number((data && data.channels && data.channels[String(channel)]) || 0);
} catch (_) {
return 0;
}
},
};
function __ae_tokenStyle(opts: { width?: any; radius?: any; tone?: any; hide_on?: any; grow?: any }, theme: any, isCompact: boolean): any {
const s: any = {};
if (opts.hide_on === "mobile" && isCompact) return { display: "none" };
if (opts.hide_on === "desktop" && !isCompact) return { display: "none" };
if (opts.grow) s.flex = 1;
if (opts.width === "full") s.width = "100%";
else if (opts.width === "sm") { s.width = "100%"; s.maxWidth = 360; s.alignSelf = "center"; }
else if (opts.width === "md") { s.width = "100%"; s.maxWidth = 560; s.alignSelf = "center"; }
else if (opts.width === "lg") { s.width = "100%"; s.maxWidth = 840; s.alignSelf = "center"; }
if (opts.radius === "none") s.borderRadius = 0;
else if (opts.radius === "sm") s.borderRadius = 8;
else if (opts.radius === "md") s.borderRadius = 14;
else if (opts.radius === "lg") s.borderRadius = 20;
else if (opts.radius === "full") s.borderRadius = 999;
if (opts.tone === "muted") s.backgroundColor = theme.surface2;
else if (opts.tone === "accent") { s.backgroundColor = theme.badges.accent.bg; s.borderColor = theme.accent; }
else if (opts.tone === "success") { s.backgroundColor = theme.badges.success.bg; s.borderColor = theme.badges.success.fg; }
else if (opts.tone === "warning") { s.backgroundColor = theme.badges.warning.bg; s.borderColor = theme.badges.warning.fg; }
else if (opts.tone === "danger") { s.backgroundColor = theme.badges.danger.bg; s.borderColor = theme.danger; }
return s;
}
function __ae_matchRoute(routes: any[], pathname: string) {
const clean = (p: string) => String(p || "/").replace(/\/+$/, "") || "/";
const actual = clean(pathname);
const actualSegs = actual === "/" ? [] : actual.slice(1).split("/");
for (const r of routes) {
const pat = clean(r.path);
const patSegs = pat === "/" ? [] : pat.slice(1).split("/");
if (patSegs.length !== actualSegs.length) continue;
const params: Record<string, string> = {};
let ok = true;
for (let i = 0; i < patSegs.length; i++) {
if (patSegs[i].startsWith(":")) {
try { params[patSegs[i].slice(1)] = decodeURIComponent(actualSegs[i]); }
catch (_) { params[patSegs[i].slice(1)] = actualSegs[i]; }
} else if (patSegs[i] !== actualSegs[i]) {
ok = false;
break;
}
}
if (ok) return { route: r, params };
}
const fallback = routes.find((r) => clean(r.path) === "/") || routes[0];
return fallback ? { route: fallback, params: {} } : null;
}
async function __ae_rpc(service: string, method: string, args: any[], expectResult = false) {
const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
const timer = controller ? setTimeout(() => controller.abort(), 10000) : null;
try {
const headers: Record<string, string> = { "Content-Type": "application/json" };
if (__aeAuthToken) headers["Authorization"] = `Bearer ${__aeAuthToken}`;
const res = await fetch(`${AETHER_API_URL}/_aether/rpc/${service}/${method}`, {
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
function AetherSelect({ value, options, onChange, label, disabled, theme, triggerRef }: any) {
const [open, setOpen] = useState(false);
return (
<View>
<Pressable
ref={triggerRef}
accessibilityRole="button"
accessibilityLabel={label || "Seleccionar"}
accessibilityState={{ disabled: Boolean(disabled) }}
disabled={Boolean(disabled)}
style={[styles.selectBtn, { backgroundColor: theme.surface, borderColor: theme.borderStrong }, disabled && styles.disabled]}
onPress={() => !disabled && setOpen(true)}
>
<Text style={[styles.selectText, { color: theme.text }]}>{String(value)}</Text>
</Pressable>
<Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
<Pressable style={styles.modalBackdrop} onPress={() => setOpen(false)}>
<View style={[styles.modalSheet, { backgroundColor: theme.surface, borderColor: theme.border }]}>
{label ? <Text style={[styles.modalTitle, { color: theme.text }]}>{label}</Text> : null}
{(options || []).map((opt: any) => {
const selected = String(opt) === String(value);
return (
<Pressable
key={String(opt)}
style={[styles.modalOption, selected && { backgroundColor: theme.accentSoft }]}
onPress={() => { onChange(String(opt)); setOpen(false); }}
>
<Text style={[styles.modalOptionText, { color: selected ? theme.accent : theme.text }]}>{String(opt)}</Text>
</Pressable>
);
})}
</View>
</Pressable>
</Modal>
</View>
);
}
function Todo(input = {}) {
const id = input.id;
const title = input.title;
if (!((len(title) >= 1))) { throw new Error("Model constraint failed on Todo.title"); }
const priority = (input.priority !== undefined && input.priority !== null) ? input.priority : "Media";
const category = (input.category !== undefined && input.category !== null) ? input.category : "Sin categoría";
const done = (input.done !== undefined && input.done !== null) ? input.done : false;
const pinned = (input.pinned !== undefined && input.pinned !== null) ? input.pinned : false;
const archived = (input.archived !== undefined && input.archived !== null) ? input.archived : false;
const created_at = (input.created_at !== undefined && input.created_at !== null) ? input.created_at : 0;
return { id, title, priority, category, done, pinned, archived, created_at };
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
async list(...args: any[]) { return __ae_rpc("Todos", "list", args, true); },
async create(...args: any[]) { return __ae_rpc("Todos", "create", args, true); },
async edit(...args: any[]) { return __ae_rpc("Todos", "edit", args, true); },
async set_done(...args: any[]) { return __ae_rpc("Todos", "set_done", args, true); },
async set_pinned(...args: any[]) { return __ae_rpc("Todos", "set_pinned", args, true); },
async set_archived(...args: any[]) { return __ae_rpc("Todos", "set_archived", args, true); },
};
export default function TodoApp() {
const { width } = useWindowDimensions();
const isCompact = width < 640;
const theme = FOCUS_THEME;
const stateRef = useRef<any>(null);
if (stateRef.current === null) {
const state: any = {};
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
stateRef.current = state;
}
const state = stateRef.current;
const [snap, __ae_setSnap] = useState<any>(() => ({ ...stateRef.current }));
const __ae_sync = () => __ae_setSnap({ ...stateRef.current });
const __ae_snapshotState = () => Object.fromEntries(Object.entries(state).map(([k, v]) => [k, Array.isArray(v) ? v.slice() : v]));
const __ae_restoreState = (s: any) => { Object.assign(state, s); __ae_sync(); };
const focusRefs = useRef<Record<string, any>>({});
const [toastMsg, setToastMsg] = useState<string>("");
const toastTimerRef = useRef<any>(null);
useEffect(() => { __ae_hydrateStorage().then((c) => { if (c) __ae_sync(); }); }, []);
const __showToast = (msg: string) => {
setToastMsg(String(msg || ""));
if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
toastTimerRef.current = setTimeout(() => setToastMsg(""), 2600);
};
const ui = {
toast(msg: string) { __showToast(msg); },
copy(text: string) { __showToast("Copied"); },
celebrate() { device.haptics.impact("medium"); },
pulse(_controlId: string) { device.haptics.impact("light"); },
burst(_controlId: string, label?: string) { device.haptics.impact("light"); if (label) __showToast(label); },
set_token(token: string) { __ae_persistToken(token); },
clear_token() { __ae_persistToken(""); },
get_token() { return __aeAuthToken; },
navigate(path: string) { __showToast(`-> ${path}`); },
back() {},
focus(controlId: string) {
setTimeout(() => {
const el = focusRefs.current[String(controlId)];
if (!el) return;
if (typeof el.focus === "function") { el.focus(); return; }
const tag = findNodeHandle(el);
if (tag && AccessibilityInfo && typeof AccessibilityInfo.setAccessibilityFocus === "function") {
AccessibilityInfo.setAccessibilityFocus(tag);
}
}, 0);
},
};
const __env = { theme, isCompact, focusRefs, ui };
const derived_is_editing = () => ((!__ae_eq(state.editing_id, "")));
const derived_summary = () => (summarize_todos(state.todos));
const derived_visible_items = () => (visible_todos(state.todos, state.status_filter, state.category_filter, state.search_query, state.sort_order));
const derived_has_search_or_category = () => (((len(state.search_query.trim()) > 0) || (!__ae_eq(state.category_filter, "Todas las categorías"))));
useEffect(() => {
(async () => {
(await refresh_list());
})();
}, []);
async function refresh_list() {
if (state.busy) {
return;
}
state.busy = true; __ae_sync();
state.load_error = ""; __ae_sync();
{
const __m_9564 = (await Todos.list());
if (__m_9564 && __m_9564._tag === "Ok") {
const items = __m_9564.value;
state.todos = items; __ae_sync();
state.loaded = true; __ae_sync();
}
else if (__m_9564 && __m_9564._tag === "Err") {
const msg = __m_9564.error;
state.load_error = msg; __ae_sync();
state.loaded = true; __ae_sync();
}
else { throw new Error("Non-exhaustive match"); }
}
state.busy = false; __ae_sync();
}
async function submit_create() {
if ((state.busy || derived_is_editing())) {
return;
}
state.busy = true; __ae_sync();
state.saving = true; __ae_sync();
state.create_error = ""; __ae_sync();
state.create_can_retry = false; __ae_sync();
state.row_error = ""; __ae_sync();
state.row_error_id = ""; __ae_sync();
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
state.todos = upsert_todo(state.todos, created); __ae_sync();
if (((__ae_eq(state.new_title, req_title) && __ae_eq(state.new_priority, req_priority)) && __ae_eq(state.new_category, req_category))) {
state.new_title = ""; __ae_sync();
state.new_priority = "Media"; __ae_sync();
state.new_category = "Sin categoría"; __ae_sync();
}
state.pending_create_id = ""; __ae_sync();
state.pending_create_title = ""; __ae_sync();
state.pending_create_priority = "Media"; __ae_sync();
state.pending_create_category = "Sin categoría"; __ae_sync();
state.create_error = ""; __ae_sync();
state.create_can_retry = false; __ae_sync();
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
return ui.focus("new-title");
}
else if (__m_10345 && __m_10345._tag === "Err") {
const msg = __m_10345.error;
state.create_error = msg; __ae_sync();
if (__ae_eq(msg, "No se pudo conectar. Inténtalo de nuevo.")) {
state.pending_create_id = req_id; __ae_sync();
state.pending_create_title = req_title; __ae_sync();
state.pending_create_priority = req_priority; __ae_sync();
state.pending_create_category = req_category; __ae_sync();
state.create_can_retry = true; __ae_sync();
} else {
state.pending_create_id = ""; __ae_sync();
state.pending_create_title = ""; __ae_sync();
state.create_can_retry = false; __ae_sync();
}
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
}
else { throw new Error("Non-exhaustive match"); }
}
}
async function retry_create() {
if (((state.busy || derived_is_editing()) || __ae_eq(state.pending_create_id, ""))) {
return;
}
state.busy = true; __ae_sync();
state.saving = true; __ae_sync();
state.create_error = ""; __ae_sync();
state.create_can_retry = false; __ae_sync();
state.row_error = ""; __ae_sync();
state.row_error_id = ""; __ae_sync();
const req_id = state.pending_create_id;
const req_title = state.pending_create_title;
const req_priority = state.pending_create_priority;
const req_category = state.pending_create_category;
{
const __m_11919 = (await Todos.create(req_id, req_title, req_priority, req_category));
if (__m_11919 && __m_11919._tag === "Ok") {
const created = __m_11919.value;
state.todos = upsert_todo(state.todos, created); __ae_sync();
if (((__ae_eq(state.new_title, req_title) && __ae_eq(state.new_priority, req_priority)) && __ae_eq(state.new_category, req_category))) {
state.new_title = ""; __ae_sync();
state.new_priority = "Media"; __ae_sync();
state.new_category = "Sin categoría"; __ae_sync();
}
state.pending_create_id = ""; __ae_sync();
state.pending_create_title = ""; __ae_sync();
state.pending_create_priority = "Media"; __ae_sync();
state.pending_create_category = "Sin categoría"; __ae_sync();
state.create_error = ""; __ae_sync();
state.create_can_retry = false; __ae_sync();
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
return ui.focus("new-title");
}
else if (__m_11919 && __m_11919._tag === "Err") {
const msg = __m_11919.error;
state.create_error = msg; __ae_sync();
if (__ae_eq(msg, "No se pudo conectar. Inténtalo de nuevo.")) {
state.create_can_retry = true; __ae_sync();
} else {
state.pending_create_id = ""; __ae_sync();
state.pending_create_title = ""; __ae_sync();
state.create_can_retry = false; __ae_sync();
}
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
}
else { throw new Error("Non-exhaustive match"); }
}
}
async function start_edit(todo) {
if (((state.busy || derived_is_editing()) || todo.archived)) {
return;
}
state.editing_id = todo.id; __ae_sync();
state.edit_title = todo.title; __ae_sync();
state.edit_priority = todo.priority; __ae_sync();
state.edit_category = todo.category; __ae_sync();
state.edit_error = ""; __ae_sync();
state.row_error = ""; __ae_sync();
state.row_error_id = ""; __ae_sync();
return ui.focus("edit-title");
}
async function cancel_edit() {
if ((state.busy || (!derived_is_editing()))) {
return;
}
const closed_id = state.editing_id;
state.editing_id = ""; __ae_sync();
state.edit_title = ""; __ae_sync();
state.edit_error = ""; __ae_sync();
return ui.focus(`edit-${closed_id}`);
}
async function save_edit() {
if ((state.busy || (!derived_is_editing()))) {
return;
}
state.busy = true; __ae_sync();
state.saving = true; __ae_sync();
state.edit_error = ""; __ae_sync();
const target_id = state.editing_id;
{
const __m_13600 = (await Todos.edit(target_id, state.edit_title, state.edit_priority, state.edit_category));
if (__m_13600 && __m_13600._tag === "Ok") {
const updated = __m_13600.value;
state.todos = upsert_todo(state.todos, updated); __ae_sync();
state.editing_id = ""; __ae_sync();
state.edit_title = ""; __ae_sync();
state.edit_error = ""; __ae_sync();
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
const still_visible = derived_visible_items().some((t) => (__ae_eq(t.id, target_id)));
if (still_visible) {
return ui.focus(`edit-${target_id}`);
} else {
return ui.focus(`filter-${state.status_filter}`);
}
}
else if (__m_13600 && __m_13600._tag === "Err") {
const msg = __m_13600.error;
state.edit_error = msg; __ae_sync();
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
}
else { throw new Error("Non-exhaustive match"); }
}
}
async function change_done(id, next_done) {
if ((state.busy || derived_is_editing())) {
return;
}
state.busy = true; __ae_sync();
state.saving = true; __ae_sync();
state.row_error = ""; __ae_sync();
state.row_error_id = ""; __ae_sync();
{
const __m_14372 = (await Todos.set_done(id, next_done));
if (__m_14372 && __m_14372._tag === "Ok") {
const updated = __m_14372.value;
state.todos = upsert_todo(state.todos, updated); __ae_sync();
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
const still_visible = derived_visible_items().some((t) => (__ae_eq(t.id, id)));
if (still_visible) {
return ui.focus(`check-${id}`);
} else {
return ui.focus(`filter-${state.status_filter}`);
}
}
else if (__m_14372 && __m_14372._tag === "Err") {
const msg = __m_14372.error;
state.row_error = msg; __ae_sync();
state.row_error_id = id; __ae_sync();
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
}
else { throw new Error("Non-exhaustive match"); }
}
}
async function toggle_pin(todo) {
if ((state.busy || derived_is_editing())) {
return;
}
state.busy = true; __ae_sync();
state.saving = true; __ae_sync();
state.row_error = ""; __ae_sync();
state.row_error_id = ""; __ae_sync();
{
const __m_15028 = (await Todos.set_pinned(todo.id, (!todo.pinned)));
if (__m_15028 && __m_15028._tag === "Ok") {
const updated = __m_15028.value;
state.todos = upsert_todo(state.todos, updated); __ae_sync();
}
else if (__m_15028 && __m_15028._tag === "Err") {
const msg = __m_15028.error;
state.row_error = msg; __ae_sync();
state.row_error_id = todo.id; __ae_sync();
}
else { throw new Error("Non-exhaustive match"); }
}
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
}
async function archive_todo(id) {
if ((state.busy || derived_is_editing())) {
return;
}
state.busy = true; __ae_sync();
state.saving = true; __ae_sync();
state.row_error = ""; __ae_sync();
state.row_error_id = ""; __ae_sync();
{
const __m_15455 = (await Todos.set_archived(id, true));
if (__m_15455 && __m_15455._tag === "Ok") {
const updated = __m_15455.value;
state.todos = upsert_todo(state.todos, updated); __ae_sync();
state.undo_id = id; __ae_sync();
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
return ui.focus("undo-archive");
}
else if (__m_15455 && __m_15455._tag === "Err") {
const msg = __m_15455.error;
state.row_error = msg; __ae_sync();
state.row_error_id = id; __ae_sync();
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
}
else { throw new Error("Non-exhaustive match"); }
}
}
async function undo_archive() {
if ((state.busy || __ae_eq(state.undo_id, ""))) {
return;
}
state.busy = true; __ae_sync();
state.saving = true; __ae_sync();
state.row_error = ""; __ae_sync();
state.row_error_id = ""; __ae_sync();
const restore_target = state.undo_id;
{
const __m_15994 = (await Todos.set_archived(restore_target, false));
if (__m_15994 && __m_15994._tag === "Ok") {
const updated = __m_15994.value;
state.todos = upsert_todo(state.todos, updated); __ae_sync();
state.undo_id = ""; __ae_sync();
}
else if (__m_15994 && __m_15994._tag === "Err") {
const msg = __m_15994.error;
state.row_error = msg; __ae_sync();
state.row_error_id = ""; __ae_sync();
}
else { throw new Error("Non-exhaustive match"); }
}
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
}
async function dismiss_undo() {
state.undo_id = ""; __ae_sync();
}
async function restore_todo(id) {
if ((state.busy || derived_is_editing())) {
return;
}
state.busy = true; __ae_sync();
state.saving = true; __ae_sync();
state.row_error = ""; __ae_sync();
state.row_error_id = ""; __ae_sync();
{
const __m_16479 = (await Todos.set_archived(id, false));
if (__m_16479 && __m_16479._tag === "Ok") {
const updated = __m_16479.value;
state.todos = upsert_todo(state.todos, updated); __ae_sync();
if (__ae_eq(state.undo_id, id)) {
state.undo_id = ""; __ae_sync();
}
}
else if (__m_16479 && __m_16479._tag === "Err") {
const msg = __m_16479.error;
state.row_error = msg; __ae_sync();
state.row_error_id = id; __ae_sync();
}
else { throw new Error("Non-exhaustive match"); }
}
state.busy = false; __ae_sync();
state.saving = false; __ae_sync();
}
async function set_status_filter(next) {
if ((state.busy || derived_is_editing())) {
return;
}
state.status_filter = next; __ae_sync();
}
async function clear_search_and_category() {
if ((state.busy || derived_is_editing())) {
return;
}
state.search_query = ""; __ae_sync();
state.category_filter = "Todas las categorías"; __ae_sync();
}
return (
<SafeAreaView style={[styles.page, { backgroundColor: theme.bg }]}>
<ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
<View style={styles.col}>
<View style={[styles.col, { gap: 16, padding: 0 }]}>
<View style={[isCompact && ("keep") === "stack" ? styles.col : styles.row, { gap: 12, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("between" === "between" ? "space-between" : "between" === "end" ? "flex-end" : "between" === "center" ? "center" : "flex-start"), flexWrap: ("keep") === "keep" ? "nowrap" : "wrap" }]}>
<View style={[styles.col, { gap: 2, padding: 0 }]}>
<Text style={[styles.subheading, { color: theme.muted }]}>{"Aether Todo"}</Text>
<Text style={[styles.heading, { color: theme.text, fontSize: isCompact ? 26 : 32 }]}>{"Mis tareas"}</Text>
</View>
<View style={[isCompact && ("keep") === "stack" ? styles.col : styles.row, { gap: 8, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("end" === "between" ? "space-between" : "end" === "end" ? "flex-end" : "end" === "center" ? "center" : "flex-start"), flexWrap: ("keep") === "keep" ? "nowrap" : "wrap" }]}>
{snap.saving ? (
<>
<Text style={[styles.text, { color: (true) ? theme.muted : theme.text }, (false) && styles.strike]}>{"Guardando…"}</Text>
</>
) : null}
<Pressable ref={(el) => { if ("refresh-btn") focusRefs.current[String("refresh-btn")] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((false) || ("secondary") === "primary") ? { backgroundColor: theme.accent } : ("secondary") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={refresh_list}><Text style={[styles.btnText, { color: ((false) || ("secondary") === "primary") ? "#FFFFFF" : ("secondary") === "danger" ? theme.danger : theme.text }]}>{"Actualizar"}</Text></Pressable>
</View>
</View>
<View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border, padding: ("elevated") === "list" ? 0 : 16 }, ("elevated") === "elevated" && styles.cardElevated, ("elevated") === "item" && styles.cardItem]}>
{(() => { const __pm = Number(derived_summary().total) || 0; const __pct = __pm <= 0 ? 0 : Math.min(100, Math.max(0, Math.round((Number(derived_summary().completed) / __pm) * 100))); return (<View accessibilityRole="progressbar" accessibilityLabel={String(`${derived_summary().pending} pendientes · ${derived_summary().completed} completadas`)} accessibilityValue={{ min: 0, max: 100, now: __pct }} style={styles.col}><View style={[styles.row, { justifyContent: "space-between" }]}><Text style={[styles.text, { color: theme.text, fontWeight: "600" }]}>{`${derived_summary().pending} pendientes · ${derived_summary().completed} completadas`}</Text><Text style={[styles.text, { color: theme.text, fontWeight: "700", flex: 0 }]}>{`${__pct} %`}</Text></View><View style={[styles.progressTrack, { backgroundColor: theme.surface2 }]}><View style={[styles.progressFill, { backgroundColor: theme.accent, width: `${__pct}%` }]} /></View></View>); })()}
</View>
<View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border, padding: ("elevated") === "list" ? 0 : 16 }, ("elevated") === "elevated" && styles.cardElevated, ("elevated") === "item" && styles.cardItem]}>
<View style={[styles.col, { gap: 10, padding: 0 }]}>
<Text style={[styles.text, { color: (true) ? theme.muted : theme.text }, (false) && styles.strike]}>{"Nueva tarea"}</Text>
<View style={[isCompact && ("stack") === "stack" ? styles.col : styles.row, { gap: 8, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("between" === "between" ? "space-between" : "between" === "end" ? "flex-end" : "between" === "center" ? "center" : "flex-start"), flexWrap: ("stack") === "keep" ? "nowrap" : "wrap" }]}>
<TextInput ref={(el) => { if ("new-title") focusRefs.current[String("new-title")] = el; }} style={[styles.input, (true) && { flex: 1 }, { backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }, ((snap.busy || derived_is_editing())) && styles.disabled]} value={String(snap.new_title)} onChangeText={(v: string) => { state.new_title = v; __ae_sync(); }} placeholder={"Escribe una nueva tarea..."} placeholderTextColor={theme.muted} accessibilityLabel={"Título de nueva tarea"} secureTextEntry={("text") === "password"} keyboardType={("text") === "email" ? "email-address" : ("text") === "number" ? "numeric" : ("text") === "tel" ? "phone-pad" : ("text") === "url" ? "url" : "default"} autoCapitalize={(("text") === "email" || ("text") === "password" || ("text") === "url") ? "none" : "sentences"} editable={!Boolean((snap.busy || derived_is_editing()))} onSubmitEditing={submit_create} />
<AetherSelect triggerRef={(el: any) => { if ("new-priority") focusRefs.current[String("new-priority")] = el; }} value={snap.new_priority} options={["Alta", "Media", "Baja"]} onChange={(v: string) => { state.new_priority = v; __ae_sync(); }} label={"Prioridad"} disabled={Boolean((snap.busy || derived_is_editing()))} theme={theme} />
<AetherSelect triggerRef={(el: any) => { if ("new-category") focusRefs.current[String("new-category")] = el; }} value={snap.new_category} options={["Sin categoría", "Trabajo", "Personal", "Estudio"]} onChange={(v: string) => { state.new_category = v; __ae_sync(); }} label={"Categoría"} disabled={Boolean((snap.busy || derived_is_editing()))} theme={theme} />
<Pressable ref={(el) => { if ("add-btn") focusRefs.current[String("add-btn")] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((false) || ("primary") === "primary") ? { backgroundColor: theme.accent } : ("primary") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={submit_create}><Text style={[styles.btnText, { color: ((false) || ("primary") === "primary") ? "#FFFFFF" : ("primary") === "danger" ? theme.danger : theme.text }]}>{"Agregar"}</Text></Pressable>
</View>
{(!__ae_eq(snap.create_error, "")) ? (
<>
<View style={[styles.banner, { backgroundColor: ("error") === "error" ? theme.badges.danger.bg : theme.badges.accent.bg, borderColor: theme.border }]}>
<Text accessibilityLiveRegion="polite" style={[styles.bannerText, { color: ("error") === "error" ? theme.badges.danger.fg : theme.badges.accent.fg }]}>{snap.create_error}</Text>
<View style={styles.row}>
{snap.create_can_retry ? (
<>
<Pressable ref={(el) => { if (null) focusRefs.current[String(null)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean(snap.busy) }} disabled={Boolean(snap.busy)} style={[styles.btn, ((false) || ("secondary") === "primary") ? { backgroundColor: theme.accent } : ("secondary") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, (snap.busy) && styles.disabled]} onPress={retry_create}><Text style={[styles.btnText, { color: ((false) || ("secondary") === "primary") ? "#FFFFFF" : ("secondary") === "danger" ? theme.danger : theme.text }]}>{"Reintentar"}</Text></Pressable>
</>
) : null}
</View>
</View>
</>
) : null}
</View>
</View>
<View style={[styles.col, { gap: 10, padding: 0 }]}>
<View style={[isCompact && ("wrap") === "stack" ? styles.col : styles.row, { gap: 8, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("between" === "between" ? "space-between" : "between" === "end" ? "flex-end" : "between" === "center" ? "center" : "flex-start"), flexWrap: ("wrap") === "keep" ? "nowrap" : "wrap" }]}>
<View style={[isCompact && ("wrap") === "stack" ? styles.col : styles.row, { gap: 6, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("start" === "between" ? "space-between" : "start" === "end" ? "flex-end" : "start" === "center" ? "center" : "flex-start"), flexWrap: ("wrap") === "keep" ? "nowrap" : "wrap" }]}>
<Pressable ref={(el) => { if ("filter-Todas") focusRefs.current[String("filter-Todas")] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(__ae_eq(snap.status_filter, "Todas")), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((__ae_eq(snap.status_filter, "Todas")) || ("ghost") === "primary") ? { backgroundColor: theme.accent } : ("ghost") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={async () => ((await set_status_filter("Todas")))}><Text style={[styles.btnText, { color: ((__ae_eq(snap.status_filter, "Todas")) || ("ghost") === "primary") ? "#FFFFFF" : ("ghost") === "danger" ? theme.danger : theme.text }]}>{"Todas"}</Text></Pressable>
<Pressable ref={(el) => { if ("filter-Pendientes") focusRefs.current[String("filter-Pendientes")] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(__ae_eq(snap.status_filter, "Pendientes")), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((__ae_eq(snap.status_filter, "Pendientes")) || ("ghost") === "primary") ? { backgroundColor: theme.accent } : ("ghost") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={async () => ((await set_status_filter("Pendientes")))}><Text style={[styles.btnText, { color: ((__ae_eq(snap.status_filter, "Pendientes")) || ("ghost") === "primary") ? "#FFFFFF" : ("ghost") === "danger" ? theme.danger : theme.text }]}>{"Pendientes"}</Text></Pressable>
<Pressable ref={(el) => { if ("filter-Completadas") focusRefs.current[String("filter-Completadas")] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(__ae_eq(snap.status_filter, "Completadas")), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((__ae_eq(snap.status_filter, "Completadas")) || ("ghost") === "primary") ? { backgroundColor: theme.accent } : ("ghost") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={async () => ((await set_status_filter("Completadas")))}><Text style={[styles.btnText, { color: ((__ae_eq(snap.status_filter, "Completadas")) || ("ghost") === "primary") ? "#FFFFFF" : ("ghost") === "danger" ? theme.danger : theme.text }]}>{"Completadas"}</Text></Pressable>
<Pressable ref={(el) => { if ("filter-Archivadas") focusRefs.current[String("filter-Archivadas")] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(__ae_eq(snap.status_filter, "Archivadas")), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((__ae_eq(snap.status_filter, "Archivadas")) || ("ghost") === "primary") ? { backgroundColor: theme.accent } : ("ghost") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={async () => ((await set_status_filter("Archivadas")))}><Text style={[styles.btnText, { color: ((__ae_eq(snap.status_filter, "Archivadas")) || ("ghost") === "primary") ? "#FFFFFF" : ("ghost") === "danger" ? theme.danger : theme.text }]}>{"Archivadas"}</Text></Pressable>
</View>
<View style={[isCompact && ("wrap") === "stack" ? styles.col : styles.row, { gap: 8, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("start" === "between" ? "space-between" : "start" === "end" ? "flex-end" : "start" === "center" ? "center" : "flex-start"), flexWrap: ("wrap") === "keep" ? "nowrap" : "wrap" }]}>
<AetherSelect triggerRef={(el: any) => { if ("filter-category") focusRefs.current[String("filter-category")] = el; }} value={snap.category_filter} options={["Todas las categorías", "Sin categoría", "Trabajo", "Personal", "Estudio"]} onChange={(v: string) => { state.category_filter = v; __ae_sync(); }} label={"Filtrar por categoría"} disabled={Boolean((snap.busy || derived_is_editing()))} theme={theme} />
<AetherSelect triggerRef={(el: any) => { if ("sort-order") focusRefs.current[String("sort-order")] = el; }} value={snap.sort_order} options={["Más recientes", "Prioridad"]} onChange={(v: string) => { state.sort_order = v; __ae_sync(); }} label={"Ordenar tareas"} disabled={Boolean((snap.busy || derived_is_editing()))} theme={theme} />
<TextInput ref={(el) => { if ("search-input") focusRefs.current[String("search-input")] = el; }} style={[styles.input, (true) && { flex: 1 }, { backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }, ((snap.busy || derived_is_editing())) && styles.disabled]} value={String(snap.search_query)} onChangeText={(v: string) => { state.search_query = v; __ae_sync(); }} placeholder={"Buscar..."} placeholderTextColor={theme.muted} accessibilityLabel={"Buscar tareas"} secureTextEntry={("text") === "password"} keyboardType={("text") === "email" ? "email-address" : ("text") === "number" ? "numeric" : ("text") === "tel" ? "phone-pad" : ("text") === "url" ? "url" : "default"} autoCapitalize={(("text") === "email" || ("text") === "password" || ("text") === "url") ? "none" : "sentences"} editable={!Boolean((snap.busy || derived_is_editing()))} onSubmitEditing={undefined} />
</View>
</View>
</View>
{(!__ae_eq(snap.load_error, "")) ? (
<>
<View style={[styles.banner, { backgroundColor: ("error") === "error" ? theme.badges.danger.bg : theme.badges.accent.bg, borderColor: theme.border }]}>
<Text accessibilityLiveRegion="polite" style={[styles.bannerText, { color: ("error") === "error" ? theme.badges.danger.fg : theme.badges.accent.fg }]}>{snap.load_error}</Text>
<View style={styles.row}>
<Pressable ref={(el) => { if (null) focusRefs.current[String(null)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean(snap.busy) }} disabled={Boolean(snap.busy)} style={[styles.btn, ((false) || ("secondary") === "primary") ? { backgroundColor: theme.accent } : ("secondary") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, (snap.busy) && styles.disabled]} onPress={refresh_list}><Text style={[styles.btnText, { color: ((false) || ("secondary") === "primary") ? "#FFFFFF" : ("secondary") === "danger" ? theme.danger : theme.text }]}>{"Reintentar"}</Text></Pressable>
</View>
</View>
</>
) : null}
{((!__ae_eq(snap.row_error, "")) && (__ae_eq(snap.row_error_id, "") || (!derived_visible_items().some((t) => (__ae_eq(t.id, state.row_error_id)))))) ? (
<>
<View style={[styles.banner, { backgroundColor: ("error") === "error" ? theme.badges.danger.bg : theme.badges.accent.bg, borderColor: theme.border }]}>
<Text accessibilityLiveRegion="polite" style={[styles.bannerText, { color: ("error") === "error" ? theme.badges.danger.fg : theme.badges.accent.fg }]}>{snap.row_error}</Text>
</View>
</>
) : null}
{(!__ae_eq(snap.undo_id, "")) ? (
<>
<View style={[styles.banner, { backgroundColor: ("info") === "error" ? theme.badges.danger.bg : theme.badges.accent.bg, borderColor: theme.border }]}>
<Text accessibilityLiveRegion="polite" style={[styles.bannerText, { color: ("info") === "error" ? theme.badges.danger.fg : theme.badges.accent.fg }]}>{"Tarea archivada"}</Text>
<View style={styles.row}>
<Pressable ref={(el) => { if ("undo-archive") focusRefs.current[String("undo-archive")] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((false) || ("secondary") === "primary") ? { backgroundColor: theme.accent } : ("secondary") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={undo_archive}><Text style={[styles.btnText, { color: ((false) || ("secondary") === "primary") ? "#FFFFFF" : ("secondary") === "danger" ? theme.danger : theme.text }]}>{"Deshacer"}</Text></Pressable>
<Pressable ref={(el) => { if (null) focusRefs.current[String(null)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((false) || ("ghost") === "primary") ? { backgroundColor: theme.accent } : ("ghost") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={dismiss_undo}><Text style={[styles.btnText, { color: ((false) || ("ghost") === "primary") ? "#FFFFFF" : ("ghost") === "danger" ? theme.danger : theme.text }]}>{"Descartar"}</Text></Pressable>
</View>
</View>
</>
) : null}
{(((!snap.loaded) && __ae_eq(len(snap.todos), 0)) && __ae_eq(snap.load_error, "")) ? (
<>
<View style={[styles.empty, { backgroundColor: theme.surface, borderColor: theme.border }]}>
<Text style={[styles.text, { color: theme.text, fontWeight: "700", flex: 0 }]}>{"Cargando tareas…"}</Text>
<Text style={[styles.subheading, { color: theme.muted }]}>{"Conectando con el servidor"}</Text>
</View>
</>
) : (
<>
{__ae_eq(len(derived_visible_items()), 0) ? (
<>
{derived_has_search_or_category() ? (
<>
<View style={[styles.empty, { backgroundColor: theme.surface, borderColor: theme.border }]}>
<Text style={[styles.text, { color: theme.text, fontWeight: "700", flex: 0 }]}>{"No hay coincidencias"}</Text>
<Text style={[styles.subheading, { color: theme.muted }]}>{"Ninguna tarea coincide con tu búsqueda o categoría actual"}</Text>
<Pressable ref={(el) => { if (null) focusRefs.current[String(null)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((false) || ("secondary") === "primary") ? { backgroundColor: theme.accent } : ("secondary") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={clear_search_and_category}><Text style={[styles.btnText, { color: ((false) || ("secondary") === "primary") ? "#FFFFFF" : ("secondary") === "danger" ? theme.danger : theme.text }]}>{"Limpiar búsqueda y categoría"}</Text></Pressable>
</View>
</>
) : (
<>
{__ae_eq(snap.status_filter, "Archivadas") ? (
<>
<View style={[styles.empty, { backgroundColor: theme.surface, borderColor: theme.border }]}>
<Text style={[styles.text, { color: theme.text, fontWeight: "700", flex: 0 }]}>{"No hay tareas archivadas"}</Text>
<Text style={[styles.subheading, { color: theme.muted }]}>{"Las tareas que archives aparecerán aquí para restaurarlas"}</Text>
</View>
</>
) : (
<>
{__ae_eq(snap.status_filter, "Completadas") ? (
<>
<View style={[styles.empty, { backgroundColor: theme.surface, borderColor: theme.border }]}>
<Text style={[styles.text, { color: theme.text, fontWeight: "700", flex: 0 }]}>{"No hay tareas completadas"}</Text>
<Text style={[styles.subheading, { color: theme.muted }]}>{"Marca una casilla para completar tu primera tarea"}</Text>
</View>
</>
) : (
<>
{(__ae_eq(snap.status_filter, "Pendientes") && (len(snap.todos) > 0)) ? (
<>
<View style={[styles.empty, { backgroundColor: theme.surface, borderColor: theme.border }]}>
<Text style={[styles.text, { color: theme.text, fontWeight: "700", flex: 0 }]}>{"No hay tareas pendientes"}</Text>
<Text style={[styles.subheading, { color: theme.muted }]}>{"Todas tus tareas activas están completadas"}</Text>
</View>
</>
) : (
<>
<View style={[styles.empty, { backgroundColor: theme.surface, borderColor: theme.border }]}>
<Text style={[styles.text, { color: theme.text, fontWeight: "700", flex: 0 }]}>{"Sin tareas"}</Text>
<Text style={[styles.subheading, { color: theme.muted }]}>{"Agrega una tarea para empezar"}</Text>
</View>
</>
)}
</>
)}
</>
)}
</>
)}
</>
) : (
<>
<View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border, padding: ("list") === "list" ? 0 : 0 }, ("list") === "elevated" && styles.cardElevated, ("list") === "item" && styles.cardItem]}>
{(derived_visible_items()).map((todo, __i: number) => (
<View key={todo.id ?? __i}>
<View key={String(todo.id)} style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border, padding: ("item") === "list" ? 0 : 14 }, ("item") === "elevated" && styles.cardElevated, ("item") === "item" && styles.cardItem]}>
{__ae_eq(snap.editing_id, todo.id) ? (
<>
<View style={[styles.col, { gap: 10, padding: 0 }]}>
<View style={[isCompact && ("stack") === "stack" ? styles.col : styles.row, { gap: 8, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("between" === "between" ? "space-between" : "between" === "end" ? "flex-end" : "between" === "center" ? "center" : "flex-start"), flexWrap: ("stack") === "keep" ? "nowrap" : "wrap" }]}>
<TextInput ref={(el) => { if ("edit-title") focusRefs.current[String("edit-title")] = el; }} style={[styles.input, (true) && { flex: 1 }, { backgroundColor: theme.surface, borderColor: theme.borderStrong, color: theme.text }, (snap.busy) && styles.disabled]} value={String(snap.edit_title)} onChangeText={(v: string) => { state.edit_title = v; __ae_sync(); }} placeholder={"Título de la tarea"} placeholderTextColor={theme.muted} accessibilityLabel={"Editar título"} secureTextEntry={("text") === "password"} keyboardType={("text") === "email" ? "email-address" : ("text") === "number" ? "numeric" : ("text") === "tel" ? "phone-pad" : ("text") === "url" ? "url" : "default"} autoCapitalize={(("text") === "email" || ("text") === "password" || ("text") === "url") ? "none" : "sentences"} editable={!Boolean(snap.busy)} onSubmitEditing={save_edit} />
<AetherSelect triggerRef={(el: any) => { if (null) focusRefs.current[String(null)] = el; }} value={snap.edit_priority} options={["Alta", "Media", "Baja"]} onChange={(v: string) => { state.edit_priority = v; __ae_sync(); }} label={"Editar prioridad"} disabled={Boolean(snap.busy)} theme={theme} />
<AetherSelect triggerRef={(el: any) => { if (null) focusRefs.current[String(null)] = el; }} value={snap.edit_category} options={["Sin categoría", "Trabajo", "Personal", "Estudio"]} onChange={(v: string) => { state.edit_category = v; __ae_sync(); }} label={"Editar categoría"} disabled={Boolean(snap.busy)} theme={theme} />
</View>
{(!__ae_eq(snap.edit_error, "")) ? (
<>
<View style={[styles.banner, { backgroundColor: ("error") === "error" ? theme.badges.danger.bg : theme.badges.accent.bg, borderColor: theme.border }]}>
<Text accessibilityLiveRegion="polite" style={[styles.bannerText, { color: ("error") === "error" ? theme.badges.danger.fg : theme.badges.accent.fg }]}>{snap.edit_error}</Text>
</View>
</>
) : null}
<View style={[isCompact && ("wrap") === "stack" ? styles.col : styles.row, { gap: 8, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("end" === "between" ? "space-between" : "end" === "end" ? "flex-end" : "end" === "center" ? "center" : "flex-start"), flexWrap: ("wrap") === "keep" ? "nowrap" : "wrap" }]}>
<Pressable ref={(el) => { if (null) focusRefs.current[String(null)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean(snap.busy) }} disabled={Boolean(snap.busy)} style={[styles.btn, ((false) || ("primary") === "primary") ? { backgroundColor: theme.accent } : ("primary") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, (snap.busy) && styles.disabled]} onPress={save_edit}><Text style={[styles.btnText, { color: ((false) || ("primary") === "primary") ? "#FFFFFF" : ("primary") === "danger" ? theme.danger : theme.text }]}>{"Guardar"}</Text></Pressable>
<Pressable ref={(el) => { if (null) focusRefs.current[String(null)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean(snap.busy) }} disabled={Boolean(snap.busy)} style={[styles.btn, ((false) || ("secondary") === "primary") ? { backgroundColor: theme.accent } : ("secondary") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, (snap.busy) && styles.disabled]} onPress={cancel_edit}><Text style={[styles.btnText, { color: ((false) || ("secondary") === "primary") ? "#FFFFFF" : ("secondary") === "danger" ? theme.danger : theme.text }]}>{"Cancelar"}</Text></Pressable>
</View>
</View>
</>
) : (
<>
<View style={[styles.col, { gap: 8, padding: 0 }]}>
<View style={[isCompact && ("wrap") === "stack" ? styles.col : styles.row, { gap: 12, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("between" === "between" ? "space-between" : "between" === "end" ? "flex-end" : "between" === "center" ? "center" : "flex-start"), flexWrap: ("wrap") === "keep" ? "nowrap" : "wrap" }]}>
<View style={[isCompact && ("keep") === "stack" ? styles.col : styles.row, { gap: 12, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("start" === "between" ? "space-between" : "start" === "end" ? "flex-end" : "start" === "center" ? "center" : "flex-start"), flexWrap: ("keep") === "keep" ? "nowrap" : "wrap" }]}>
{(!todo.archived) ? (
<>
<Switch ref={(el) => { if (`check-${todo.id}`) focusRefs.current[String(`check-${todo.id}`)] = el; }} accessibilityLabel={`Completar ${todo.title}`} disabled={Boolean((snap.busy || derived_is_editing()))} value={Boolean(todo.done)} onValueChange={(v: boolean) => (async (checked) => ((await change_done(todo.id, checked))))(v)} trackColor={{ false: theme.borderStrong, true: theme.accent }} />
</>
) : null}
<View style={[styles.col, { gap: 4, padding: 0 }]}>
<Text style={[styles.text, { color: (false) ? theme.muted : theme.text }, (todo.done) && styles.strike]}>{todo.title}</Text>
<View style={[isCompact && ("wrap") === "stack" ? styles.col : styles.row, { gap: 6, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("start" === "between" ? "space-between" : "start" === "end" ? "flex-end" : "start" === "center" ? "center" : "flex-start"), flexWrap: ("wrap") === "keep" ? "nowrap" : "wrap" }]}>
{((todo.pinned && (!todo.done)) && (!todo.archived)) ? (
<>
<View style={[styles.badge, { backgroundColor: (theme.badges["accent"] || theme.badges.neutral).bg }]}><Text style={[styles.badgeText, { color: (theme.badges["accent"] || theme.badges.neutral).fg }]}>{"Fijada"}</Text></View>
</>
) : null}
<View style={[styles.badge, { backgroundColor: (theme.badges[priority_tone(todo.priority)] || theme.badges.neutral).bg }]}><Text style={[styles.badgeText, { color: (theme.badges[priority_tone(todo.priority)] || theme.badges.neutral).fg }]}>{todo.priority}</Text></View>
<View style={[styles.badge, { backgroundColor: (theme.badges["neutral"] || theme.badges.neutral).bg }]}><Text style={[styles.badgeText, { color: (theme.badges["neutral"] || theme.badges.neutral).fg }]}>{todo.category}</Text></View>
</View>
</View>
</View>
<View style={[isCompact && ("wrap") === "stack" ? styles.col : styles.row, { gap: 4, alignItems: ("center" === "start" ? "flex-start" : "center" === "end" ? "flex-end" : "center" === "stretch" ? "stretch" : "center"), justifyContent: ("end" === "between" ? "space-between" : "end" === "end" ? "flex-end" : "end" === "center" ? "center" : "flex-start"), flexWrap: ("wrap") === "keep" ? "nowrap" : "wrap" }]}>
{todo.archived ? (
<>
<Pressable ref={(el) => { if (`restore-${todo.id}`) focusRefs.current[String(`restore-${todo.id}`)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((false) || ("ghost") === "primary") ? { backgroundColor: theme.accent } : ("ghost") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={async () => ((await restore_todo(todo.id)))}><Text style={[styles.btnText, { color: ((false) || ("ghost") === "primary") ? "#FFFFFF" : ("ghost") === "danger" ? theme.danger : theme.text }]}>{"Restaurar"}</Text></Pressable>
</>
) : (
<>
{(!todo.done) ? (
<>
{todo.pinned ? (
<>
<Pressable ref={(el) => { if (`pin-${todo.id}`) focusRefs.current[String(`pin-${todo.id}`)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((false) || ("ghost") === "primary") ? { backgroundColor: theme.accent } : ("ghost") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={async () => ((await toggle_pin(todo)))}><Text style={[styles.btnText, { color: ((false) || ("ghost") === "primary") ? "#FFFFFF" : ("ghost") === "danger" ? theme.danger : theme.text }]}>{"Desfijar"}</Text></Pressable>
</>
) : (
<>
<Pressable ref={(el) => { if (`pin-${todo.id}`) focusRefs.current[String(`pin-${todo.id}`)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((false) || ("ghost") === "primary") ? { backgroundColor: theme.accent } : ("ghost") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={async () => ((await toggle_pin(todo)))}><Text style={[styles.btnText, { color: ((false) || ("ghost") === "primary") ? "#FFFFFF" : ("ghost") === "danger" ? theme.danger : theme.text }]}>{"Fijar"}</Text></Pressable>
</>
)}
</>
) : null}
<Pressable ref={(el) => { if (`edit-${todo.id}`) focusRefs.current[String(`edit-${todo.id}`)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((false) || ("ghost") === "primary") ? { backgroundColor: theme.accent } : ("ghost") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={async () => ((await start_edit(todo)))}><Text style={[styles.btnText, { color: ((false) || ("ghost") === "primary") ? "#FFFFFF" : ("ghost") === "danger" ? theme.danger : theme.text }]}>{"Editar"}</Text></Pressable>
<Pressable ref={(el) => { if (`archive-${todo.id}`) focusRefs.current[String(`archive-${todo.id}`)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[styles.btn, ((false) || ("ghost") === "primary") ? { backgroundColor: theme.accent } : ("ghost") === "secondary" ? { backgroundColor: theme.surface, borderColor: theme.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && styles.disabled]} onPress={async () => ((await archive_todo(todo.id)))}><Text style={[styles.btnText, { color: ((false) || ("ghost") === "primary") ? "#FFFFFF" : ("ghost") === "danger" ? theme.danger : theme.text }]}>{"Archivar"}</Text></Pressable>
</>
)}
</View>
</View>
{((!__ae_eq(snap.row_error, "")) && __ae_eq(snap.row_error_id, todo.id)) ? (
<>
<View style={[styles.banner, { backgroundColor: ("error") === "error" ? theme.badges.danger.bg : theme.badges.accent.bg, borderColor: theme.border }]}>
<Text accessibilityLiveRegion="polite" style={[styles.bannerText, { color: ("error") === "error" ? theme.badges.danger.fg : theme.badges.accent.fg }]}>{snap.row_error}</Text>
</View>
</>
) : null}
</View>
</>
)}
</View>
</View>
))}
</View>
</>
)}
</>
)}
</View>
</View>
</ScrollView>
{toastMsg ? (<Pressable accessibilityRole="alert" onPress={() => setToastMsg("")} style={[styles.toastBanner, { backgroundColor: theme.text }]}><Text style={[styles.toastText, { color: theme.bg }]}>{toastMsg}</Text></Pressable>) : null}
</SafeAreaView>
);
}
const FOCUS_THEME = {
bg: "#F5F6F1",
surface: "#FFFFFF",
surface2: "#EEF1EB",
border: "#DDE3DB",
borderStrong: "#C5CEC4",
text: "#172721",
muted: "#53645B",
accent: "#14634C",
accentSoft: "#E3F1EC",
danger: "#8B302B",
badges: {
neutral: { bg: "#EEF1EB", fg: "#53645B" },
accent: { bg: "#E3F1EC", fg: "#14634C" },
success: { bg: "#E3F1EC", fg: "#14634C" },
warning: { bg: "#FFF1D2", fg: "#6E4A0D" },
danger: { bg: "#FBE9E6", fg: "#8B302B" },
},
};
const DARK_THEME = {
bg: "#0b0f19",
surface: "#131a2a",
surface2: "#1e293b",
border: "#23304d",
borderStrong: "#334155",
text: "#eef2ff",
muted: "#94a3b8",
accent: "#6366f1",
accentSoft: "rgba(99,102,241,0.2)",
danger: "#f43f5e",
badges: {
neutral: { bg: "rgba(148,163,184,0.18)", fg: "#cbd5e1" },
accent: { bg: "rgba(99,102,241,0.2)", fg: "#a5b4fc" },
success: { bg: "rgba(16,185,129,0.2)", fg: "#6ee7b7" },
warning: { bg: "rgba(245,158,11,0.2)", fg: "#fcd34d" },
danger: { bg: "rgba(244,63,94,0.2)", fg: "#fda4af" },
},
};
const styles = StyleSheet.create({
page: { flex: 1 },
scroll: { padding: 20, gap: 14 },
col: { flexDirection: "column", gap: 12 },
row: { flexDirection: "row", alignItems: "center", gap: 10, flexWrap: "wrap" },
card: { borderWidth: 1, borderRadius: 12, padding: 14 },
cardElevated: { shadowColor: "#172721", shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
cardItem: { borderWidth: 0, borderBottomWidth: 1, borderRadius: 0 },
dot: { width: 8, height: 8, borderRadius: 999 },
heading: { fontSize: 28, fontWeight: "700" },
subheading: { fontSize: 13 },
text: { fontSize: 16, flex: 1 },
strike: { textDecorationLine: "line-through" },
badge: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
badgeText: { fontSize: 13, fontWeight: "600" },
stat: { flex: 1, borderWidth: 1, borderRadius: 12, padding: 12 },
statValue: { fontSize: 22, fontWeight: "700" },
statLabel: { fontSize: 13 },
progressTrack: { height: 8, borderRadius: 999, overflow: "hidden", width: "100%" },
progressFill: { height: 8, borderRadius: 999 },
empty: { padding: 24, alignItems: "center", borderWidth: 1, borderRadius: 12, gap: 6 },
divider: { height: 1, width: "100%" },
input: { minHeight: 44, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
selectBtn: { minHeight: 44, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, justifyContent: "center" },
selectText: { fontSize: 14, fontWeight: "500" },
btn: { minHeight: 44, borderRadius: 10, paddingHorizontal: 14, justifyContent: "center", alignItems: "center" },
btnText: { fontWeight: "600", fontSize: 14 },
image: { width: "100%", borderRadius: 10 },
price: { fontWeight: "700" },
disabled: { opacity: 0.5 },
banner: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 },
bannerText: { fontSize: 14, fontWeight: "500" },
modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", padding: 24 },
modalSheet: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 8 },
modalTitle: { fontSize: 15, fontWeight: "700", marginBottom: 4 },
modalOption: { minHeight: 44, borderRadius: 10, paddingHorizontal: 12, justifyContent: "center" },
modalOptionText: { fontSize: 15, fontWeight: "500" },
modalCloseBtn: { width: 34, height: 34, borderRadius: 10, alignItems: "center", justifyContent: "center" },
specRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8, borderBottomWidth: 1, gap: 10 },
specLabel: { fontSize: 12, fontWeight: "600", textTransform: "uppercase" },
specValue: { fontSize: 14, fontWeight: "600", flexShrink: 1, textAlign: "right" },
splashOverlay: { flex: 1, backgroundColor: "#0D1915", justifyContent: "center", alignItems: "center", padding: 28, gap: 12 },
splashMark: { fontSize: 36, color: "#6EE7B7" },
splashBadge: { fontSize: 11, fontWeight: "700", letterSpacing: 1.5, color: "#A7F3D0", textTransform: "uppercase" },
splashTitle: { fontSize: 32, fontWeight: "700", color: "#F8FAF7", textAlign: "center" },
splashSub: { fontSize: 15, color: "rgba(245,246,241,0.75)", textAlign: "center" },
link: { paddingVertical: 4 },
linkBtn: { minHeight: 40, borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, justifyContent: "center", alignItems: "center" },
linkText: { fontSize: 14, fontWeight: "600" },
textarea: { minHeight: 88, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
spinnerRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 6 },
toastBanner: { position: "absolute", left: 20, right: 20, bottom: 24, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 4 },
toastText: { fontSize: 14, fontWeight: "600", textAlign: "center" },
tabs: { flexDirection: "row", flexWrap: "wrap", gap: 4, padding: 4, borderRadius: 12, borderWidth: 1 },
tab: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 9 },
tabText: { fontSize: 14, fontWeight: "600" },
avatar: { alignItems: "center", justifyContent: "center", borderWidth: 1, overflow: "hidden" },
avatarText: { fontWeight: "700" },
tableWrap: { borderWidth: 1, borderRadius: 12, overflow: "hidden", width: "100%" },
tableHeader: { flexDirection: "row", borderBottomWidth: 1, paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
tableHeadCell: { flex: 1, fontSize: 11, fontWeight: "700", textTransform: "uppercase" },
tableRow: { flexDirection: "row", borderBottomWidth: 1, paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
tableCell: { flex: 1, fontSize: 14 },
tableEmpty: { padding: 20, textAlign: "center", fontSize: 14 },
codeBlock: { backgroundColor: "#060912", borderRadius: 12, borderWidth: 1, borderColor: "#1E293B", overflow: "hidden", width: "100%" },
codeBlockHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 12, paddingVertical: 8, backgroundColor: "#0F172A", borderBottomWidth: 1, borderBottomColor: "#1E293B" },
codeBlockTitle: { fontSize: 12, fontWeight: "600", color: "#94A3B8" },
codeBlockCopy: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, backgroundColor: "rgba(99,102,241,0.2)" },
codeBlockCopyText: { fontSize: 11, fontWeight: "700", color: "#C7D2FE" },
codeBlockText: { padding: 14, fontFamily: "Menlo", fontSize: 12.5, lineHeight: 20, color: "#E2E8F0" },
fileUpload: { paddingVertical: 11, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1.5, borderStyle: "dashed", borderColor: "#6366F1", backgroundColor: "rgba(99,102,241,0.12)", alignItems: "center" },
fileUploadText: { fontSize: 13.5, fontWeight: "700", color: "#6366F1" },
chartBox: { borderRadius: 12, borderWidth: 1, padding: 14, gap: 10, width: "100%" },
chartTitle: { fontSize: 13.5, fontWeight: "700" },
chartBars: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-around", height: 120, gap: 8 },
chartCol: { flex: 1, alignItems: "center", gap: 4 },
chartBar: { width: "68%", borderRadius: 5 },
chartVal: { fontSize: 10 },
chartLbl: { fontSize: 10.5 },
accordion: { borderRadius: 10, borderWidth: 1, padding: 12, gap: 8, width: "100%" },
accordionTitle: { fontSize: 14, fontWeight: "700" },
accordionBody: { gap: 8 },
});
