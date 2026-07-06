# QueueFlow AI — Agent Guidance

## Project Overview

QueueFlow AI is a predictive queue management system with three portals:
- **Admin** (`/admin/*`): Executive dashboard, queue monitoring, branch map, AI insights, resource management, staff analytics, customer records, payments, settings
- **Staff** (`/staff/*`): Schedule, queue, consultation workspace, performance, walk-in registration (desktop & tablet)
- **Customer** (`/customer/*`): Booking, dashboard, queue status, profile, service discovery, alerts

## Next.js 16 — Key Conventions

This project uses **Next.js 16 App Router** with **Turbopack** (default bundler).

### Client vs Server Components

- Pages that use hooks, event handlers, or browser APIs must start with `"use client"`.
- Most of this project's pages are client components because they use `framer-motion`, state, or interactivity.
- The pattern used throughout: **server wrapper (page.tsx) → client content component (Content.tsx)**.
  - `page.tsx` simply imports and renders the content component.
  - `Content.tsx` has `"use client"` and contains all the UI logic.
  - This keeps the server entry point clean and avoids passing functions (like icon components) as props across the server/client boundary.
- Example: `admin/page.tsx` → renders `<ExecutiveDashboardContent />`, where `ExecutiveDashboardContent.tsx` has `"use client"`.

### Layouts

- Admin layout (`admin/layout.tsx`) is a client component with sidebar navigation.
- Staff layout (`staff/layout.tsx`) is a client component with bottom mobile nav + sidebar.
- Customer layout (`customer/layout.tsx`) is a client component with customer nav bar.
- Auth layout (`auth/layout.tsx`) is a server component (no interactivity needed).

### Routing Structure

```
src/app/
├── admin/              # 9 pages: dashboard, queue, branches, insights, resources, performance, customers, payments, settings
│   ├── layout.tsx      # Sidebar navigation (client)
│   └── page.tsx        → ExecutiveDashboardContent.tsx
├── staff/              # 6 pages: dashboard, queue, consultation, performance, walk-in, walk-in-desktop
├── customer/           # 6 pages: dashboard, book, discover, queue, profile, alerts
├── auth/               # 4 pages: login, create-account, signup, portal
├── onboarding/         # 3 pages: welcome, profile, notifications
└── page.tsx            # Marketing landing page
```

## Libraries & Patterns

| Library | Usage |
|---------|-------|
| `framer-motion` | Page transitions, card animations, micro-interactions |
| `lucide-react` | All icons — import individually, not as a whole library |
| `leaflet` + `react-leaflet` | Interactive branch map on `/admin/branches` |
| `recharts` | Charts in admin dashboard and AI insights |
| `class-variance-authority` + `tailwind-merge` | UI component variants (via `cn()` in `@/lib/utils`) |
| `@radix-ui/*` | Accessible primitives (accordion, avatar, dialog, dropdown, progress, select, separator, switch, tabs, tooltip) |

### Component Conventions

- **UI components** in `@/components/ui/` are client components (use `forwardRef`).
- **Shell components** in `@/components/shell/` (topbar, sidebar, navs).
- **Custom components**: `metric-card.tsx`, `ai-card.tsx`, `motion.tsx`, `onboarding/stepper.tsx`.
- All UI components use Tailwind CSS v4 with a custom design token system (`bg-app-bg`, `text-ink`, `text-ink-muted`, `border-app-border`, `brand-*`, `success-*`, `warn-*`, `danger-*`).

### Dynamic Imports

Client-only libraries (Leaflet) must be dynamically imported with `ssr: false`:
```tsx
const LeafletMap = dynamic(() => import("./LeafletBranchMap"), { ssr: false });
```

Test the same pattern for any other browser-only library.

## Auth System

- **Middleware-based** (`middleware.ts` at project root).
- Protects `/admin/*`, `/staff/*`, `/customer/*`, `/onboarding/*`.
- Uses demo cookie auth (base64-encoded session, not production-grade).
- **Login flow**: `/auth/login` reads `?redirect=` param → sets cookie → redirects.
- **Demo accounts**:
  - `admin@queueflow.ai` / `admin123` → admin role
  - `staff@queueflow.ai` / `staff123` → staff role
  - Any valid email + 3+ char password → customer role
- Auth utilities in `@/lib/auth.ts`: `authenticate()`, `encodeSession()`, `parseSession()`, `clearSessionCookie()`.

## Testing

- **Framework**: Vitest + @testing-library/react + @testing-library/jest-dom + jsdom.
- **Config**: `vitest.config.ts` at project root.
- **Setup**: `src/__tests__/setup.ts` (imports jest-dom matchers).
- **Run**: `npm test` (vitest run), `npm run test:watch` (vitest watch mode).
- **Pattern**: Mock `framer-motion` in component tests:
  ```tsx
  vi.mock("framer-motion", () => ({
    motion: { div: ({ children, ...props }: any) => <div {...props}>{children}</div> },
    AnimatePresence: ({ children }: any) => <>{children}</>,
  }));
  ```
- **Locating tests**: `src/__tests__/` mirrors the `src/` structure: `lib/`, `components/ui/`, `components/admin/`, `components/staff/`.

## Build & Commands

```bash
npm run dev        # Development server (Turbopack)
npm run build      # Production build (35 static pages)
npm run start      # Production server
npm run lint       # ESLint (not auto-run during build)
npm test           # Vitest (98 tests across 11 files)
```

## Important Notes

- Do **not** install packages globally — always use `npm install` with `-D` for dev dependencies.
- Do **not** use `next lint` — ESLint is run directly via `eslint`.
- Do **not** use `any` type casts — prefer proper types or generics.
- Do **not** re-implement what exists: reuse `MetricCard`, `AiCard`, `Badge`, `Card`, `Topbar`, etc.
- Build runs `next build` — lint is separate (no longer auto-runs during build in Next.js 16).
