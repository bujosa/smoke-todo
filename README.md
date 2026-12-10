<div align="center">

# ✦ Aether Todo

**A complete Full-Stack Todo App (Backend + Web + Mobile) built from a single `.ae` file.**

[![Built with Aether](https://img.shields.io/badge/built%20with-Aether%20v0.2-6366f1?style=flat-square)](https://github.com/bujosa/aether)
[![Backend](https://img.shields.io/badge/backend-Node%20%2F%20Bun%20RPC-10b981?style=flat-square)](generated/server/server.mjs)
[![Web](https://img.shields.io/badge/web-Reactive%20DOM-0ea5e9?style=flat-square)](generated/web/app.js)
[![Mobile](https://img.shields.io/badge/mobile-React%20Native%20%2F%20Expo-8b5cf6?style=flat-square)](generated/mobile/App.tsx)
[![Zero Dependencies](https://img.shields.io/badge/runtime%20deps-0-f59e0b?style=flat-square)](package.json)

[Aether Compiler (`bujosa/aether`)](https://github.com/bujosa/aether) · [Documentation (`bujosa/aether-docs`)](https://github.com/bujosa/aether-docs)

</div>

---

## Highlights

- **Single Source of Truth (`todo.ae`)** — Shared `model Todo`, backend `service Todos`, reactive `view TodoApp`, `route`, and 5 inline `test` blocks in one clean file.
- **Real Disk Persistence** — Backend automatically persists todos to `.aether-data/db.json` with zero database setup.
- **Zero-Glue Typed RPC** — Frontend & Mobile call `Todos.create(...)`, `Todos.toggle(...)`, `Todos.remove(...)`, and `Todos.clear_completed()` directly without `fetch` or REST boilerplate.
- **Rich UI Out of the Box** — Glassmorphic cards, live KPI stat counters, animated daily progress bar, priority badges (`Alta` / `Media` / `Baja`), instant search, filter tabs, Enter-to-submit, and contract validation banners.
- **Zero Runtime npm Dependencies** — Runs directly on Node 20+ or Bun!

---

## Architecture

```mermaid
flowchart LR
    SRC["todo.ae<br/>(290 lines)"] -->|aether build --target all| SRV["generated/server/server.mjs<br/>HTTP + RPC + JSON DB"]
    SRC -->|aether build --target all| WEB["generated/web/<br/>index.html · app.js · styles.css"]
    SRC -->|aether build --target all| MOB["generated/mobile/App.tsx<br/>React Native / Expo"]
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

### Rebuild from `todo.ae` (with Aether CLI installed)

```bash
aether check todo.ae --json
aether test todo.ae --json
aether build todo.ae --target all --out generated
```

---

## Project Structure

```text
aether-todo/
├── todo.ae                     # Full-stack Aether source (model + service + view + tests)
├── package.json                # Zero-dependency run scripts
└── generated/
    ├── server/server.mjs       # Runnable Node/Bun HTTP + RPC server
    ├── web/                    # Reactive Web UI (index.html, app.js, styles.css)
    └── mobile/App.tsx          # React Native / Expo mobile component
```
