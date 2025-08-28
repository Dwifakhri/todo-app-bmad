## Code Standards

-   **Language**: TypeScript
-   **Framework**: [React + React Router v7]
-   **Linting**: ESLint + Prettier (with TypeScript rules)

---

### Naming Convention

-   **Components**: `PascalCase`
    -   Example: `TaskList.tsx`, `UserProfile.vue`
-   **Files/Folders**: `kebab-case`
    -   Example: `task-list.ts`, `user-service.ts`
-   **Variables**: `camelCase`
    -   Example:
        ```ts
        const userName: string = "Fakhri";
        ```
-   **Types & Interfaces**: `PascalCase`

    -   Example:

        ```ts
        type TaskId = string;

        interface Task {
            id: TaskId;
            title: string;
            completed: boolean;
        }
        ```

-   **Enums**: `PascalCase`
    -   Example:
        ```ts
        enum TaskStatus {
            Pending = "pending",
            Completed = "completed",
            Archived = "archived",
        }
        ```
-   **Constants**: `UPPER_SNAKE_CASE`
    -   Example:
        ```ts
        const API_URL: string = "https://api.example.com";
        ```

---

### Commit Convention

We follow **[Conventional Commits](https://www.conventionalcommits.org/)**:

**Types** include:

-   `feat`: A new feature
-   `fix`: A bug fix
-   `docs`: Documentation changes
-   `style`: Code style (formatting, no logic changes)
-   `refactor`: Code refactor without changing functionality
-   `test`: Adding or modifying tests
-   `chore`: Maintenance tasks

**Examples**:

-   ✅ `feat(task): add type-safe task filtering`
-   ✅ `fix(auth): resolve token type mismatch`
-   ❌ `update stuff`

---

### Example Code Style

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
