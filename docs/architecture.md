# simple-todo Architecture Document

## Introduction

This document outlines the overall project architecture for simple-todo, including backend systems, shared services, and non-UI specific concerns. Its primary goal is to serve as the guiding architectural blueprint for AI-driven development, ensuring consistency and adherence to chosen patterns and technologies.

**Relationship to Frontend Architecture:**
If the project includes a significant user interface, a separate Frontend Architecture Document will detail the frontend-specific design and MUST be used in conjunction with this document. Core technology stack choices documented herein (see "Tech Stack") are definitive for the entire project, including any frontend components.

### Starter Template or Existing Project
The project is a greenfield project based on the Vite starter template for React and TypeScript.

### Change Log

| Date | Version | Description | Author |
| :--- | :--- | :--- | :--- |
| 2025-08-28 | 1.0 | Initial draft | Gemini |

## High Level Architecture

### Technical Summary
The simple-todo application is a client-side, single-page application (SPA) built with React and TypeScript. It uses Zustand for state management and Tailwind CSS for styling. The architecture is designed for simplicity, performance, and maintainability, with a focus on reusable components and a clean separation of concerns. Data is persisted in the browser's LocalStorage. The project follows a polyrepo structure and is a standalone frontend application.

### High Level Overview
*   **Architectural Style:** Client-Side Application. The application runs entirely in the user's browser and does not have a backend component.
*   **Repository Structure:** Polyrepo. The project is a single, standalone frontend application.
*   **Service Architecture:** Not applicable, as it is a client-side application.
*   **User Interaction Flow:** The user interacts with a single-page application. Tasks are created, updated, and deleted through modal dialogs and in-place editing. The task list updates in real-time based on user actions.
*   **Key Architectural Decisions:**
    *   **React + Vite:** For a fast and modern development experience.
    *   **TypeScript:** For type safety and improved code quality.
    *   **Zustand:** For simple and efficient state management.
    *   **Tailwind CSS:** For a utility-first approach to styling.
    *   **LocalStorage:** For data persistence without a backend.

### High Level Project Diagram
```mermaid
graph TD
    User -->|Interacts with| Browser
    Browser -->|Runs| SPA[Single Page Application (React)]
    SPA -->|Reads/Writes| LocalStorage[(LocalStorage)]
```

### Architectural and Design Patterns
- **Component-Based Architecture:** The UI is built using reusable React components.
- **State Management (Zustand):** A centralized store manages the application state.
- **Utility-First CSS (Tailwind CSS):** Styling is done using utility classes.

## Tech Stack

### Cloud Infrastructure
- **Provider:** None (Client-side application)
- **Key Services:** N/A
- **Deployment Regions:** N/A

### Technology Stack Table

| Category | Technology | Version | Purpose | Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Language** | TypeScript | ~5.2.2 | Primary development language | Strong typing, excellent tooling, team expertise |
| **Framework** | React | ~18.2.0 | UI Framework | Component-based architecture, large ecosystem |
| **Runtime / Package Manager** | Bun | ~1.0.0 | JavaScript runtime and package manager | Fast performance, all-in-one tool |
| **Build Tool** | Vite | ~5.2.0 | Build tool for modern web projects | Fast build times, great developer experience |
| **State Management** | Zustand | ~4.5.0 | State management library | Simple, unopinionated, and scalable |
| **Styling** | Tailwind CSS | ~3.4.1 | Utility-first CSS framework | Rapid UI development, consistent styling |
| **Linting** | ESLint | ~8.57.0 | Code linting | Maintain code quality and consistency |
| **Formatting** | Prettier | ~3.2.5 | Code formatter | Consistent code style |
| **Testing** | Vitest | ~1.2.0 | Test runner | Fast, compatible with Vite |
| **Testing Library** | React Testing Library | ~14.0.0 | Testing utilities for React | Encourages good testing practices |

## Data Models

### Task
**Purpose:** Represents a single to-do item.

**Key Attributes:**
- `id`: `string` - Unique identifier for the task.
- `title`: `string` - The title of the task.
- `description`: `string` - A detailed description of the task.
- `status`: `'Pending' | 'Completed' | 'Archived'` - The current status of the task.

**Relationships:**
- None

## Components

### TaskList
**Responsibility:** Displays a list of tasks.
**Key Interfaces:**
- `tasks`: An array of Task objects to display.
- `onUpdateTask`: A function to call when a task is updated.
- `onDeleteTask`: A function to call when a task is deleted.
**Dependencies:** `TaskItem` component.
**Technology Stack:** React, TypeScript, Tailwind CSS

### TaskItem
**Responsibility:** Displays a single task item.
**Key Interfaces:**
- `task`: The Task object to display.
- `onUpdate`: A function to call when the task is updated.
- `onDelete`: A function to call when the task is deleted.
**Dependencies:** None.
**Technology Stack:** React, TypeScript, Tailwind CSS

### TaskForm
**Responsibility:** A form to create or edit a task.
**Key Interfaces:**
- `onSubmit`: A function to call when the form is submitted.
- `initialData`: (Optional) The initial data for the form fields.
**Dependencies:** None.
**Technology Stack:** React, TypeScript, Tailwind CSS

### Filter
**Responsibility:** Provides controls to filter the task list by status.
**Key Interfaces:**
- `onFilterChange`: A function to call when the filter is changed.
**Dependencies:** None.
**Technology Stack:** React, TypeScript, Tailwind CSS

### Search
**Responsibility:** Provides a search input to filter tasks by keyword.
**Key Interfaces:**
- `onSearch`: A function to call when a search is performed.
**Dependencies:** None.
**Technology Stack:** React, TypeScript, Tailwind CSS

## External APIs
This project does not require any external API integrations.

## Core Workflows

### Create Task Workflow
```mermaid
sequenceDiagram
    User->>TaskForm: Fills in task details
    User->>TaskForm: Clicks "Create Task"
    TaskForm->>Zustand Store: Dispatches "addTask" action with task data
    Zustand Store->>LocalStorage: Updates tasks in LocalStorage
    Zustand Store->>TaskList: Notifies of state change
    TaskList->>User: Displays new task
```

## REST API Spec
This project does not include a REST API.

## Database Schema
The application uses the browser's LocalStorage for persistence. The data is stored as a JSON string under the key `tasks`. The structure of the JSON is an array of Task objects.

```json
[
  {
    "id": "uuid-1",
    "title": "My first task",
    "description": "This is the description for my first task.",
    "status": "Pending"
  },
  {
    "id": "uuid-2",
    "title": "My second task",
    "description": "This is the description for my second task.",
    "status": "Completed"
  }
]
```

## Source Tree
```
simple-todo/
├── public/
│   └── ...
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── TaskList.tsx
│   │   ├── TaskItem.tsx
│   │   ├── TaskForm.tsx
│   │   ├── Filter.tsx
│   │   └── Search.tsx
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── store/
│   │   └── useTaskStore.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── .eslintrc.cjs
├── .prettierrc
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Infrastructure and Deployment

### Infrastructure as Code
- **Tool:** N/A
- **Location:** N/A
- **Approach:** N/A

### Deployment Strategy
- **Strategy:** Manual deployment or simple CI/CD pipeline.
- **CI/CD Platform:** GitHub Actions (optional).
- **Pipeline Configuration:** `.github/workflows/deploy.yml`

### Environments
- **development:** Local development environment run with `bun dev`.
- **production:** Deployed application, e.g., on GitHub Pages, Netlify, or Vercel.

### Environment Promotion Flow
`development` -> `main` branch -> `production`

### Rollback Strategy
- **Primary Method:** Revert the commit and redeploy.
- **Trigger Conditions:** Critical bug in production.
- **Recovery Time Objective:** < 1 hour.

## Error Handling Strategy

### General Approach
- **Error Model:** Using `try...catch` blocks and error boundaries in React.
- **Exception Hierarchy:** N/A (simple error handling).
- **Error Propagation:** Errors are caught at the component level and displayed to the user.

### Logging Standards
- **Library:** `console.error` for development.
- **Format:** Simple string messages.
- **Levels:** `error`.

## Coding Standards

### Core Standards
- **Languages & Runtimes:** TypeScript 5.2.2, Bun 1.0.0
- **Style & Linting:** ESLint and Prettier configuration in the root directory.
- **Test Organization:** Test files are located next to the component files (e.g., `TaskList.test.tsx`).

## Test Strategy and Standards

### Testing Philosophy
- **Approach:** Test-after development.
- **Coverage Goals:** 70% for unit and integration tests.
- **Test Pyramid:** Focus on unit and integration tests.

### Test Types and Organization
- **Unit Tests:**
  - **Framework:** Vitest
  - **File Convention:** `*.test.tsx`
  - **Location:** Next to the component files.
  - **Mocking Library:** Vitest's built-in mocking.
  - **Coverage Requirement:** 70%
- **Integration Tests:**
  - **Scope:** Testing the interaction between multiple components.
  - **Location:** In a separate `tests` directory.

## Security

### Input Validation
- **Validation Library:** None, manual validation.
- **Validation Location:** In the `TaskForm` component.
- **Required Rules:**
  - Task title is required.
  - Task description is optional.

### Secrets Management
- **Development:** N/A
- **Production:** N/A

## Next Steps
- Review the architecture document with the team.
- Begin implementation of the epics and stories defined in the PRD.
- Set up the project structure and initial dependencies.
