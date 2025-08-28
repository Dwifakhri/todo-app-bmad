# Epic 2: Enhanced User Experience and Persistence

**Goal:** To make the application more robust and user-friendly by adding data persistence via LocalStorage, along with search and filtering capabilities. This epic will also include the import/export feature.

## User Stories

### Story 2.1: LocalStorage Persistence
*   **As a** user,
*   **I want** my tasks to be saved automatically,
*   **so that** I don't lose my work when I close the browser.

**Acceptance Criteria:**
1.  The application's task list is saved to the browser's LocalStorage whenever a task is created, updated, or deleted.
2.  When the application is opened, it loads the task list from LocalStorage.
3.  If there are no tasks in LocalStorage, the application starts with an empty task list.

### Story 2.2: Search Tasks
*   **As a** user,
*   **I want** to be able to search for tasks by title or keyword,
*   **so that** I can quickly find a specific task.

**Acceptance Criteria:**
1.  A search input field is available on the main dashboard.
2.  As the user types in the search field, the task list is filtered in real-time to show only tasks that match the search term.
3.  The search is case-insensitive.
4.  If the search field is empty, the full task list is displayed.

### Story 2.3: Filter by Status
*   **As a** user,
*   **I want** to be able to filter my tasks by their status,
*   **so that** I can focus on what's important to me at the moment.

**Acceptance Criteria:**
1.  A control is available to filter tasks by status ("All", "Pending", "Completed", "Archived").
2.  Selecting a status filter updates the task list to show only tasks with that status.
3.  The "All" filter shows all tasks regardless of their status.
4.  The filter control clearly indicates the currently active filter.

### Story 2.4: Export Tasks
*   **As a** user,
*   **I want** to be able to export my tasks to a JSON file,
*   **so that** I can back them up or move them to another device.

**Acceptance Criteria:**
1.  An "Export" button is available.
2.  Clicking the "Export" button downloads a JSON file containing all the user's tasks.
3.  The JSON file is well-formed and contains all task data.

### Story 2.5: Import Tasks
*   **As a** user,
*   **I want** to be able to import tasks from a JSON file,
*   **so that** I can restore a backup or add tasks from another source.

**Acceptance Criteria:**
1.  An "Import" button is available that opens a file selection dialog.
2.  The user can select a JSON file to import.
3.  The application provides an option to either merge the imported tasks with the existing tasks or replace them entirely.
4.  The imported tasks are added to the task list and persisted.
5.  The application handles invalid or malformed JSON files gracefully with a user-friendly error message.
