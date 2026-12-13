<div align="center">

# ✦ Orkalio Todo

**A complete Full-Stack Todo App (Backend + Web + Mobile) compiled from a single Orkalio source file.**

[![Built with Orkalio](https://img.shields.io/badge/built%20with-Orkalio-6366f1?style=flat-square)](https://github.com/bujosa/orkalio)
[![Backend](https://img.shields.io/badge/backend-Node%20%2F%20Bun%20RPC-10b981?style=flat-square)](generated/server/server.mjs)
[![Web](https://img.shields.io/badge/web-Reactive%20DOM-0ea5e9?style=flat-square)](generated/web/app.js)
[![Mobile](https://img.shields.io/badge/mobile-React%20Native%20%2F%20Expo-8b5cf6?style=flat-square)](generated/mobile/App.tsx)
[![Zero Dependencies](https://img.shields.io/badge/runtime%20deps-0-f59e0b?style=flat-square)](package.json)

[Orkalio Compiler (`bujosa/orkalio`)](https://github.com/bujosa/orkalio) · [Documentation (`bujosa/orkalio-docs`)](https://github.com/bujosa/orkalio-docs)

</div>

---

## Highlights

- **Single Source of Truth (`todo.ae`)** — Shared `model Todo`, backend `service Todos`, reactive `view TodoApp`, `route`, and 5 inline `test` blocks in one clean file.
- **Real Disk Persistence** — Backend automatically persists todos to `.aether-data/db.json` with zero database setup.
- **Zero-Glue Typed RPC** — Frontend & Mobile call `Todos.create(...)`, `Todos.toggle(...)`, `Todos.remove(...)`, and `Todos.clear_completed()` directly without `fetch` or REST boilerplate.
- **Rich UI Out of the Box** — Glassmorphic cards, live KPI stat counters, animated daily progress bar, priority badges (`High` / `Medium` / `Low`), instant search, filter tabs, Enter-to-submit, and contract validation banners.
- **Zero Runtime npm Dependencies** — Runs directly on Node 20+ or Bun!

---

## Architecture

```mermaid
flowchart LR
    SRC["todo.ae"] -->|orkalio build --target all| SRV["generated/server/server.mjs<br/>HTTP + RPC + SQLite"]
    SRC -->|orkalio build --target all| WEB["generated/web/<br/>index.html · app.js · styles.css"]
    SRC -->|orkalio build --target all| MOB["generated/mobile/App.tsx<br/>React Native / Expo"]
    WEB <-->|POST /_aether/rpc/Todos/*| SRV
    MOB <-->|POST /_aether/rpc/Todos/*| SRV
```

---

## Auto-Generated RPC Endpoints

| Endpoint | Signature | Effects |
|---|---|---|
| `POST /_aether/rpc/Todos/list` | `() -> List<Todo>` | `db.read`, `net` |
| `POST /_aether/rpc/Todos/create` | `(title: String, priority: String) -> Result<Todo, String>` | `db.write`, `net` |
| `POST /_aether/rpc/Todos/toggle` | `(id: String) -> Result<Todo, String>` | `db.read`, `db.write`, `net` |
| `POST /_aether/rpc/Todos/remove` | `(id: String) -> Bool` | `db.write`, `net` |
| `POST /_aether/rpc/Todos/clear_completed` | `() -> Int` | `db.read`, `db.write`, `net` |
| `GET /_aether/health` | Health & registered services check | — |

---

## Run Immediately (No Build Required)

```bash
# Start full-stack Backend + Web UI on http://localhost:3123
bun run dev
# or with Node:
PORT=3123 npm start
```

### Rebuild from `todo.ae` (with Orkalio CLI installed)

```bash
orkalio check todo.ae --json
orkalio test todo.ae --json
orkalio build todo.ae --target all --minify --out generated
```

---

## Project Structure

```text
orkalio-todo/
├── todo.ae                     # Full-stack Orkalio source (model + service + view + tests)
├── package.json                # Zero-dependency run scripts
└── generated/
    ├── server/server.mjs       # Runnable Node/Bun HTTP + RPC server
    ├── web/                    # Reactive Web UI (index.html, app.js, styles.css)
    └── mobile/App.tsx          # React Native / Expo mobile component
```
