<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/bujosa/onza/main/brand/onza-dark.svg">
  <img src="https://raw.githubusercontent.com/bujosa/onza/main/brand/onza.svg" alt="Onza" width="220">
</picture>

# Onza Todo

**A complete Full-Stack Todo App (Native Single Binary, Node/Bun Server, Reactive Web SPA, and React Native Mobile) compiled from one `.oz` file.**

[![Built with Onza](https://img.shields.io/badge/built%20with-Onza-F59E0B?style=flat-square)](https://github.com/bujosa/onza)
[![Native Binary](https://img.shields.io/badge/native%20C11-117%20KB%20single%20binary-ef4444?style=flat-square)](todo.oz)
[![Backend](https://img.shields.io/badge/backend-Node%20%2F%20Bun%20%2F%20C11-10b981?style=flat-square)](generated/server/server.mjs)
[![Web](https://img.shields.io/badge/web-Reactive%20DOM-0ea5e9?style=flat-square)](generated/web/app.js)
[![Mobile](https://img.shields.io/badge/mobile-React%20Native%20%2F%20Expo-8b5cf6?style=flat-square)](generated/mobile/App.tsx)
[![Zero Dependencies](https://img.shields.io/badge/runtime%20deps-0-f59e0b?style=flat-square)](package.json)

[Onza Compiler (`bujosa/onza`)](https://github.com/bujosa/onza) · [Documentation (`bujosa/onza-docs`)](https://github.com/bujosa/onza-docs)

</div>

---

## Highlights

- **Single Source of Truth (`todo.oz`)** — Shared `model Todo`, backend `service Todos`, reactive `view TodoApp`, `route`, and 10 inline `test` blocks (R1–R10) in one file.
- **Compiles to ONE ~182 KB Native Binary (`--target c`)** — Embeds the minified Web SPA (`index.html`, `app.js`, `styles.css` with `ETag`/`304`), Typed RPC, OpenAPI 3.1, and lock-free SQLite WAL with zero Node/Bun required.
- **Zero-Glue Typed RPC** — Web and Mobile call `Todos.list()`, `Todos.create(...)`, `Todos.edit(...)`, `Todos.set_done(...)`, `Todos.set_pinned(...)`, and `Todos.set_archived(...)` directly without REST boilerplate.
- **Full Task Workflow** — Inline editing, pinning, archiving with one-click Undo, priorities (`High` / `Medium` / `Low`), categories (`Work` / `Personal` / `Study`), search, progress bar, and idempotent retry handling.
- **Zero Runtime Dependencies** — Ship as a standalone native C11 binary or run directly on Node 20+ / Bun.

---

## Architecture

```mermaid
flowchart LR
    SRC["todo.oz"] -->|"onza build --target c"| NAT["Single ~182 KB Native Binary<br/>Web SPA + Typed RPC + SQLite WAL"]
    SRC -->|"onza build --target all"| SRV["generated/server/server.mjs<br/>HTTP + RPC + SQLite"]
    SRC -->|"onza build --target all"| WEB["generated/web/<br/>index.html · app.js · styles.css"]
    SRC -->|"onza build --target all"| MOB["generated/mobile/App.tsx<br/>React Native / Expo"]
    WEB <-->|"POST /_aether/rpc/Todos/*"| SRV
    MOB <-->|"POST /_aether/rpc/Todos/*"| SRV
```

---

## Auto-Generated RPC Endpoints

| Endpoint | Signature | Effects |
|---|---|---|
| `POST /_aether/rpc/Todos/list` | `() -> Result<List<Todo>, String>` | `db.read`, `net` |
| `POST /_aether/rpc/Todos/create` | `(id, title, priority, category) -> Result<Todo, String>` | `db.read`, `db.write`, `net` |
| `POST /_aether/rpc/Todos/edit` | `(id, title, priority, category) -> Result<Todo, String>` | `db.read`, `db.write`, `net` |
| `POST /_aether/rpc/Todos/set_done` | `(id, done) -> Result<Todo, String>` | `db.read`, `db.write`, `net` |
| `POST /_aether/rpc/Todos/set_pinned` | `(id, pinned) -> Result<Todo, String>` | `db.read`, `db.write`, `net` |
| `POST /_aether/rpc/Todos/set_archived` | `(id, archived) -> Result<Todo, String>` | `db.read`, `db.write`, `net` |
| `GET /_aether/health` | Health & runtime status | — |
| `GET /_aether/openapi.json` | OpenAPI 3.1 schema | — |

---

## Run Immediately

### Option 1 — Single Native Binary (Zero Node/Bun!)

```bash
onza build todo.oz --target c --out generated
PORT=3123 ./generated/c/main
```

### Option 2 — Node / Bun Runtime (Pre-Generated)

```bash
# Start full-stack Backend + Web UI on http://localhost:3123
bun run dev
# or with Node:
PORT=3123 npm start
```

### Check, Test & Rebuild from `todo.oz`

```bash
onza check todo.oz --json
onza test todo.oz --json
onza build todo.oz --target all --minify --out generated
onza deploy todo.oz --native --out deploy   # ~10 MB Alpine native container
```

---

## Project Structure

```text
onza-todo/
├── todo.oz                    # Full-stack Onza source (model + service + view + 10 tests)
├── onza.json                # Project manifest
├── package.json                # Zero-dependency run & build scripts
└── generated/
    ├── server/server.mjs       # Runnable Node/Bun HTTP + RPC server
    ├── web/                    # Reactive Web UI (index.html, app.js, styles.css)
    └── mobile/App.tsx          # React Native / Expo mobile component
```
