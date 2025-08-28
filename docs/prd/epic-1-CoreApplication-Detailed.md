# Epic 1: Core Application and Task Management

**Goal:** To establish the foundational structure of the application and implement the core task management (CRUD) functionality. This will result in a basic, usable application where users can create, view, edit, and delete tasks.

## User Stories

### Story 1.1: Project Setup
*   **As a** developer,
*   **I want** to set up the initial project structure with Vite, React, and TypeScript,
*   **so that** I have a foundation to build the application on.

**Acceptance Criteria:**
1.  A new Vite project is created with the React and TypeScript template.
2.  The project includes the basic folder structure defined in the PRD.
3.  The application runs successfully in a development environment.
4.  ESLint and Prettier are configured for code quality.

### Story 1.2: Create Task
*   **As a** user,
*   **I want** to be able to create a new task with a title and description,
*   **so that** I can keep track of my to-dos.

**Acceptance Criteria:**
1.  A form is available to enter a new task's title and description.
2.  Submitting the form adds the new task to the task list.
3.  The new task is displayed in the task list.
4.  The task has a default status of "Pending".

### Story 1.3: View Tasks
*   **As a** user,
*   **I want** to see a list of all my tasks,
*   **so that** I can get an overview of what I need to do.

**Acceptance Criteria:**
1.  All created tasks are displayed in a list on the main dashboard.
2.  Each task in the list shows its title and status.
3.  The task list is the default view when the application loads.

### Story 1.4: Update Task
*   **As a** user,
*   **I want** to be able to edit the title and description of an existing task,
*   **so that** I can correct mistakes or add more details.

**Acceptance Criteria:**
1.  An option is available to edit each task in the list.
2.  Selecting the edit option opens a form pre-filled with the task's current title and description.
3.  Submitting the form updates the task in the task list.
4.  The updated task information is reflected in the task list.

### Story 1.5: Change Task Status
*   **As a** user,
*   **I want** to be able to change the status of a task (e.g., from "Pending" to "Completed"),
*   **so that** I can track my progress.

**Acceptance Criteria:**
1.  An option is available to change the status of each task.
2.  The available statuses are "Pending", "Completed", and "Archived".
3.  Changing the status updates the task's status in the task list.

### Story 1.6: Delete Task
*   **As a** user,
*   **I want** to be able to delete a task,
*   **so that** I can remove completed or unnecessary items from my list.

**Acceptance Criteria:**
1.  An option is available to delete each task in the list.
2.  A confirmation prompt is displayed before deleting a task.
3.  Confirming the deletion removes the task from the task list.
