// Onza Todo — Full-Stack Reference App (R1–R10 Specification)
// Compiles from ONE .oz file to:
//   - Single-binary Native C11 Server + Embedded Web SPA + SQLite WAL (`--target c`)
//   - Node/Bun Server + Reactive Web DOM + React Native / Expo Mobile (`--target all`)

model Todo {
  id: String
  title: String where len(title) >= 1
  priority: String = "Medium"
  category: String = "Uncategorized"
  done: Bool = false
  pinned: Bool = false
  archived: Bool = false
  created_at: Int = 0
}

model TodoSummary {
  pending: Int
  completed: Int
  total: Int
}

fn normalize_todo(raw: Todo) -> Todo {
  Todo(
    id: raw.id,
    title: raw.title,
    priority: raw.priority,
    category: raw.category,
    done: raw.done,
    pinned: raw.pinned,
    archived: raw.archived,
    created_at: raw.created_at
  )
}

fn is_valid_priority(priority: String) -> Bool {
  priority == "High" || priority == "Medium" || priority == "Low"
}

fn is_valid_category(category: String) -> Bool {
  category == "Uncategorized" || category == "Work" || category == "Personal" || category == "Study"
}

fn validate_todo_fields(title: String, priority: String, category: String) -> Result<String, String> {
  let clean = title.trim()
  if len(clean) < 1 || len(clean) > 120 {
    return err("Enter a title between 1 and 120 characters.")
  }
  if !is_valid_priority(priority) {
    return err("Select a valid priority.")
  }
  if !is_valid_category(category) {
    return err("Select a valid category.")
  }
  ok(clean)
}

fn priority_rank(priority: String) -> Int {
  if priority == "High" {
    return 0
  } else if priority == "Medium" {
    return 1
  } else {
    return 2
  }
}

fn priority_tone(priority: String) -> String {
  if priority == "High" {
    return "danger"
  } else if priority == "Medium" {
    return "warning"
  } else {
    return "neutral"
  }
}

fn status_group(todo: Todo) -> Int {
  if !todo.done && todo.pinned {
    return 0
  } else if !todo.done {
    return 1
  } else {
    return 2
  }
}

fn compare_ties(a: Todo, b: Todo) -> Int {
  if a.created_at != b.created_at {
    return b.created_at - a.created_at
  }
  if a.id < b.id {
    return -1
  }
  if a.id > b.id {
    return 1
  }
  0
}

fn compare_todos(a: Todo, b: Todo, status: String, order: String) -> Int {
  if status != "Archived" {
    let ga = status_group(a)
    let gb = status_group(b)
    if ga != gb {
      return ga - gb
    }
  }
  if order == "Priority" {
    let pa = priority_rank(a.priority)
    let pb = priority_rank(b.priority)
    if pa != pb {
      return pa - pb
    }
  }
  compare_ties(a, b)
}

fn matches_filters(todo: Todo, status: String, category: String, query: String) -> Bool {
  if status == "Archived" {
    if !todo.archived {
      return false
    }
  } else if status == "Pending" {
    if todo.archived || todo.done {
      return false
    }
  } else if status == "Completed" {
    if todo.archived || !todo.done {
      return false
    }
  } else {
    if todo.archived {
      return false
    }
  }

  if category != "All categories" && todo.category != category {
    return false
  }

  let q = query.trim().toLowerCase()
  if len(q) > 0 && !todo.title.toLowerCase().includes(q) {
    return false
  }
  true
}

fn visible_todos(items: List<Todo>, status: String, category: String, query: String, order: String) -> List<Todo> {
  items
    .filter((t) => matches_filters(t, status, category, query))
    .sorted((a, b) => compare_todos(a, b, status, order))
}

fn summarize_todos(items: List<Todo>) -> TodoSummary {
  let active = items.filter((t) => !t.archived)
  let completed = len(active.filter((t) => t.done))
  let total = len(active)
  let pending = total - completed
  TodoSummary(pending: pending, completed: completed, total: total)
}

fn upsert_todo(items: List<Todo>, updated: Todo) -> List<Todo> {
  let exists = items.some((t) => t.id == updated.id)
  if exists {
    return items.map((t) => if t.id == updated.id { updated } else { t })
  }
  let mut next = items.map((t) => t)
  next.push(updated)
  next
}

service Todos {
  fn list() -> Result<List<Todo>, String> uses [db.read, net] {
    let normalized = db.all("Todo").map((row) => normalize_todo(row))
    ok(normalized)
  }

  fn create(id: String, title: String, priority: String, category: String) -> Result<Todo, String>
    uses [db.read, db.write, net]
  {
    let safe_id = if len(id.trim()) > 0 { id.trim() } else { uid() }
    match db.find("Todo", safe_id) {
      Some(existing) => return ok(normalize_todo(existing))
      None => {}
    }

    match validate_todo_fields(title, priority, category) {
      Err(msg) => return err(msg)
      Ok(clean_title) => {
        let todo = Todo(
          id: safe_id,
          title: clean_title,
          priority: priority,
          category: category,
          done: false,
          pinned: false,
          archived: false,
          created_at: now()
        )
        db.insert("Todo", todo)
        ok(todo)
      }
    }
  }

  fn edit(id: String, title: String, priority: String, category: String) -> Result<Todo, String>
    uses [db.read, db.write, net]
  {
    match db.find("Todo", id) {
      None => err("Task not found.")
      Some(raw) => {
        let existing = normalize_todo(raw)
        if existing.archived {
          return err("Restore the task before editing it.")
        }
        match validate_todo_fields(title, priority, category) {
          Err(msg) => err(msg)
          Ok(clean_title) => {
            let updated = Todo(
              id: existing.id,
              title: clean_title,
              priority: priority,
              category: category,
              done: existing.done,
              pinned: existing.pinned,
              archived: existing.archived,
              created_at: existing.created_at
            )
            db.update("Todo", id, updated)
            ok(updated)
          }
        }
      }
    }
  }

  fn set_done(id: String, done: Bool) -> Result<Todo, String>
    uses [db.read, db.write, net]
  {
    match db.find("Todo", id) {
      None => err("Task not found.")
      Some(raw) => {
        let existing = normalize_todo(raw)
        if existing.archived {
          return err("Restore the task before editing it.")
        }
        let updated = Todo(
          id: existing.id,
          title: existing.title,
          priority: existing.priority,
          category: existing.category,
          done: done,
          pinned: existing.pinned,
          archived: existing.archived,
          created_at: existing.created_at
        )
        db.update("Todo", id, updated)
        ok(updated)
      }
    }
  }

  fn set_pinned(id: String, pinned: Bool) -> Result<Todo, String>
    uses [db.read, db.write, net]
  {
    match db.find("Todo", id) {
      None => err("Task not found.")
      Some(raw) => {
        let existing = normalize_todo(raw)
        if existing.archived {
          return err("Restore the task before editing it.")
        }
        if existing.done {
          return err("Only pending tasks can be pinned.")
        }
        let updated = Todo(
          id: existing.id,
          title: existing.title,
          priority: existing.priority,
          category: existing.category,
          done: existing.done,
          pinned: pinned,
          archived: existing.archived,
          created_at: existing.created_at
        )
        db.update("Todo", id, updated)
        ok(updated)
      }
    }
  }

  fn set_archived(id: String, archived: Bool) -> Result<Todo, String>
    uses [db.read, db.write, net]
  {
    match db.find("Todo", id) {
      None => err("Task not found.")
      Some(raw) => {
        let existing = normalize_todo(raw)
        let updated = Todo(
          id: existing.id,
          title: existing.title,
          priority: existing.priority,
          category: existing.category,
          done: existing.done,
          pinned: existing.pinned,
          archived: archived,
          created_at: existing.created_at
        )
        db.update("Todo", id, updated)
        ok(updated)
      }
    }
  }
}

view TodoApp() uses [ui, net] {
  state todos: List<Todo> = []
  state loaded: Bool = false
  state busy: Bool = false
  state saving: Bool = false
  state load_error: String = ""

  state new_title: String = ""
  state new_priority: String = "Medium"
  state new_category: String = "Uncategorized"
  state pending_create_id: String = ""
  state pending_create_title: String = ""
  state pending_create_priority: String = "Medium"
  state pending_create_category: String = "Uncategorized"
  state create_error: String = ""
  state create_can_retry: Bool = false

  state editing_id: String = ""
  state edit_title: String = ""
  state edit_priority: String = "Medium"
  state edit_category: String = "Uncategorized"
  state edit_error: String = ""

  state row_error: String = ""
  state row_error_id: String = ""
  state undo_id: String = ""

  state status_filter: String = "All"
  state category_filter: String = "All categories"
  state search_query: String = ""
  state sort_order: String = "Newest"

  derived is_editing = editing_id != ""
  derived summary = summarize_todos(todos)
  derived visible_items = visible_todos(todos, status_filter, category_filter, search_query, sort_order)
  derived has_search_or_category = len(search_query.trim()) > 0 || category_filter != "All categories"

  on_mount {
    refresh_list()
  }

  fn refresh_list() uses [net] {
    if busy {
      return
    }
    busy = true
    load_error = ""
    match Todos.list() {
      Ok(items) => {
        todos = items
        loaded = true
      }
      Err(msg) => {
        load_error = msg
        loaded = true
      }
    }
    busy = false
  }

  fn submit_create() uses [ui, net] {
    if busy || is_editing {
      return
    }
    busy = true
    saving = true
    create_error = ""
    create_can_retry = false
    row_error = ""
    row_error_id = ""

    let same_as_pending = pending_create_id != ""
      && new_title == pending_create_title
      && new_priority == pending_create_priority
      && new_category == pending_create_category

    let req_id = if same_as_pending { pending_create_id } else { uid() }
    let req_title = new_title
    let req_priority = new_priority
    let req_category = new_category

    match Todos.create(req_id, req_title, req_priority, req_category) {
      Ok(created) => {
        todos = upsert_todo(todos, created)
        if new_title == req_title && new_priority == req_priority && new_category == req_category {
          new_title = ""
          new_priority = "Medium"
          new_category = "Uncategorized"
        }
        pending_create_id = ""
        pending_create_title = ""
        pending_create_priority = "Medium"
        pending_create_category = "Uncategorized"
        create_error = ""
        create_can_retry = false
        busy = false
        saving = false
        ui.focus("new-title")
      }
      Err(msg) => {
        create_error = msg
        if msg == "Could not connect. Please try again." || msg == "No se pudo conectar. Inténtalo de nuevo." {
          pending_create_id = req_id
          pending_create_title = req_title
          pending_create_priority = req_priority
          pending_create_category = req_category
          create_can_retry = true
        } else {
          pending_create_id = ""
          pending_create_title = ""
          create_can_retry = false
        }
        busy = false
        saving = false
      }
    }
  }

  fn retry_create() uses [ui, net] {
    if busy || is_editing || pending_create_id == "" {
      return
    }
    busy = true
    saving = true
    create_error = ""
    create_can_retry = false
    row_error = ""
    row_error_id = ""

    let req_id = pending_create_id
    let req_title = pending_create_title
    let req_priority = pending_create_priority
    let req_category = pending_create_category

    match Todos.create(req_id, req_title, req_priority, req_category) {
      Ok(created) => {
        todos = upsert_todo(todos, created)
        if new_title == req_title && new_priority == req_priority && new_category == req_category {
          new_title = ""
          new_priority = "Medium"
          new_category = "Uncategorized"
        }
        pending_create_id = ""
        pending_create_title = ""
        pending_create_priority = "Medium"
        pending_create_category = "Uncategorized"
        create_error = ""
        create_can_retry = false
        busy = false
        saving = false
        ui.focus("new-title")
      }
      Err(msg) => {
        create_error = msg
        if msg == "Could not connect. Please try again." || msg == "No se pudo conectar. Inténtalo de nuevo." {
          create_can_retry = true
        } else {
          pending_create_id = ""
          pending_create_title = ""
          create_can_retry = false
        }
        busy = false
        saving = false
      }
    }
  }

  fn start_edit(todo: Todo) uses [ui] {
    if busy || is_editing || todo.archived {
      return
    }
    editing_id = todo.id
    edit_title = todo.title
    edit_priority = todo.priority
    edit_category = todo.category
    edit_error = ""
    row_error = ""
    row_error_id = ""
    ui.focus("edit-title")
  }

  fn cancel_edit() uses [ui] {
    if busy || !is_editing {
      return
    }
    let closed_id = editing_id
    editing_id = ""
    edit_title = ""
    edit_error = ""
    ui.focus("edit-{closed_id}")
  }

  fn save_edit() uses [ui, net] {
    if busy || !is_editing {
      return
    }
    busy = true
    saving = true
    edit_error = ""
    let target_id = editing_id

    match Todos.edit(target_id, edit_title, edit_priority, edit_category) {
      Ok(updated) => {
        todos = upsert_todo(todos, updated)
        editing_id = ""
        edit_title = ""
        edit_error = ""
        busy = false
        saving = false
        let still_visible = visible_items.some((t) => t.id == target_id)
        if still_visible {
          ui.focus("edit-{target_id}")
        } else {
          ui.focus("filter-{status_filter}")
        }
      }
      Err(msg) => {
        edit_error = msg
        busy = false
        saving = false
      }
    }
  }

  fn change_done(id: String, next_done: Bool) uses [ui, net] {
    if busy || is_editing {
      return
    }
    busy = true
    saving = true
    row_error = ""
    row_error_id = ""

    match Todos.set_done(id, next_done) {
      Ok(updated) => {
        todos = upsert_todo(todos, updated)
        busy = false
        saving = false
        let still_visible = visible_items.some((t) => t.id == id)
        if still_visible {
          ui.focus("check-{id}")
        } else {
          ui.focus("filter-{status_filter}")
        }
      }
      Err(msg) => {
        row_error = msg
        row_error_id = id
        busy = false
        saving = false
      }
    }
  }

  fn toggle_pin(todo: Todo) uses [net] {
    if busy || is_editing {
      return
    }
    busy = true
    saving = true
    row_error = ""
    row_error_id = ""

    match Todos.set_pinned(todo.id, !todo.pinned) {
      Ok(updated) => {
        todos = upsert_todo(todos, updated)
      }
      Err(msg) => {
        row_error = msg
        row_error_id = todo.id
      }
    }
    busy = false
    saving = false
  }

  fn archive_todo(id: String) uses [ui, net] {
    if busy || is_editing {
      return
    }
    busy = true
    saving = true
    row_error = ""
    row_error_id = ""

    match Todos.set_archived(id, true) {
      Ok(updated) => {
        todos = upsert_todo(todos, updated)
        undo_id = id
        busy = false
        saving = false
        ui.focus("undo-archive")
      }
      Err(msg) => {
        row_error = msg
        row_error_id = id
        busy = false
        saving = false
      }
    }
  }

  fn undo_archive() uses [net] {
    if busy || undo_id == "" {
      return
    }
    busy = true
    saving = true
    row_error = ""
    row_error_id = ""
    let restore_target = undo_id

    match Todos.set_archived(restore_target, false) {
      Ok(updated) => {
        todos = upsert_todo(todos, updated)
        undo_id = ""
      }
      Err(msg) => {
        row_error = msg
        row_error_id = ""
      }
    }
    busy = false
    saving = false
  }

  fn dismiss_undo() {
    undo_id = ""
  }

  fn restore_todo(id: String) uses [net] {
    if busy || is_editing {
      return
    }
    busy = true
    saving = true
    row_error = ""
    row_error_id = ""

    match Todos.set_archived(id, false) {
      Ok(updated) => {
        todos = upsert_todo(todos, updated)
        if undo_id == id {
          undo_id = ""
        }
      }
      Err(msg) => {
        row_error = msg
        row_error_id = id
      }
    }
    busy = false
    saving = false
  }

  fn set_status_filter(next: String) {
    if busy || is_editing {
      return
    }
    status_filter = next
  }

  fn clear_search_and_category() {
    if busy || is_editing {
      return
    }
    search_query = ""
    category_filter = "All categories"
  }

  render {
    Page(title: "My Tasks — Onza Todo", theme: "focus") {
      Column(gap: 16, padding: 0) {
        Row(gap: 12, align: "center", justify: "between", compact: "keep") {
          Column(gap: 2, padding: 0) {
            Subheading("Onza Todo")
            Heading("My Tasks")
          }
          Row(gap: 8, align: "center", justify: "end", compact: "keep") {
            if saving {
              Text("Saving…", muted: true)
            }
            Button(
              label: "Refresh",
              variant: "secondary",
              disabled: busy || is_editing,
              control_id: "refresh-btn",
              on_click: refresh_list
            )
          }
        }

        Card(padding: 16, variant: "elevated") {
          ProgressBar(
            value: summary.completed,
            max: summary.total,
            label: "{summary.pending} pending · {summary.completed} completed"
          )
        }

        Card(padding: 16, variant: "elevated") {
          Column(gap: 10, padding: 0) {
            Text("New task", muted: true)
            Row(gap: 8, align: "center", justify: "between", compact: "stack") {
              Input(
                value: bind new_title,
                placeholder: "Write a new task...",
                label: "New task title",
                disabled: busy || is_editing,
                control_id: "new-title",
                grow: true,
                on_submit: submit_create
              )
              Select(
                value: bind new_priority,
                options: ["High", "Medium", "Low"],
                label: "Priority",
                disabled: busy || is_editing,
                control_id: "new-priority"
              )
              Select(
                value: bind new_category,
                options: ["Uncategorized", "Work", "Personal", "Study"],
                label: "Category",
                disabled: busy || is_editing,
                control_id: "new-category"
              )
              Button(
                label: "Add",
                variant: "primary",
                disabled: busy || is_editing,
                control_id: "add-btn",
                on_click: submit_create
              )
            }
            if create_error != "" {
              Banner(tone: "error", text: create_error) {
                if create_can_retry {
                  Button(
                    label: "Retry",
                    variant: "secondary",
                    disabled: busy,
                    on_click: retry_create
                  )
                }
              }
            }
          }
        }

        Column(gap: 10, padding: 0) {
          Row(gap: 8, align: "center", justify: "between", compact: "wrap") {
            Row(gap: 6, align: "center", justify: "start", compact: "wrap") {
              Button(
                label: "All",
                variant: "ghost",
                active: status_filter == "All",
                disabled: busy || is_editing,
                control_id: "filter-All",
                on_click: () => set_status_filter("All")
              )
              Button(
                label: "Pending",
                variant: "ghost",
                active: status_filter == "Pending",
                disabled: busy || is_editing,
                control_id: "filter-Pending",
                on_click: () => set_status_filter("Pending")
              )
              Button(
                label: "Completed",
                variant: "ghost",
                active: status_filter == "Completed",
                disabled: busy || is_editing,
                control_id: "filter-Completed",
                on_click: () => set_status_filter("Completed")
              )
              Button(
                label: "Archived",
                variant: "ghost",
                active: status_filter == "Archived",
                disabled: busy || is_editing,
                control_id: "filter-Archived",
                on_click: () => set_status_filter("Archived")
              )
            }

            Row(gap: 8, align: "center", justify: "start", compact: "wrap") {
              Select(
                value: bind category_filter,
                options: ["All categories", "Uncategorized", "Work", "Personal", "Study"],
                label: "Filter by category",
                disabled: busy || is_editing,
                control_id: "filter-category"
              )
              Select(
                value: bind sort_order,
                options: ["Newest", "Priority"],
                label: "Sort tasks",
                disabled: busy || is_editing,
                control_id: "sort-order"
              )
              Input(
                value: bind search_query,
                placeholder: "Search...",
                label: "Search tasks",
                disabled: busy || is_editing,
                control_id: "search-input",
                grow: true
              )
            }
          }
        }

        if load_error != "" {
          Banner(tone: "error", text: load_error) {
            Button(
              label: "Retry",
              variant: "secondary",
              disabled: busy,
              on_click: refresh_list
            )
          }
        }

        if row_error != "" && (row_error_id == "" || !visible_items.some((t) => t.id == row_error_id)) {
          Banner(tone: "error", text: row_error)
        }

        if undo_id != "" {
          Banner(tone: "info", text: "Task archived") {
            Button(
              label: "Undo",
              variant: "secondary",
              disabled: busy || is_editing,
              control_id: "undo-archive",
              on_click: undo_archive
            )
            Button(
              label: "Dismiss",
              variant: "ghost",
              disabled: busy || is_editing,
              on_click: dismiss_undo
            )
          }
        }

        if !loaded && len(todos) == 0 && load_error == "" {
          EmptyState(title: "Loading tasks…", subtitle: "Connecting to server")
        } else if len(visible_items) == 0 {
          if has_search_or_category {
            EmptyState(
              title: "No matches",
              subtitle: "No tasks match your current search or category filter"
            ) {
              Button(
                label: "Clear search & category",
                variant: "secondary",
                disabled: busy || is_editing,
                on_click: clear_search_and_category
              )
            }
          } else if status_filter == "Archived" {
            EmptyState(
              title: "No archived tasks",
              subtitle: "Tasks you archive will appear here so you can restore them anytime"
            )
          } else if status_filter == "Completed" {
            EmptyState(
              title: "No completed tasks",
              subtitle: "Check off a task to complete your first item"
            )
          } else if status_filter == "Pending" && len(todos) > 0 {
            EmptyState(
              title: "All caught up",
              subtitle: "Every active task is completed"
            )
          } else {
            EmptyState(title: "No tasks yet", subtitle: "Add a task above to get started")
          }
        } else {
          Card(padding: 0, variant: "list") {
            for todo in visible_items {
              Card(padding: 14, variant: "item", key: todo.id) {
                if editing_id == todo.id {
                  Column(gap: 10, padding: 0) {
                    Row(gap: 8, align: "center", justify: "between", compact: "stack") {
                      Input(
                        value: bind edit_title,
                        placeholder: "Task title",
                        label: "Edit title",
                        disabled: busy,
                        control_id: "edit-title",
                        grow: true,
                        on_submit: save_edit,
                        on_cancel: cancel_edit
                      )
                      Select(
                        value: bind edit_priority,
                        options: ["High", "Medium", "Low"],
                        label: "Edit priority",
                        disabled: busy,
                        on_cancel: cancel_edit
                      )
                      Select(
                        value: bind edit_category,
                        options: ["Uncategorized", "Work", "Personal", "Study"],
                        label: "Edit category",
                        disabled: busy,
                        on_cancel: cancel_edit
                      )
                    }
                    if edit_error != "" {
                      Banner(tone: "error", text: edit_error)
                    }
                    Row(gap: 8, align: "center", justify: "end", compact: "wrap") {
                      Button(
                        label: "Save",
                        variant: "primary",
                        disabled: busy,
                        on_click: save_edit,
                        on_cancel: cancel_edit
                      )
                      Button(
                        label: "Cancel",
                        variant: "secondary",
                        disabled: busy,
                        on_click: cancel_edit,
                        on_cancel: cancel_edit
                      )
                    }
                  }
                } else {
                  Column(gap: 8, padding: 0) {
                    Row(gap: 12, align: "center", justify: "between", compact: "wrap") {
                      Row(gap: 12, align: "center", justify: "start", compact: "keep") {
                        if !todo.archived {
                          Checkbox(
                            checked: todo.done,
                            label: "Complete {todo.title}",
                            disabled: busy || is_editing,
                            control_id: "check-{todo.id}",
                            on_change: (checked) => change_done(todo.id, checked)
                          )
                        }
                        Column(gap: 4, padding: 0) {
                          Text(todo.title, strike: todo.done)
                          Row(gap: 6, align: "center", justify: "start", compact: "wrap") {
                            if todo.pinned && !todo.done && !todo.archived {
                              Badge(text: "Pinned", tone: "accent")
                            }
                            Badge(text: todo.priority, tone: priority_tone(todo.priority))
                            Badge(text: todo.category, tone: "neutral")
                          }
                        }
                      }

                      Row(gap: 4, align: "center", justify: "end", compact: "wrap") {
                        if todo.archived {
                          Button(
                            label: "Restore",
                            variant: "ghost",
                            disabled: busy || is_editing,
                            control_id: "restore-{todo.id}",
                            on_click: () => restore_todo(todo.id)
                          )
                        } else {
                          if !todo.done {
                            if todo.pinned {
                              Button(
                                label: "Unpin",
                                variant: "ghost",
                                disabled: busy || is_editing,
                                control_id: "pin-{todo.id}",
                                on_click: () => toggle_pin(todo)
                              )
                            } else {
                              Button(
                                label: "Pin",
                                variant: "ghost",
                                disabled: busy || is_editing,
                                control_id: "pin-{todo.id}",
                                on_click: () => toggle_pin(todo)
                              )
                            }
                          }
                          Button(
                            label: "Edit",
                            variant: "ghost",
                            disabled: busy || is_editing,
                            control_id: "edit-{todo.id}",
                            on_click: () => start_edit(todo)
                          )
                          Button(
                            label: "Archive",
                            variant: "ghost",
                            disabled: busy || is_editing,
                            control_id: "archive-{todo.id}",
                            on_click: () => archive_todo(todo.id)
                          )
                        }
                      }
                    }
                    if row_error != "" && row_error_id == todo.id {
                      Banner(tone: "error", text: row_error)
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}

route "/" -> TodoApp

// ---- Inline Verification Suite (R1–R10) ----

test "R1 lists empty state and persists created task" {
  assert len(Todos.list().unwrap()) == 0
  let task = Todos.create("one", "Prepare proposal", "Medium", "Work").unwrap()
  let items = Todos.list().unwrap()
  assert len(items) == 1
  assert items[0].id == task.id
  assert items[0].title == "Prepare proposal"
  assert !items[0].done && !items[0].pinned && !items[0].archived
  assert items[0].created_at > 0
}

test "R2 trims title and rejects invalid fields without writing" {
  let blank = Todos.create("a", "   ", "High", "Work")
  match blank {
    Err(reason) => { assert reason == "Enter a title between 1 and 120 characters." }
    Ok(_) => { assert false }
  }
  let mut too_long = ""
  for i in 0..121 {
    too_long = too_long + "x"
  }
  assert Todos.create("b", too_long, "Medium", "Work").is_err()
  assert Todos.create("c", "Valid", "Urgent", "Work").is_err()
  assert Todos.create("d", "Valid", "Medium", "Other").is_err()
  assert len(Todos.list().unwrap()) == 0
  let task = Todos.create("e", "  Review notes  ", "Low", "Study").unwrap()
  assert task.title == "Review notes"
  assert task.priority == "Low" && task.category == "Study"
}

test "R3 edits all three fields while preserving identity and completion state" {
  let task = Todos.create("a", "Draft", "Medium", "Work").unwrap()
  assert Todos.set_done(task.id, true).is_ok()
  assert Todos.edit(task.id, " ", "High", "Personal").is_err()
  assert Todos.list().unwrap()[0].title == "Draft"
  let edited = Todos.edit(task.id, "  Publish  ", "High", "Personal").unwrap()
  assert edited.title == "Publish" && edited.priority == "High"
  assert edited.category == "Personal" && edited.done
  assert edited.id == task.id && edited.created_at == task.created_at
}

test "R4 completion is idempotent and reopening persists" {
  let task = Todos.create("a", "Send", "Medium", "Work").unwrap()
  assert Todos.set_done(task.id, true).unwrap().done
  assert Todos.set_done(task.id, true).unwrap().done
  assert !Todos.set_done(task.id, false).unwrap().done
  assert !Todos.list().unwrap()[0].done
  match Todos.set_done("missing", true) {
    Err(reason) => { assert reason == "Task not found." }
    Ok(_) => { assert false }
  }
}

test "R5 pin state survives completion and reopening" {
  let task = Todos.create("a", "Prepare shipment", "Low", "Work").unwrap()
  assert Todos.set_pinned(task.id, true).unwrap().pinned
  assert Todos.set_done(task.id, true).unwrap().pinned
  match Todos.set_pinned(task.id, false) {
    Err(reason) => { assert reason == "Only pending tasks can be pinned." }
    Ok(_) => { assert false }
  }
  assert Todos.set_done(task.id, false).unwrap().pinned
  assert !Todos.set_pinned(task.id, false).unwrap().pinned
}

test "R6 combines status, category, and case-insensitive search" {
  Todos.create("a", "Send coffee", "High", "Work").unwrap()
  Todos.create("b", "Buy coffee", "Low", "Personal").unwrap()
  Todos.create("c", "Order coffee", "Medium", "Work").unwrap()
  Todos.set_done("c", true).unwrap()
  Todos.create("d", "Archive coffee", "Medium", "Work").unwrap()
  Todos.set_archived("d", true).unwrap()
  let items = Todos.list().unwrap()
  let pending = visible_todos(items, "Pending", "Work", " COFFEE ", "Newest")
  assert len(pending) == 1 && pending[0].id == "a"
  let archived = visible_todos(items, "Archived", "Work", "coffee", "Newest")
  assert len(archived) == 1 && archived[0].id == "d"
  assert len(visible_todos(items, "All", "Work", "tea", "Newest")) == 0
}

test "R7 sorts groups, priority, and ties without mutating input" {
  let items = [
    Todo(id: "b", title: "Medium B", created_at: 20),
    Todo(id: "a", title: "Medium A", created_at: 20),
    Todo(id: "h", title: "Old High", priority: "High", created_at: 10),
    Todo(id: "f", title: "Pinned", priority: "Low", pinned: true, created_at: 1),
    Todo(id: "z", title: "Finished", priority: "High", done: true, pinned: true, created_at: 30)
  ]
  let recent = visible_todos(items, "All", "All categories", "", "Newest")
  assert recent[0].id == "f" && recent[1].id == "a" && recent[2].id == "b"
  assert recent[3].id == "h" && recent[4].id == "z"
  let priority = visible_todos(items, "All", "All categories", "", "Priority")
  assert priority[0].id == "f" && priority[1].id == "h" && priority[2].id == "a"
  assert priority[3].id == "b" && priority[4].id == "z"
  assert items[0].id == "b"
}

test "R8 summary excludes archived tasks" {
  Todos.create("a", "Pending", "Medium", "Work").unwrap()
  Todos.create("b", "Completed", "Medium", "Work").unwrap()
  Todos.set_done("b", true).unwrap()
  Todos.create("c", "Archived", "Medium", "Work").unwrap()
  Todos.set_archived("c", true).unwrap()
  let summary = summarize_todos(Todos.list().unwrap())
  assert summary.pending == 1 && summary.completed == 1 && summary.total == 2
  assert summarize_todos([]).total == 0
}

test "R9 restoring preserves original data" {
  let task = Todos.create("a", "Proposal", "High", "Work").unwrap()
  Todos.set_pinned(task.id, true).unwrap()
  Todos.set_done(task.id, true).unwrap()
  assert Todos.set_archived(task.id, true).unwrap().archived
  match Todos.edit(task.id, "Changed", "Low", "Personal") {
    Err(reason) => { assert reason == "Restore the task before editing it." }
    Ok(_) => { assert false }
  }
  let restored = Todos.set_archived(task.id, false).unwrap()
  assert !restored.archived && restored.done && restored.pinned
  assert restored.id == task.id && restored.created_at == task.created_at
  assert restored.title == "Proposal" && restored.priority == "High"
  assert restored.category == "Work"
}

test "R10 idempotent create retry stores only one row" {
  let first = Todos.create("a", "Send proposal", "High", "Work").unwrap()
  let retry = Todos.create("a", "Send proposal", "High", "Work").unwrap()
  assert retry.id == first.id && retry.created_at == first.created_at
  assert len(Todos.list().unwrap()) == 1
}
