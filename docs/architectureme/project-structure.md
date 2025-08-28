## Project structure

```
frontend-app/
│── public/                 # Static assets (favicon, manifest, etc.)
│── src/
│ ├── assets/
| | ├── css/                # Fonts, global styles
| | ├── icons/              # Icons
| | └── images/             # Images
│ ├── components/           # Reusable UI components
│ │ ├── ui/                 # Generic UI (Button, Modal, Card, etc.)
│ │ └── features/           # Feature-based components
│ ├── hooks/                # Custom React hooks
│ ├── layouts/              # App layouts (e.g., DashboardLayout, AuthLayout)
│ ├── app/                  # App components (for React Router)
│ ├── store/                # Zustand state management
│ │ └── useTaskStore.ts     # Example: task store
│ ├── utils/                # Helper functions (formatters, validators, etc.)
│ ├── types/                # Global TypeScript types & interfaces
│ ├── root.tsx              # Root application component
│ ├── route.ts              # Route of the application
│ └── app.css               # Tailwind CSS entry file
│
│── tests/                  # Unit & integration tests
│── vite.config.ts          # Vite configuration
│── tsconfig.json           # TypeScript configuration
│── bun.lockb               # Bun lockfile
│── package.json            # Project metadata & scripts
│── react-router.config     # React router config
│── .env.example            # Example Environment config
│── .prettierc              # prettier config
│── README.md               # Project documentation

```
