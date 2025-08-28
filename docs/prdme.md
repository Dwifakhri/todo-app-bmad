# Product Requirements Document (PRD)

## 1. Overview

This project is a **frontend application** built with a modern React + TypeScript stack.  
It is designed for **scalability, performance, and maintainability**, with a focus on **clean architecture, reusable components, and developer-friendly workflows**.

---

## 2. Objectives

-   Provide a **responsive and accessible UI** using Tailwind CSS and reusable components.
-   Manage application state efficiently with **Zustand**.
-   Ensure **type safety** across the project with TypeScript (strict mode).
-   Support **task persistence** using LocalStorage with import/export JSON capabilities.
-   Maintain **high code quality** with ESLint, Prettier, and testing via Vitest.
-   Enable **fast builds** and modern developer tooling with Vite and Bun.
-   Ensure **clear collaboration standards** via GitHub, Conventional Commits, and optional CI/CD pipelines.

---

## 3. Feature Requirements

### 3.1 Core Features

1. **Task Management (CRUD)**

    - Create a new task with title, description, and status.
    - Read and display tasks in a list/grid view.
    - Update task properties (edit title, description, or status).
    - Delete tasks from the system.

2. **Task Status**

    - Support multiple statuses: `Pending`, `Completed`, `Archived`.
    - Ability to filter tasks by status.

3. **Search & Filtering**

    - Search tasks by title/keyword.
    - Filter tasks by completion status.
    - Optional: sort tasks by creation date, last updated, or alphabetical order.

4. **Persistence**

    - Store tasks in **LocalStorage**.
    - Automatically load tasks from LocalStorage on app start.

5. **Import/Export**
    - **Export** tasks as a JSON file.
    - **Import** tasks from a JSON file (merge or replace existing).

---

### 3.2 UI Features

-   **Reusable UI components** (Button, Modal, Card, Input, Dropdown).
-   **Layouts** for different sections:
    -   `DashboardLayout` for task management.
    -   `AuthLayout` for future authentication use.
-   **Responsive design** (mobile-first with Tailwind CSS).
-   **Dark mode support** (optional, via Tailwind config).

---

### 3.3 Non-Functional Features

-   **Performance**:
    -   Initial load time < 2s.
    -   State updates < 100ms.
-   **Accessibility**:
    -   WCAG 2.1 AA compliance where applicable.
    -   Keyboard navigation support.
-   **Cross-browser compatibility**: Chrome, Firefox, Edge, Safari (latest versions).
-   **Testing**:
    -   At least 70% coverage for unit and integration tests.
    -   Test core flows (CRUD, persistence, import/export).

---

## 4. Tech Stack

### Core

-   **Language**: TypeScript
-   **Framework**: React + React Router v7
-   **State Management**: Zustand

### UI & Styling

-   **Styling**: Tailwind CSS (custom config)
-   **Component Library**: Tailwind UI
-   **Icons**: Lucide / Heroicons

### Tooling

-   **Build Tool**: Vite
-   **Runtime / Package Manager**: Bun
-   **Linting & Formatting**: ESLint + Prettier (with TypeScript rules)
-   **Type Checking**: TypeScript strict mode
-   **Testing**: Vitest + React Testing Library
-   **Documentation**: Markdown & optional Storybook

### Data & APIs

-   **Persistence**: LocalStorage
-   **API Calls**: Fetch API / Axios wrapper
-   **Import/Export**: JSON file handling

### DevOps & Workflow

-   **Version Control**: Git + GitHub
-   **Commit Convention**: Conventional Commits
-   **CI/CD**: GitHub Actions (optional)

---

## 5. Project Structure

```
frontend-app/
│── public/ # Static assets (favicon, manifest, etc.)
│── src/
│ ├── assets/
| | ├── css/ # Fonts, global styles
| | ├── icons/ # Icons
| | └── images/ # Images
│ ├── components/ # Reusable UI components
│ │ ├── ui/ # Generic UI (Button, Modal, Card, etc.)
│ │ └── features/ # Feature-based components
│ ├── hooks/ # Custom React hooks
│ ├── layouts/ # Application layouts
│ ├── app/ # App-level router components
│ ├── store/ # Zustand store
│ │ └── useTaskStore.ts # Example: task store
│ ├── utils/ # Utility helpers (formatters, validators, etc.)
│ ├── types/ # Global TypeScript types & interfaces
│ ├── root.tsx # Root application component
│ ├── route.ts # Application routes
│ └── app.css # Tailwind CSS entry
│
│── tests/ # Unit & integration tests
│── vite.config.ts # Vite config
│── tsconfig.json # TypeScript config
│── bun.lockb # Bun lockfile
│── package.json # Scripts & dependencies
│── react-router.config # Router configuration
│── .env.example # Example env file
│── .prettierrc # Prettier config
│── README.md # Documentation

```

## 6. Code Standards

### Language & Framework

-   TypeScript + React (with React Router v7)
-   ESLint + Prettier enforced

### Naming Conventions

-   **Components**: `PascalCase` → `TaskList.tsx`
-   **Files/Folders**: `kebab-case` → `task-list.ts`
-   **Variables**: `camelCase` → `userName`
-   **Types & Interfaces**: `PascalCase`
-   **Enums**: `PascalCase`
-   **Constants**: `UPPER_SNAKE_CASE`

---

## 7. Git & Commit Guidelines

We follow **[Conventional Commits](https://www.conventionalcommits.org/)**.

**Commit Types:**

-   `feat`: New feature
-   `fix`: Bug fix
-   `docs`: Documentation update
-   `style`: Formatting / non-functional
-   `refactor`: Refactoring without breaking functionality
-   `test`: Add/update tests
-   `chore`: Maintenance tasks

**Examples:**

-   ✅ `feat(task): add type-safe task filtering`
-   ✅ `fix(auth): resolve token type mismatch`
-   ❌ `update stuff`

---

## 8. Example Code Style

```ts
// ✅ Good
interface User {
    id: string;
    name: string;
    email?: string; // optional
}

type Task = {
    id: string;
    title: string;
    status: TaskStatus;
};

const fetchUser = async (id: string): Promise<User> => {
    const res = await fetch(`/api/users/${id}`);
    return res.json();
};

// ❌ Bad
interface user {
    ID;
    NAME;
}

function getuser(Id) {
    return fetch("/api/users/" + Id);
}
```
