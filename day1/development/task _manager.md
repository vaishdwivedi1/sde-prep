# Personal Task Manager

A full-stack personal task management application built with **React**,
**Node.js/Express**, and **PostgreSQL**. The goal of this project is to
practise building a complete CRUD workflow, designing REST APIs,
validating input on both the client and server, and persisting data in a
relational database.

## 1. Project objective

Build a simple task manager where a user can create, view, update,
complete, and delete personal tasks.

The first milestone focuses on reliable task CRUD operations.
Authentication, collaboration, reminders, and advanced filtering are
intentionally out of scope for Day 01.

## 2. Tech stack

  -----------------------------------------------------------------------
  Layer                   Technology              Responsibility
  ----------------------- ----------------------- -----------------------
  Frontend                React                   Task list, forms,
                                                  filters, and UI state

  Backend                 Node.js + Express       REST API and business
                                                  logic

  Database                PostgreSQL              Persistent task storage

  Database access         `pg`                    Execute parameterized
                                                  SQL queries

  Validation              Server-side validation  Reject invalid requests
                                                  consistently

  Styling                 CSS / chosen UI library Responsive and
                                                  accessible interface
  -----------------------------------------------------------------------

Use parameterized SQL queries. Do not concatenate user input into SQL
strings.

## 3. Core requirements

### Functional requirements

1.  Create a task with a title and optional description.
2.  View all tasks.
3.  View an individual task by ID.
4.  Edit a task's title, description, status, or priority.
5.  Mark a task as completed or reopen it.
6.  Delete a task.
7.  Filter tasks by status.
8.  Show useful loading, empty, success, and error states.

### Non-functional requirements

-   Validate input on the server, even if the frontend also validates
    it.
-   Return consistent HTTP status codes and response shapes.
-   Use parameterized queries to prevent SQL injection.
-   Keep API and database errors from crashing the server.
-   Make the interface usable on desktop and mobile.
-   Store task data in PostgreSQL so it survives server restarts.

## 4. Scope and assumptions

-   Version 1 is a single-user application; no login or user ownership
    is required yet.
-   A task has one of three statuses: `pending`, `in_progress`, or
    `completed`.
-   A task has one of three priorities: `low`, `medium`, or `high`.
-   The title is required and must contain between 1 and 120 characters
    after trimming whitespace.
-   The description is optional and can contain up to 1,000 characters.
-   The backend is the source of truth for validation and persisted
    state.

## 5. Data model

### `tasks` table

  Column          Type             Rules
  --------------- ---------------- --------------------------
  `id`            `BIGSERIAL`      Primary key
  `title`         `VARCHAR(120)`   Required
  `description`   `TEXT`           Optional
  `status`        `VARCHAR(20)`    Defaults to `pending`
  `priority`      `VARCHAR(10)`    Defaults to `medium`
  `created_at`    `TIMESTAMPTZ`    Defaults to current time
  `updated_at`    `TIMESTAMPTZ`    Defaults to current time

### SQL schema

``` sql
CREATE TABLE tasks (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(120) NOT NULL
        CHECK (char_length(trim(title)) BETWEEN 1 AND 120),
    description TEXT
        CHECK (description IS NULL OR char_length(description) <= 1000),
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'in_progress', 'completed')),
    priority VARCHAR(10) NOT NULL DEFAULT 'medium'
        CHECK (priority IN ('low', 'medium', 'high')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_created_at ON tasks(created_at DESC);
```

The database constraints protect the data even if a request bypasses
frontend validation. When updating a task, the API should also update
`updated_at`.

## 6. REST API design

Base path: `/api/tasks`

  Method     Endpoint           Purpose                  Success
  ---------- ------------------ ------------------------ ------------------
  `POST`     `/api/tasks`       Create a task            `201 Created`
  `GET`      `/api/tasks`       List tasks               `200 OK`
  `GET`      `/api/tasks/:id`   Get one task             `200 OK`
  `PATCH`    `/api/tasks/:id`   Update supplied fields   `200 OK`
  `DELETE`   `/api/tasks/:id`   Delete a task            `204 No Content`

### Create task

`POST /api/tasks`

Request:

``` json
{
  "title": "Finish project README",
  "description": "Document the API and database schema",
  "priority": "high"
}
```

Response (`201 Created`):

``` json
{
  "id": 1,
  "title": "Finish project README",
  "description": "Document the API and database schema",
  "status": "pending",
  "priority": "high",
  "created_at": "2027-01-01T12:00:00.000Z",
  "updated_at": "2027-01-01T12:00:00.000Z"
}
```

### List tasks

`GET /api/tasks?status=pending`

The `status` query parameter is optional. If supplied, it must be one of
the supported statuses.

Response (`200 OK`):

``` json
{
  "data": [
    {
      "id": 1,
      "title": "Finish project README",
      "description": "Document the API and database schema",
      "status": "pending",
      "priority": "high",
      "created_at": "2027-01-01T12:00:00.000Z",
      "updated_at": "2027-01-01T12:00:00.000Z"
    }
  ]
}
```

### Get one task

`GET /api/tasks/1`

Return `404 Not Found` if the ID is valid but no task exists.

### Update task

`PATCH /api/tasks/1`

Request:

``` json
{
  "title": "Finish project documentation",
  "status": "in_progress"
}
```

Only supplied, allowed fields should be updated. Reject an empty update
body and unknown fields. Return `404 Not Found` if the task does not
exist.

### Delete task

`DELETE /api/tasks/1`

Return `204 No Content` when deletion succeeds. Return `404 Not Found`
if no task with that ID exists.

## 7. Validation rules

Validate at the API boundary before running database queries.

  Field           Rule
  --------------- ---------------------------------------------------
  `title`         Required on create; trimmed; 1--120 characters
  `description`   Optional; string; maximum 1,000 characters
  `status`        `pending`, `in_progress`, or `completed`
  `priority`      `low`, `medium`, or `high`
  `id`            Positive integer
  Update body     At least one allowed field; reject unknown fields

Also handle malformed JSON and invalid query parameters. Never trust
values merely because they came from the React UI.

## 8. Frontend screens and components

Suggested component structure:

``` text
src/
  components/
    TaskForm.jsx
    TaskItem.jsx
    TaskList.jsx
    StatusFilter.jsx
    ConfirmDeleteDialog.jsx
  pages/
    TasksPage.jsx
  services/
    taskApi.js
  App.jsx
  main.jsx
```

### Tasks page

The main page should contain:

-   Page heading and an **Add task** action.
-   A task creation/edit form.
-   Status filter: All, Pending, In progress, Completed.
-   Task list showing title, description, status, priority, and actions.
-   Edit, complete/reopen, and delete actions.
-   Loading indicator while requests are running.
-   Empty state when no tasks match the filter.
-   Error message if an API request fails.

### Form behaviour

-   Trim the title before submitting.
-   Show a clear validation message for an empty or overlong title.
-   Disable the submit button while saving.
-   Reuse the form for creating and editing tasks if practical.
-   After a successful create or update, refresh or update the displayed
    task list.
-   Ask for confirmation before deletion.

## 9. Backend structure

Suggested structure:

``` text
server/
  src/
    config/
      db.js
    controllers/
      taskController.js
    routes/
      taskRoutes.js
    services/
      taskService.js
    validators/
      taskValidator.js
    middleware/
      errorHandler.js
    app.js
    server.js
  .env
  package.json
```

Responsibilities:

-   **Routes:** map HTTP methods and paths to handlers.
-   **Controllers:** read request data and send HTTP responses.
-   **Validators:** validate request parameters and bodies.
-   **Services:** implement task-related business logic.
-   **Database module:** create and export the PostgreSQL connection
    pool.
-   **Error middleware:** convert unexpected errors into consistent API
    responses.

For a small Day 01 project, this structure can be simplified, but keep
routing, validation, and database access understandable.

## 10. Error response format

Use a consistent error shape:

``` json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Title is required",
    "details": {
      "title": "Enter a title between 1 and 120 characters"
    }
  }
}
```

Suggested status codes:

-   `400 Bad Request` --- malformed input or invalid ID/query parameter.
-   `404 Not Found` --- task does not exist.
-   `500 Internal Server Error` --- unexpected server failure.

Do not send stack traces, database credentials, or internal SQL details
to the client.

## 11. Implementation plan --- 90 minutes

  Time         Work
  ------------ -------------------------------------------------------
  0--10 min    Create React and Express project structure
  10--20 min   Configure PostgreSQL and create the `tasks` table
  20--40 min   Implement create, list, update, and delete API routes
  40--50 min   Add request validation and consistent error handling
  50--75 min   Build React task list and create/edit form
  75--85 min   Connect UI to API and test the main flows
  85--90 min   Fix one or two issues, update README, and commit

If the full scope does not fit in 90 minutes, finish a working
create-and-list vertical slice first, then record the remaining work. Do
not hide incomplete functionality behind a claim that CRUD is finished.

## 12. Testing checklist

### API tests

-   [ ] Create a task with valid data.
-   [ ] Reject a missing title.
-   [ ] Reject a title containing only whitespace.
-   [ ] Reject a title longer than 120 characters.
-   [ ] Reject an invalid status.
-   [ ] Reject an invalid priority.
-   [ ] List all tasks.
-   [ ] Filter tasks by status.
-   [ ] Fetch an existing task by ID.
-   [ ] Return 404 for a nonexistent task.
-   [ ] Update only the title.
-   [ ] Update the status.
-   [ ] Reject an empty update body.
-   [ ] Reject unknown update fields.
-   [ ] Delete an existing task.
-   [ ] Return 404 when deleting a nonexistent task.

### UI tests / manual checks

-   [ ] Task list loads from the API.
-   [ ] User can create a task.
-   [ ] Validation errors are visible.
-   [ ] User can edit a task.
-   [ ] User can complete and reopen a task.
-   [ ] User can filter by status.
-   [ ] User can delete a task after confirmation.
-   [ ] Loading, empty, and error states are displayed correctly.
-   [ ] Refreshing the page preserves tasks from PostgreSQL.

## 13. Definition of done

The Day 01 milestone is complete when:

1.  React can create and display tasks using the Express API.
2.  PostgreSQL persists task data.
3.  Update and delete operations work.
4.  Both frontend and backend validation are present.
5.  Invalid input produces understandable errors.
6.  The main API flows have been tested.
7.  The project README documents setup and run commands.
8.  The milestone is committed to GitHub.

## 14. Git commit

Use the day-wise commit convention:

``` bash
git add .
git commit -m "day-01: build personal task manager CRUD"
git push
```

## 15. Future enhancements --- not required for Day 01

-   User authentication and task ownership.
-   Due dates and reminders.
-   Search and sorting.
-   Pagination.
-   Labels and categories.
-   Drag-and-drop task ordering.
-   Shared projects and team collaboration.
-   Audit history.

Keep these out of the first milestone. The objective is to deliver a
small, correct, tested full-stack CRUD application before adding
complexity.
