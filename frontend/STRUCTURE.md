React Query → server state (API data, caching, fetching)
Jotai → client/global UI state (theme, auth modal, sidebar, filters)


src/
├── app/                          # App-level setup
│   ├── App.tsx                   # Root component
│   ├── router.tsx                # All route definitions
│   └── providers.tsx             # QueryClient, JotaiProvider, etc.
│
├── features/                     # ✅ CORE — Each module lives here
│   ├── auth/
│   │   ├── components/           # LoginForm, LogoutButton
│   │   ├── hooks/                # useLogin, useLogout
│   │   ├── api/                  # authApi.ts (axios calls)
│   │   ├── store/                # authAtoms.ts (Jotai atoms)
│   │   ├── types/                # auth.types.ts
│   │   └── index.ts              # Public exports from this feature
│   │
│   ├── dashboard/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── api/
│   │   └── index.ts
│   │
│   ├── students/
│   │   ├── components/           # StudentTable, StudentCard, StudentForm
│   │   ├── hooks/                # useStudents, useStudentById
│   │   ├── api/                  # studentsApi.ts
│   │   ├── store/                # studentsAtoms.ts
│   │   ├── types/                # student.types.ts
│   │   └── index.ts
│   │
│   ├── teachers/
│   ├── attendance/
│   ├── exams/
│   ├── fees/
│   ├── timetable/
│   ├── notices/
│   └── reports/
│
├── shared/                       # Truly shared across features
│   ├── components/               # Button, Modal, Table, Badge, Spinner
│   ├── hooks/                    # useDebounce, usePagination, useToast
│   ├── layouts/                  # AppLayout, AuthLayout, Sidebar, Navbar
│   ├── store/                    # globalAtoms.ts (theme, sidebar state)
│   ├── types/                    # common.types.ts (ApiResponse, PaginatedResponse)
│   └── utils/                    # formatDate, formatCurrency, cn()
│
├── lib/
│   ├── axios.ts                  # Axios instance + interceptors
│   ├── queryClient.ts            # TanStack QueryClient config
│   └── jotai.ts                  # Jotai store / DevTools setup
│
└── assets/                       # Images, fonts, static files



React Query → server state (API data, caching, fetching)
Jotai → client/global UI state (theme, auth modal, sidebar, filters)
