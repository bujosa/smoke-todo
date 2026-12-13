import React, { useState, useRef, useEffect } from "react";
import { StatusBar as NativeStatusBar, Platform, Keyboard, ScrollView, View, Text, TextInput, Pressable, Switch, Modal, Image, ActivityIndicator, Linking, Vibration, StyleSheet, useWindowDimensions, AccessibilityInfo, findNodeHandle } from "react-native";
import { SafeAreaProvider, SafeAreaView, initialWindowMetrics } from "react-native-safe-area-context";
import { ok, err, some, None, none, Ok, Err, Some, __ae_to_string,
__ae_routeTable, __ae_matchRoute, __ae_is_ok, __ae_is_err, __ae_is_some, __ae_is_none, __ae_unwrap, __ae_unwrap_or,
__ae_is_empty, __ae_first, __ae_last, __ae_map_get, __ae_map_has, __ae_try, __ae_ok_or,
__ae_eq, __ae_assert_eq, __ae_includes, __ae_len, len, uid, now, print, floor, ceil, round, min, max, abs,
__ae_range, __ae_find, __ae_reduce, __ae_sum, __ae_unique, __ae_parse_int, __ae_parse_float,
__ae_map_set, __ae_map_remove, time, log, rand, math, physics, __ae_fail, __ae_own, __ae_dec_any,
__ae_dec_void, __ae_dec_string, __ae_dec_int, __ae_dec_float, __ae_dec_bool, __ae_dec_list,
__ae_dec_option, __ae_dec_result, __ae_dec_map, __ae_dec_enum, __ae_dec_object, __ae_errmsg,
__ae_json_decode, __ae_extern_value, net, ai, email, __ae_crypto, __ae_text } from "./aether-runtime.js";
const __ae_localAPI = __DEV__ && Platform.OS === "android"
? "http://10.0.2.2:3000" : "http://localhost:3000";
const AETHER_API_URL = (process.env.EXPO_PUBLIC_ORKALIO_API_URL?.trim()
|| process.env.EXPO_PUBLIC_AETHER_API_URL?.trim() || __ae_localAPI).replace(/\/+$/, "");
const __AE_NET_ERR = "No se pudo conectar. Inténtalo de nuevo.";
let __aeAuthToken = "";
const __aeMemStorage = new Map<string, string>();
function __ae_buttonPress(action: React.ComponentProps<typeof Pressable>["onPress"]): React.ComponentProps<typeof Pressable>["onPress"] {
return event => {
Keyboard.dismiss();
action?.(event);
};
}
function __ae_tabItems(value: unknown): any[] {
return Array.isArray(value) ? value : [];
}
function __ae_mediaUri(value: unknown): string {
const src = String(value ?? "").trim();
return src.startsWith("/_aether/files/") ? AETHER_API_URL + src : src;
}
function __ae_avatarText(value: unknown): string {
return String(value ?? "").trim();
}
function __ae_optMod(name: string): any {
try {
const reg = (globalThis as any).__aetherNative;
if (reg && reg[name]) return reg[name];
let m;
switch (name) {
case "@react-native-async-storage/async-storage": m = require("@react-native-async-storage/async-storage"); break;
case "expo-clipboard": m = require("expo-clipboard"); break;
default: return null;
}
return m && m.default ? m.default : m;
} catch (_) {}
return null;
}
async function __ae_copy(text: string, notify: (message: string) => void): Promise<void> {
try {
const clipboard = __ae_optMod("expo-clipboard");
if (await clipboard?.setStringAsync(String(text ?? ""))) {
notify("Copiado");
return;
}
} catch (_) {}
notify("No se pudo copiar.");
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
const styles = theme.sheet ?? __ae_baseStyles;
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
function Todo(input: Record<string, any> = {}) {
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
function __ae_validate_Todo(__aeRow: Record<string, any>) {
if (Object.prototype.hasOwnProperty.call(__aeRow, "title")) {
const title = __aeRow.title;
if (!((len(title) >= 1))) throw Object.assign(new Error("Model constraint failed on Todo.title"), { __aeValidation: true });
}
return __aeRow;
}
function __ae_decode_Todo(v, p = "Todo") {
const o = __ae_dec_object(v, p, "Todo");
const input: Record<string, any> = {};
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
function TodoSummary(input: Record<string, any> = {}) {
const pending = input.pending;
const completed = input.completed;
const total = input.total;
return { pending, completed, total };
}
function __ae_decode_TodoSummary(v, p = "TodoSummary") {
const o = __ae_dec_object(v, p, "TodoSummary");
const input: Record<string, any> = {};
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
copy(text: string) { void __ae_copy(text, __showToast); },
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
const __ae_palette: __ae_Theme = __ae_theme("focus");
const __ae_styles = __ae_palette.sheet ?? __ae_baseStyles;
const __env = { theme: __ae_palette, isCompact, focusRefs, ui };
return (
<__ae_Screen theme={__ae_palette} toastMsg={toastMsg} setToastMsg={setToastMsg}>
<View style={__ae_styles.col}>
<View style={[__ae_styles.col, { gap: 16, padding: 0 }]}>
<View style={[isCompact && (("keep" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 12, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("between" as string) === "between" ? "space-between" : ("between" as string) === "end" ? "flex-end" : ("between" as string) === "center" ? "center" : "flex-start"), flexWrap: (("keep" as string)) === "keep" ? "nowrap" : "wrap" }]}>
<View style={[__ae_styles.col, { gap: 2, padding: 0 }]}>
<Text style={[__ae_styles.subheading, { color: __ae_palette.muted }, __ae_palette === OCEAN_THEME && __ae_styles.oceanSubtitle]}>{"Aether Todo"}</Text>
<Text accessibilityRole="header" style={[__ae_styles.heading, { color: __ae_palette.text, fontSize: __ae_palette.titleSize ?? (isCompact ? 26 : 32) }, __ae_palette === OCEAN_THEME && __ae_styles.oceanTitle]}>{"Mis tareas"}</Text>
</View>
<View style={[isCompact && (("keep" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 8, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("end" as string) === "between" ? "space-between" : ("end" as string) === "end" ? "flex-end" : ("end" as string) === "center" ? "center" : "flex-start"), flexWrap: (("keep" as string)) === "keep" ? "nowrap" : "wrap" }]}>
{snap.saving ? (
<>
<Text style={[__ae_styles.text, { color: (true) ? __ae_palette.muted : __ae_palette.text }, (false) && __ae_styles.strike]}>{"Guardando…"}</Text>
</>
) : null}
<Pressable ref={(el: any) => { const id = "refresh-btn"; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("secondary" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("secondary" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(refresh_list)}><Text style={[__ae_styles.btnText, { color: ((false) || (("secondary" as string)) === "primary") ? __ae_palette.onAccent : (("secondary" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Actualizar"}</Text></Pressable>
</View>
</View>
<View style={[__ae_styles.card, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.border, padding: (("elevated" as string)) === "list" ? 0 : 16 }, (("elevated" as string)) === "elevated" && __ae_styles.cardElevated, (("elevated" as string)) === "item" && __ae_styles.cardItem, (("elevated" as string)) === "list" && __ae_styles.cardList]}>
{(() => { const __pm = Number(derived_summary().total) || 0; const __pct = __pm <= 0 ? 0 : Math.min(100, Math.max(0, Math.round((Number(derived_summary().completed) / __pm) * 100))); return (<View accessibilityRole="progressbar" accessibilityLabel={String(`${derived_summary().pending} pendientes · ${derived_summary().completed} completadas`)} accessibilityValue={{ min: 0, max: 100, now: __pct }} style={__ae_styles.col}><View style={[__ae_styles.row, { justifyContent: "space-between" }]}><Text style={[__ae_styles.text, { color: __ae_palette.text, fontWeight: "600" }]}>{`${derived_summary().pending} pendientes · ${derived_summary().completed} completadas`}</Text><Text style={[__ae_styles.text, { color: __ae_palette.text, fontWeight: "700", flex: 0 }]}>{`${__pct} %`}</Text></View><View style={[__ae_styles.progressTrack, { backgroundColor: __ae_palette.surface2 }]}><View style={[__ae_styles.progressFill, { backgroundColor: __ae_palette.accent, width: `${__pct}%` }]} /></View></View>); })()}
</View>
<View style={[__ae_styles.card, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.border, padding: (("elevated" as string)) === "list" ? 0 : 16 }, (("elevated" as string)) === "elevated" && __ae_styles.cardElevated, (("elevated" as string)) === "item" && __ae_styles.cardItem, (("elevated" as string)) === "list" && __ae_styles.cardList]}>
<View style={[__ae_styles.col, { gap: 10, padding: 0 }]}>
<Text style={[__ae_styles.text, { color: (true) ? __ae_palette.muted : __ae_palette.text }, (false) && __ae_styles.strike]}>{"Nueva tarea"}</Text>
<View style={[isCompact && (("stack" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 8, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("between" as string) === "between" ? "space-between" : ("between" as string) === "end" ? "flex-end" : ("between" as string) === "center" ? "center" : "flex-start"), flexWrap: (("stack" as string)) === "keep" ? "nowrap" : "wrap" }]}>
<TextInput ref={(el: any) => { const id = "new-title"; if (id) focusRefs.current[String(id)] = el; }} style={[__ae_styles.input, (true) && { flex: 1 }, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, color: __ae_palette.text }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} value={String(snap.new_title)} onChangeText={(v: string) => { state.new_title = v; __ae_sync(); }} placeholder={"Escribe una nueva tarea..."} placeholderTextColor={__ae_palette.muted} accessibilityLabel={"Título de nueva tarea"} secureTextEntry={(("text" as string)) === "password"} keyboardType={(("text" as string)) === "email" ? "email-address" : (("text" as string)) === "number" ? "numeric" : (("text" as string)) === "tel" ? "phone-pad" : (("text" as string)) === "url" ? "url" : "default"} autoCapitalize={((("text" as string)) === "email" || (("text" as string)) === "password" || (("text" as string)) === "url") ? "none" : "sentences"} editable={!Boolean((snap.busy || derived_is_editing()))} onSubmitEditing={submit_create} />
<AetherSelect triggerRef={(el: any) => { const id = "new-priority"; if (id) focusRefs.current[String(id)] = el; }} value={snap.new_priority} options={["Alta", "Media", "Baja"]} onChange={(v: string) => { state.new_priority = v; __ae_sync(); }} label={"Prioridad"} disabled={Boolean((snap.busy || derived_is_editing()))} theme={__ae_palette} />
<AetherSelect triggerRef={(el: any) => { const id = "new-category"; if (id) focusRefs.current[String(id)] = el; }} value={snap.new_category} options={["Sin categoría", "Trabajo", "Personal", "Estudio"]} onChange={(v: string) => { state.new_category = v; __ae_sync(); }} label={"Categoría"} disabled={Boolean((snap.busy || derived_is_editing()))} theme={__ae_palette} />
<Pressable ref={(el: any) => { const id = "add-btn"; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("primary" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("primary" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(submit_create)}><Text style={[__ae_styles.btnText, { color: ((false) || (("primary" as string)) === "primary") ? __ae_palette.onAccent : (("primary" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Agregar"}</Text></Pressable>
</View>
{(!__ae_eq(snap.create_error, "")) ? (
<>
<View style={[__ae_styles.banner, { backgroundColor: (("error" as string)) === "error" ? __ae_palette.badges.danger.bg : __ae_palette.badges.accent.bg, borderColor: __ae_palette.border }]}>
<Text accessibilityLiveRegion="polite" style={[__ae_styles.bannerText, { color: (("error" as string)) === "error" ? __ae_palette.badges.danger.fg : __ae_palette.badges.accent.fg }]}>{snap.create_error}</Text>
<View style={__ae_styles.row}>
{snap.create_can_retry ? (
<>
<Pressable accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean(snap.busy) }} disabled={Boolean(snap.busy)} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("secondary" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("secondary" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, (snap.busy) && __ae_styles.disabled]} onPress={__ae_buttonPress(retry_create)}><Text style={[__ae_styles.btnText, { color: ((false) || (("secondary" as string)) === "primary") ? __ae_palette.onAccent : (("secondary" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Reintentar"}</Text></Pressable>
</>
) : null}
</View>
</View>
</>
) : null}
</View>
</View>
<View style={[__ae_styles.col, { gap: 10, padding: 0 }]}>
<View style={[isCompact && (("wrap" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 8, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("between" as string) === "between" ? "space-between" : ("between" as string) === "end" ? "flex-end" : ("between" as string) === "center" ? "center" : "flex-start"), flexWrap: (("wrap" as string)) === "keep" ? "nowrap" : "wrap" }]}>
<View style={[isCompact && (("wrap" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 6, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("start" as string) === "between" ? "space-between" : ("start" as string) === "end" ? "flex-end" : ("start" as string) === "center" ? "center" : "flex-start"), flexWrap: (("wrap" as string)) === "keep" ? "nowrap" : "wrap" }]}>
<Pressable ref={(el: any) => { const id = "filter-Todas"; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(__ae_eq(snap.status_filter, "Todas")), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((__ae_eq(snap.status_filter, "Todas")) || (("ghost" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("ghost" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(async () => ((await set_status_filter("Todas"))))}><Text style={[__ae_styles.btnText, { color: ((__ae_eq(snap.status_filter, "Todas")) || (("ghost" as string)) === "primary") ? __ae_palette.onAccent : (("ghost" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Todas"}</Text></Pressable>
<Pressable ref={(el: any) => { const id = "filter-Pendientes"; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(__ae_eq(snap.status_filter, "Pendientes")), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((__ae_eq(snap.status_filter, "Pendientes")) || (("ghost" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("ghost" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(async () => ((await set_status_filter("Pendientes"))))}><Text style={[__ae_styles.btnText, { color: ((__ae_eq(snap.status_filter, "Pendientes")) || (("ghost" as string)) === "primary") ? __ae_palette.onAccent : (("ghost" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Pendientes"}</Text></Pressable>
<Pressable ref={(el: any) => { const id = "filter-Completadas"; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(__ae_eq(snap.status_filter, "Completadas")), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((__ae_eq(snap.status_filter, "Completadas")) || (("ghost" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("ghost" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(async () => ((await set_status_filter("Completadas"))))}><Text style={[__ae_styles.btnText, { color: ((__ae_eq(snap.status_filter, "Completadas")) || (("ghost" as string)) === "primary") ? __ae_palette.onAccent : (("ghost" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Completadas"}</Text></Pressable>
<Pressable ref={(el: any) => { const id = "filter-Archivadas"; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(__ae_eq(snap.status_filter, "Archivadas")), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((__ae_eq(snap.status_filter, "Archivadas")) || (("ghost" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("ghost" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(async () => ((await set_status_filter("Archivadas"))))}><Text style={[__ae_styles.btnText, { color: ((__ae_eq(snap.status_filter, "Archivadas")) || (("ghost" as string)) === "primary") ? __ae_palette.onAccent : (("ghost" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Archivadas"}</Text></Pressable>
</View>
<View style={[isCompact && (("wrap" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 8, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("start" as string) === "between" ? "space-between" : ("start" as string) === "end" ? "flex-end" : ("start" as string) === "center" ? "center" : "flex-start"), flexWrap: (("wrap" as string)) === "keep" ? "nowrap" : "wrap" }]}>
<AetherSelect triggerRef={(el: any) => { const id = "filter-category"; if (id) focusRefs.current[String(id)] = el; }} value={snap.category_filter} options={["Todas las categorías", "Sin categoría", "Trabajo", "Personal", "Estudio"]} onChange={(v: string) => { state.category_filter = v; __ae_sync(); }} label={"Filtrar por categoría"} disabled={Boolean((snap.busy || derived_is_editing()))} theme={__ae_palette} />
<AetherSelect triggerRef={(el: any) => { const id = "sort-order"; if (id) focusRefs.current[String(id)] = el; }} value={snap.sort_order} options={["Más recientes", "Prioridad"]} onChange={(v: string) => { state.sort_order = v; __ae_sync(); }} label={"Ordenar tareas"} disabled={Boolean((snap.busy || derived_is_editing()))} theme={__ae_palette} />
<TextInput ref={(el: any) => { const id = "search-input"; if (id) focusRefs.current[String(id)] = el; }} style={[__ae_styles.input, (true) && { flex: 1 }, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, color: __ae_palette.text }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} value={String(snap.search_query)} onChangeText={(v: string) => { state.search_query = v; __ae_sync(); }} placeholder={"Buscar..."} placeholderTextColor={__ae_palette.muted} accessibilityLabel={"Buscar tareas"} secureTextEntry={(("text" as string)) === "password"} keyboardType={(("text" as string)) === "email" ? "email-address" : (("text" as string)) === "number" ? "numeric" : (("text" as string)) === "tel" ? "phone-pad" : (("text" as string)) === "url" ? "url" : "default"} autoCapitalize={((("text" as string)) === "email" || (("text" as string)) === "password" || (("text" as string)) === "url") ? "none" : "sentences"} editable={!Boolean((snap.busy || derived_is_editing()))} onSubmitEditing={undefined} />
</View>
</View>
</View>
{(!__ae_eq(snap.load_error, "")) ? (
<>
<View style={[__ae_styles.banner, { backgroundColor: (("error" as string)) === "error" ? __ae_palette.badges.danger.bg : __ae_palette.badges.accent.bg, borderColor: __ae_palette.border }]}>
<Text accessibilityLiveRegion="polite" style={[__ae_styles.bannerText, { color: (("error" as string)) === "error" ? __ae_palette.badges.danger.fg : __ae_palette.badges.accent.fg }]}>{snap.load_error}</Text>
<View style={__ae_styles.row}>
<Pressable accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean(snap.busy) }} disabled={Boolean(snap.busy)} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("secondary" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("secondary" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, (snap.busy) && __ae_styles.disabled]} onPress={__ae_buttonPress(refresh_list)}><Text style={[__ae_styles.btnText, { color: ((false) || (("secondary" as string)) === "primary") ? __ae_palette.onAccent : (("secondary" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Reintentar"}</Text></Pressable>
</View>
</View>
</>
) : null}
{((!__ae_eq(snap.row_error, "")) && (__ae_eq(snap.row_error_id, "") || (!derived_visible_items().some((t) => (__ae_eq(t.id, state.row_error_id)))))) ? (
<>
<View style={[__ae_styles.banner, { backgroundColor: (("error" as string)) === "error" ? __ae_palette.badges.danger.bg : __ae_palette.badges.accent.bg, borderColor: __ae_palette.border }]}>
<Text accessibilityLiveRegion="polite" style={[__ae_styles.bannerText, { color: (("error" as string)) === "error" ? __ae_palette.badges.danger.fg : __ae_palette.badges.accent.fg }]}>{snap.row_error}</Text>
</View>
</>
) : null}
{(!__ae_eq(snap.undo_id, "")) ? (
<>
<View style={[__ae_styles.banner, { backgroundColor: (("info" as string)) === "error" ? __ae_palette.badges.danger.bg : __ae_palette.badges.accent.bg, borderColor: __ae_palette.border }]}>
<Text accessibilityLiveRegion="polite" style={[__ae_styles.bannerText, { color: (("info" as string)) === "error" ? __ae_palette.badges.danger.fg : __ae_palette.badges.accent.fg }]}>{"Tarea archivada"}</Text>
<View style={__ae_styles.row}>
<Pressable ref={(el: any) => { const id = "undo-archive"; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("secondary" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("secondary" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(undo_archive)}><Text style={[__ae_styles.btnText, { color: ((false) || (("secondary" as string)) === "primary") ? __ae_palette.onAccent : (("secondary" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Deshacer"}</Text></Pressable>
<Pressable accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("ghost" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("ghost" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(dismiss_undo)}><Text style={[__ae_styles.btnText, { color: ((false) || (("ghost" as string)) === "primary") ? __ae_palette.onAccent : (("ghost" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Descartar"}</Text></Pressable>
</View>
</View>
</>
) : null}
{(((!snap.loaded) && __ae_eq(len(snap.todos), 0)) && __ae_eq(snap.load_error, "")) ? (
<>
<View style={[__ae_styles.empty, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.border }]}>
<Text style={[__ae_styles.text, { color: __ae_palette.text, fontWeight: "700", flex: 0 }]}>{"Cargando tareas…"}</Text>
<Text style={[__ae_styles.subheading, { color: __ae_palette.muted }, __ae_palette === OCEAN_THEME && __ae_styles.oceanSubtitle]}>{"Conectando con el servidor"}</Text>
</View>
</>
) : (
<>
{__ae_eq(len(derived_visible_items()), 0) ? (
<>
{derived_has_search_or_category() ? (
<>
<View style={[__ae_styles.empty, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.border }]}>
<Text style={[__ae_styles.text, { color: __ae_palette.text, fontWeight: "700", flex: 0 }]}>{"No hay coincidencias"}</Text>
<Text style={[__ae_styles.subheading, { color: __ae_palette.muted }, __ae_palette === OCEAN_THEME && __ae_styles.oceanSubtitle]}>{"Ninguna tarea coincide con tu búsqueda o categoría actual"}</Text>
<Pressable accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("secondary" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("secondary" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(clear_search_and_category)}><Text style={[__ae_styles.btnText, { color: ((false) || (("secondary" as string)) === "primary") ? __ae_palette.onAccent : (("secondary" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Limpiar búsqueda y categoría"}</Text></Pressable>
</View>
</>
) : (
<>
{__ae_eq(snap.status_filter, "Archivadas") ? (
<>
<View style={[__ae_styles.empty, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.border }]}>
<Text style={[__ae_styles.text, { color: __ae_palette.text, fontWeight: "700", flex: 0 }]}>{"No hay tareas archivadas"}</Text>
<Text style={[__ae_styles.subheading, { color: __ae_palette.muted }, __ae_palette === OCEAN_THEME && __ae_styles.oceanSubtitle]}>{"Las tareas que archives aparecerán aquí para restaurarlas"}</Text>
</View>
</>
) : (
<>
{__ae_eq(snap.status_filter, "Completadas") ? (
<>
<View style={[__ae_styles.empty, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.border }]}>
<Text style={[__ae_styles.text, { color: __ae_palette.text, fontWeight: "700", flex: 0 }]}>{"No hay tareas completadas"}</Text>
<Text style={[__ae_styles.subheading, { color: __ae_palette.muted }, __ae_palette === OCEAN_THEME && __ae_styles.oceanSubtitle]}>{"Marca una casilla para completar tu primera tarea"}</Text>
</View>
</>
) : (
<>
{(__ae_eq(snap.status_filter, "Pendientes") && (len(snap.todos) > 0)) ? (
<>
<View style={[__ae_styles.empty, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.border }]}>
<Text style={[__ae_styles.text, { color: __ae_palette.text, fontWeight: "700", flex: 0 }]}>{"No hay tareas pendientes"}</Text>
<Text style={[__ae_styles.subheading, { color: __ae_palette.muted }, __ae_palette === OCEAN_THEME && __ae_styles.oceanSubtitle]}>{"Todas tus tareas activas están completadas"}</Text>
</View>
</>
) : (
<>
<View style={[__ae_styles.empty, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.border }]}>
<Text style={[__ae_styles.text, { color: __ae_palette.text, fontWeight: "700", flex: 0 }]}>{"Sin tareas"}</Text>
<Text style={[__ae_styles.subheading, { color: __ae_palette.muted }, __ae_palette === OCEAN_THEME && __ae_styles.oceanSubtitle]}>{"Agrega una tarea para empezar"}</Text>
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
<View style={[__ae_styles.card, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.border, padding: (("list" as string)) === "list" ? 0 : 0 }, (("list" as string)) === "elevated" && __ae_styles.cardElevated, (("list" as string)) === "item" && __ae_styles.cardItem, (("list" as string)) === "list" && __ae_styles.cardList]}>
{(derived_visible_items()).map((todo: any, __i: number) => (
<View key={todo.id ?? __i}>
<View key={String(todo.id)} style={[__ae_styles.card, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.border, padding: (("item" as string)) === "list" ? 0 : 14 }, (("item" as string)) === "elevated" && __ae_styles.cardElevated, (("item" as string)) === "item" && __ae_styles.cardItem, (("item" as string)) === "list" && __ae_styles.cardList]}>
{__ae_eq(snap.editing_id, todo.id) ? (
<>
<View style={[__ae_styles.col, { gap: 10, padding: 0 }]}>
<View style={[isCompact && (("stack" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 8, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("between" as string) === "between" ? "space-between" : ("between" as string) === "end" ? "flex-end" : ("between" as string) === "center" ? "center" : "flex-start"), flexWrap: (("stack" as string)) === "keep" ? "nowrap" : "wrap" }]}>
<TextInput ref={(el: any) => { const id = "edit-title"; if (id) focusRefs.current[String(id)] = el; }} style={[__ae_styles.input, (true) && { flex: 1 }, { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, color: __ae_palette.text }, (snap.busy) && __ae_styles.disabled]} value={String(snap.edit_title)} onChangeText={(v: string) => { state.edit_title = v; __ae_sync(); }} placeholder={"Título de la tarea"} placeholderTextColor={__ae_palette.muted} accessibilityLabel={"Editar título"} secureTextEntry={(("text" as string)) === "password"} keyboardType={(("text" as string)) === "email" ? "email-address" : (("text" as string)) === "number" ? "numeric" : (("text" as string)) === "tel" ? "phone-pad" : (("text" as string)) === "url" ? "url" : "default"} autoCapitalize={((("text" as string)) === "email" || (("text" as string)) === "password" || (("text" as string)) === "url") ? "none" : "sentences"} editable={!Boolean(snap.busy)} onSubmitEditing={save_edit} />
<AetherSelect value={snap.edit_priority} options={["Alta", "Media", "Baja"]} onChange={(v: string) => { state.edit_priority = v; __ae_sync(); }} label={"Editar prioridad"} disabled={Boolean(snap.busy)} theme={__ae_palette} />
<AetherSelect value={snap.edit_category} options={["Sin categoría", "Trabajo", "Personal", "Estudio"]} onChange={(v: string) => { state.edit_category = v; __ae_sync(); }} label={"Editar categoría"} disabled={Boolean(snap.busy)} theme={__ae_palette} />
</View>
{(!__ae_eq(snap.edit_error, "")) ? (
<>
<View style={[__ae_styles.banner, { backgroundColor: (("error" as string)) === "error" ? __ae_palette.badges.danger.bg : __ae_palette.badges.accent.bg, borderColor: __ae_palette.border }]}>
<Text accessibilityLiveRegion="polite" style={[__ae_styles.bannerText, { color: (("error" as string)) === "error" ? __ae_palette.badges.danger.fg : __ae_palette.badges.accent.fg }]}>{snap.edit_error}</Text>
</View>
</>
) : null}
<View style={[isCompact && (("wrap" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 8, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("end" as string) === "between" ? "space-between" : ("end" as string) === "end" ? "flex-end" : ("end" as string) === "center" ? "center" : "flex-start"), flexWrap: (("wrap" as string)) === "keep" ? "nowrap" : "wrap" }]}>
<Pressable accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean(snap.busy) }} disabled={Boolean(snap.busy)} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("primary" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("primary" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, (snap.busy) && __ae_styles.disabled]} onPress={__ae_buttonPress(save_edit)}><Text style={[__ae_styles.btnText, { color: ((false) || (("primary" as string)) === "primary") ? __ae_palette.onAccent : (("primary" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Guardar"}</Text></Pressable>
<Pressable accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean(snap.busy) }} disabled={Boolean(snap.busy)} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("secondary" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("secondary" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, (snap.busy) && __ae_styles.disabled]} onPress={__ae_buttonPress(cancel_edit)}><Text style={[__ae_styles.btnText, { color: ((false) || (("secondary" as string)) === "primary") ? __ae_palette.onAccent : (("secondary" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Cancelar"}</Text></Pressable>
</View>
</View>
</>
) : (
<>
<View style={[__ae_styles.col, { gap: 8, padding: 0 }]}>
<View style={[isCompact && (("wrap" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 12, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("between" as string) === "between" ? "space-between" : ("between" as string) === "end" ? "flex-end" : ("between" as string) === "center" ? "center" : "flex-start"), flexWrap: (("wrap" as string)) === "keep" ? "nowrap" : "wrap" }]}>
<View style={[isCompact && (("keep" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 12, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("start" as string) === "between" ? "space-between" : ("start" as string) === "end" ? "flex-end" : ("start" as string) === "center" ? "center" : "flex-start"), flexWrap: (("keep" as string)) === "keep" ? "nowrap" : "wrap" }]}>
{(!todo.archived) ? (
<>
<Switch ref={(el: any) => { const id = `check-${todo.id}`; if (id) focusRefs.current[String(id)] = el; }} accessibilityLabel={`Completar ${todo.title}`} disabled={Boolean((snap.busy || derived_is_editing()))} value={Boolean(todo.done)} onValueChange={(v: boolean) => (async (checked) => ((await change_done(todo.id, checked))))(v)} trackColor={{ false: __ae_palette.borderStrong, true: __ae_palette.accent }} />
</>
) : null}
<View style={[__ae_styles.col, { gap: 4, padding: 0 }]}>
<Text style={[__ae_styles.text, { color: (false) ? __ae_palette.muted : __ae_palette.text }, (todo.done) && __ae_styles.strike]}>{todo.title}</Text>
<View style={[isCompact && (("wrap" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 6, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("start" as string) === "between" ? "space-between" : ("start" as string) === "end" ? "flex-end" : ("start" as string) === "center" ? "center" : "flex-start"), flexWrap: (("wrap" as string)) === "keep" ? "nowrap" : "wrap" }]}>
{((todo.pinned && (!todo.done)) && (!todo.archived)) ? (
<>
<View style={[__ae_styles.badge, { backgroundColor: (__ae_palette.badges[("accent" as string)] || __ae_palette.badges.neutral).bg }]}><Text style={[__ae_styles.badgeText, { color: (__ae_palette.badges[("accent" as string)] || __ae_palette.badges.neutral).fg }]}>{"Fijada"}</Text></View>
</>
) : null}
<View style={[__ae_styles.badge, { backgroundColor: (__ae_palette.badges[(priority_tone(todo.priority) as string)] || __ae_palette.badges.neutral).bg }]}><Text style={[__ae_styles.badgeText, { color: (__ae_palette.badges[(priority_tone(todo.priority) as string)] || __ae_palette.badges.neutral).fg }]}>{todo.priority}</Text></View>
<View style={[__ae_styles.badge, { backgroundColor: (__ae_palette.badges[("neutral" as string)] || __ae_palette.badges.neutral).bg }]}><Text style={[__ae_styles.badgeText, { color: (__ae_palette.badges[("neutral" as string)] || __ae_palette.badges.neutral).fg }]}>{todo.category}</Text></View>
</View>
</View>
</View>
<View style={[isCompact && (("wrap" as string)) === "stack" ? __ae_styles.col : __ae_styles.row, { gap: 4, alignItems: (("center" as string) === "start" ? "flex-start" : ("center" as string) === "end" ? "flex-end" : ("center" as string) === "stretch" ? "stretch" : "center"), justifyContent: (("end" as string) === "between" ? "space-between" : ("end" as string) === "end" ? "flex-end" : ("end" as string) === "center" ? "center" : "flex-start"), flexWrap: (("wrap" as string)) === "keep" ? "nowrap" : "wrap" }]}>
{todo.archived ? (
<>
<Pressable ref={(el: any) => { const id = `restore-${todo.id}`; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("ghost" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("ghost" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(async () => ((await restore_todo(todo.id))))}><Text style={[__ae_styles.btnText, { color: ((false) || (("ghost" as string)) === "primary") ? __ae_palette.onAccent : (("ghost" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Restaurar"}</Text></Pressable>
</>
) : (
<>
{(!todo.done) ? (
<>
{todo.pinned ? (
<>
<Pressable ref={(el: any) => { const id = `pin-${todo.id}`; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("ghost" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("ghost" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(async () => ((await toggle_pin(todo))))}><Text style={[__ae_styles.btnText, { color: ((false) || (("ghost" as string)) === "primary") ? __ae_palette.onAccent : (("ghost" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Desfijar"}</Text></Pressable>
</>
) : (
<>
<Pressable ref={(el: any) => { const id = `pin-${todo.id}`; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("ghost" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("ghost" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(async () => ((await toggle_pin(todo))))}><Text style={[__ae_styles.btnText, { color: ((false) || (("ghost" as string)) === "primary") ? __ae_palette.onAccent : (("ghost" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Fijar"}</Text></Pressable>
</>
)}
</>
) : null}
<Pressable ref={(el: any) => { const id = `edit-${todo.id}`; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("ghost" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("ghost" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(async () => ((await start_edit(todo))))}><Text style={[__ae_styles.btnText, { color: ((false) || (("ghost" as string)) === "primary") ? __ae_palette.onAccent : (("ghost" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Editar"}</Text></Pressable>
<Pressable ref={(el: any) => { const id = `archive-${todo.id}`; if (id) focusRefs.current[String(id)] = el; }} accessibilityRole="button" accessibilityState={{ selected: Boolean(false), disabled: Boolean((snap.busy || derived_is_editing())) }} disabled={Boolean((snap.busy || derived_is_editing()))} style={[__ae_styles.btn, __ae_palette === OCEAN_THEME && __ae_styles.oceanPill, ((false) || (("ghost" as string)) === "primary") ? { backgroundColor: __ae_palette.accent } : (("ghost" as string)) === "secondary" ? { backgroundColor: __ae_palette.surface, borderColor: __ae_palette.borderStrong, borderWidth: 1 } : { backgroundColor: "transparent" }, ((snap.busy || derived_is_editing())) && __ae_styles.disabled]} onPress={__ae_buttonPress(async () => ((await archive_todo(todo.id))))}><Text style={[__ae_styles.btnText, { color: ((false) || (("ghost" as string)) === "primary") ? __ae_palette.onAccent : (("ghost" as string)) === "danger" ? __ae_palette.danger : __ae_palette.text }]}>{"Archivar"}</Text></Pressable>
</>
)}
</View>
</View>
{((!__ae_eq(snap.row_error, "")) && __ae_eq(snap.row_error_id, todo.id)) ? (
<>
<View style={[__ae_styles.banner, { backgroundColor: (("error" as string)) === "error" ? __ae_palette.badges.danger.bg : __ae_palette.badges.accent.bg, borderColor: __ae_palette.border }]}>
<Text accessibilityLiveRegion="polite" style={[__ae_styles.bannerText, { color: (("error" as string)) === "error" ? __ae_palette.badges.danger.fg : __ae_palette.badges.accent.fg }]}>{snap.row_error}</Text>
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
</__ae_Screen>
);
}
const FOCUS_THEME = {
onAccent: "#FFFFFF",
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
onAccent: "#FFFFFF",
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
const OCEAN_THEME = {
...DARK_THEME, bg: "#081526", surface: "#193B50", surface2: "#0F2338",
border: "#233B50", text: "#F2FAFF", muted: "#A6BBD0", accent: "#76EAD1",
onAccent: "#082135", accentSoft: "#193B50"
};
function __ae_sheet(t?: __ae_Tokens) {
const family = __ae_family(t?.font);
const type = family ? { fontFamily: family } : {};
return StyleSheet.create({
oceanScroll: { flexGrow: 1, justifyContent: "center", alignSelf: "center", width: "100%", maxWidth: 672 },
oceanTitle: { ...type, fontSize: 36, letterSpacing: -1.4, fontWeight: "800" },
oceanSubtitle: { ...type, fontSize: 11, fontWeight: "700", color: "#76EAD1" },
oceanPill: { borderRadius: 30, paddingHorizontal: 18 },
oceanTab: { flex: 1, alignItems: "center", justifyContent: "center", minHeight: 42, borderRadius: 12 },
page: { flex: 1 },
scroll: { padding: 20, gap: 14 },
col: { flexDirection: "column", gap: t?.spacing ?? 12 },
row: { flexDirection: "row", alignItems: "center", gap: 10, flexWrap: "wrap" },
card: { borderWidth: 1, borderRadius: t?.radius ?? 12, padding: 14 },
cardElevated: { shadowColor: "#172721", shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
cardList: { overflow: "hidden" },
cardItem: { borderWidth: 0, borderBottomWidth: 1, borderRadius: 0 },
dot: { width: 8, height: 8, borderRadius: 999 },
heading: { ...type, fontSize: 28, fontWeight: "700" },
subheading: { ...type, fontSize: 13 },
text: { ...type, fontSize: t?.fontSize ?? 16, flex: 1 },
strike: { textDecorationLine: "line-through" },
badge: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
badgeText: { ...type, fontSize: 13, fontWeight: "600" },
stat: { flex: 1, borderWidth: 1, borderRadius: t?.radius ?? 12, padding: 12 },
statValue: { ...type, fontSize: 22, fontWeight: "700" },
statLabel: { ...type, fontSize: 13 },
progressTrack: { height: 8, borderRadius: 999, overflow: "hidden", width: "100%" },
progressFill: { height: 8, borderRadius: 999 },
empty: { padding: 24, alignItems: "center", borderWidth: 1, borderRadius: t?.radius ?? 12, gap: 6 },
divider: { height: 1, width: "100%" },
input: { ...type, minHeight: 44, borderWidth: 1, borderRadius: t?.radius ?? 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: t?.fontSize ?? 15 },
selectBtn: { minHeight: 44, borderWidth: 1, borderRadius: t?.radius ?? 10, paddingHorizontal: 12, justifyContent: "center" },
selectText: { ...type, fontSize: t?.fontSize ?? 14, fontWeight: "500" },
btn: { minHeight: 44, borderRadius: t?.radius ?? 10, paddingHorizontal: 14, justifyContent: "center", alignItems: "center" },
btnText: { ...type, fontWeight: "600", fontSize: 14 },
image: { width: "100%", borderRadius: t?.radius ?? 10 },
price: { ...type, fontWeight: "700" },
disabled: { opacity: 0.5 },
banner: { borderWidth: 1, borderRadius: t?.radius ?? 12, padding: 12, gap: 8 },
bannerText: { ...type, fontSize: 14, fontWeight: "500" },
modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", padding: 24 },
modalSheet: { borderWidth: 1, borderRadius: t?.radius ?? 14, padding: 16, gap: 8 },
modalTitle: { ...type, fontSize: 15, fontWeight: "700", marginBottom: 4 },
modalOption: { minHeight: 44, borderRadius: 10, paddingHorizontal: 12, justifyContent: "center" },
modalOptionText: { ...type, fontSize: 15, fontWeight: "500" },
modalCloseBtn: { width: 34, height: 34, borderRadius: 10, alignItems: "center", justifyContent: "center" },
specRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8, borderBottomWidth: 1, gap: 10 },
specLabel: { ...type, fontSize: 12, fontWeight: "600", textTransform: "uppercase" },
specValue: { ...type, fontSize: 14, fontWeight: "600", flexShrink: 1, textAlign: "right" },
splashOverlay: { flex: 1, backgroundColor: "#0D1915", justifyContent: "center", alignItems: "center", padding: 28, gap: 12 },
splashMark: { ...type, fontSize: 36, color: "#6EE7B7" },
splashBadge: { ...type, fontSize: 11, fontWeight: "700", letterSpacing: 1.5, color: "#A7F3D0", textTransform: "uppercase" },
splashTitle: { ...type, fontSize: 32, fontWeight: "700", color: "#F8FAF7", textAlign: "center" },
splashSub: { ...type, fontSize: 15, color: "rgba(245,246,241,0.75)", textAlign: "center" },
link: { minHeight: 44, justifyContent: "center", paddingVertical: 4 },
linkBtn: { minHeight: 40, borderWidth: 1, borderRadius: t?.radius ?? 10, paddingHorizontal: 14, justifyContent: "center", alignItems: "center" },
linkText: { ...type, fontSize: 14, fontWeight: "600" },
textarea: { ...type, minHeight: 88, borderWidth: 1, borderRadius: t?.radius ?? 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: t?.fontSize ?? 15 },
spinnerRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 6 },
toastBanner: { position: "absolute", left: 20, right: 20, bottom: 24, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 4 },
toastText: { ...type, fontSize: 14, fontWeight: "600", textAlign: "center" },
tabs: { flexDirection: "row", flexWrap: "wrap", gap: 4, padding: 4, borderRadius: 12, borderWidth: 1 },
tab: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 9 },
tabText: { ...type, fontSize: 14, fontWeight: "600" },
avatar: { alignItems: "center", justifyContent: "center", borderWidth: 1, overflow: "hidden" },
avatarText: { fontWeight: "700" },
tableWrap: { borderWidth: 1, borderRadius: 12, overflow: "hidden", width: "100%" },
tableHeader: { flexDirection: "row", borderBottomWidth: 1, paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
tableHeadCell: { ...type, flex: 1, fontSize: 11, fontWeight: "700", textTransform: "uppercase" },
tableRow: { flexDirection: "row", borderBottomWidth: 1, paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
tableCell: { ...type, flex: 1, fontSize: 14 },
tableEmpty: { ...type, padding: 20, textAlign: "center", fontSize: 14 },
codeBlock: { backgroundColor: "#060912", borderRadius: 12, borderWidth: 1, borderColor: "#1E293B", overflow: "hidden", width: "100%" },
codeBlockHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 12, paddingVertical: 8, backgroundColor: "#0F172A", borderBottomWidth: 1, borderBottomColor: "#1E293B" },
codeBlockTitle: { ...type, fontSize: 12, fontWeight: "600", color: "#94A3B8" },
codeBlockCopy: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, backgroundColor: "rgba(99,102,241,0.2)" },
codeBlockCopyText: { ...type, fontSize: 11, fontWeight: "700", color: "#C7D2FE" },
codeBlockText: { padding: 14, fontFamily: "Menlo", fontSize: 12.5, lineHeight: 20, color: "#E2E8F0" },
fileUpload: { paddingVertical: 11, paddingHorizontal: 14, borderRadius: t?.radius ?? 10, borderWidth: 1.5, borderStyle: "dashed", borderColor: t?.accent ?? "#6366F1", backgroundColor: t?.surface ?? "rgba(99,102,241,0.12)", alignItems: "center" },
fileUploadText: { ...type, fontSize: 13.5, fontWeight: "700", color: t?.accent ?? "#6366F1" },
chartBox: { borderRadius: t?.radius ?? 12, borderWidth: 1, padding: 14, gap: 10, width: "100%" },
chartTitle: { ...type, fontSize: 13.5, fontWeight: "700" },
chartBars: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-around", height: 120, gap: 8 },
chartCol: { flex: 1, alignItems: "center", gap: 4 },
chartBar: { width: "68%", borderRadius: 5 },
chartVal: { ...type, fontSize: 10 },
chartLbl: { ...type, fontSize: 10.5 },
accordion: { borderRadius: t?.radius ?? 10, borderWidth: 1, padding: 12, gap: 8, width: "100%" },
accordionTitle: { ...type, fontSize: 14, fontWeight: "700" },
accordionBody: { gap: 8 },
});
}
const __ae_baseStyles = __ae_sheet();
type __ae_Tokens = {
bg: string; surface: string; surface2: string; text: string; muted: string;
accent: string; onAccent: string; border: string; borderStrong: string; dark: boolean;
font: string; fontSize: number; titleSize: number; radius: number; spacing: number;
motion: { effect?: string; duration?: number };
};
function __ae_family(name?: string) {
if (!name || name === "system") return undefined;
if (name === "serif") return Platform.OS === "ios" ? "Georgia" : "serif";
if (name === "mono") return Platform.OS === "ios" ? "Menlo" : "monospace";
return name;
}
type __ae_Theme = typeof DARK_THEME & Partial<__ae_Tokens> & { sheet?: typeof __ae_baseStyles };
function __ae_design(values: __ae_Tokens): __ae_Theme {
const base = values.dark ? DARK_THEME : FOCUS_THEME;
const accent = { bg: values.accent, fg: values.onAccent };
return {
...base, ...values, sheet: __ae_sheet(values),
accentSoft: values.surface2,
badges: { ...base.badges, accent, neutral: { bg: values.surface2, fg: values.muted } },
};
}
function __ae_theme(name: string): __ae_Theme {
if (name === "ocean") return OCEAN_THEME;
if (name === "focus" || name === "store") return FOCUS_THEME;
return __ae_themes.get(name) ?? DARK_THEME;
}
function __ae_Screen({ theme, toastMsg, setToastMsg, children }: React.PropsWithChildren<{
theme: __ae_Theme; toastMsg: string; setToastMsg: (message: string) => void;
}>) {
const styles = theme.sheet ?? __ae_baseStyles;
const dark = theme.dark ?? (theme !== FOCUS_THEME);
return (
<SafeAreaProvider initialMetrics={initialWindowMetrics}>
<SafeAreaView style={[styles.page, { backgroundColor: theme.bg }]}>
<NativeStatusBar backgroundColor={theme.bg} barStyle={dark ? "light-content" : "dark-content"} />
<ScrollView contentContainerStyle={[styles.scroll, theme === OCEAN_THEME && styles.oceanScroll]}
automaticallyAdjustKeyboardInsets keyboardDismissMode="on-drag" keyboardShouldPersistTaps="handled">
{children}
</ScrollView>
{toastMsg ? <Pressable accessibilityRole="alert" onPress={() => setToastMsg("")}
style={[styles.toastBanner, { backgroundColor: theme.text }]}>
<Text style={[styles.toastText, { color: theme.bg }]}>{toastMsg}</Text>
</Pressable> : null}
</SafeAreaView>
</SafeAreaProvider>
);
}
const __ae_themes = new Map<string, __ae_Theme>([
]);
