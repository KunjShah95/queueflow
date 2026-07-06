# QueueFlow AI

**Queue intelligence that respects your time.**

> *"The longest wait isn't the one in line — it's the one where you don't know how long you'll wait."*

## The Story

It started on a Tuesday afternoon.

I was sitting in a crowded clinic waiting room, watching a mother bounce a fussy baby on her knee while her toddler kept tugging at her sleeve. She'd been there for an hour. Her appointment was at 2 PM. It was now 2:47. No one had told her why.

At the counter, a receptionist was apologizing to a man in a suit who was *this close* to missing his next meeting. Three people had been called out of order because their names got lost on a sticky note. A teenager with a sprained wrist had given up and walked out.

And behind it all — the queuing system was just a number on a screen. It knew nothing.

It didn't know the mother had to pick up her other kid by 4. It didn't know the man in the suit had a board meeting. It didn't know the teenager was in pain. It was a counter that went up by one, and it treated every person the same way: as a unit.

That's when the idea hit me: **what if the queue could see?** What if it could predict, adapt, communicate — not as a machine, but as an intelligent system that respects the human beings standing in it?

That's QueueFlow.

Not a ticketing system. Not a number dispenser. An **intelligent queue orchestration engine** that uses AI to predict wait times, optimize staff allocation, and — most importantly — **give people their time back.**

Because a queue isn't just a line of people. It's a line of lives, schedules, responsibilities, and patience wearing thin. The least we can do is respect that.

---

## Table of Contents

- [The Story](#the-story)
- [Why QueueFlow?](#why-queueflow)
- [Architecture Overview](#architecture-overview)
- [System Architecture](#system-architecture)
- [Data Model](#data-model)
- [Tech Stack](#tech-stack)
- [Route Structure](#route-structure)
- [Security & Auth](#security--auth)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Future Scalability](#future-scalability)
- [Roadmap](#roadmap)
- [Contributing](#contributing)

---

## Why QueueFlow?

### The Problem

Waiting rooms, queues, and service bottlenecks are a universal pain point. Every day, millions of people:

- Sit in waiting rooms not knowing if they'll wait 5 minutes or 50
- Get called out of order due to manual errors
- Walk away because the uncertainty isn't worth the wait
- Arrive at appointments only to find the provider is running an hour behind — with no notification

On the business side:

- Staff don't know who's next or what they need
- Managers can't predict demand patterns
- No-shows cost thousands in lost revenue
- There's no data to optimize scheduling

### What Makes QueueFlow Different

| Feature | Traditional Systems | QueueFlow |
|---------|-------------------|-----------|
| **Wait time prediction** | Static estimates | AI-powered, adapting to real-time conditions |
| **Notifications** | None or basic SMS | Multi-channel (Push/SMS/Email) with position updates |
| **No-show handling** | Manual override | Automated re-queue + predictive no-show scoring |
| **Multi-branch visibility** | Siloed per location | Unified dashboard across all branches |
| **Mobile experience** | Separate app required | Browser-first — join via QR code, no download needed |
| **Staff optimization** | Manual assignment | AI-suggested allocation based on demand |
| **Analytics** | Basic counts | Trend analysis, peak hours, satisfaction correlations |

### The Three Portals

QueueFlow serves three distinct users, each with a purpose-built experience:

**🏢 Admin** — Executive dashboard with AI insights, multi-branch queue monitoring, staff analytics, and resource management. Command center for the entire organization.

**👩‍⚕️ Staff** — Schedule management, live queue monitor, consultation workspace, and walk-in registration. Designed for both desktop and tablet.

**👤 Customer** — Book appointments, track queue position in real time, discover services, and receive proactive alerts — all from the browser, no app required.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    User                              │
│  (Admin / Staff / Customer via Browser)              │
└────────────┬────────────────────────┬───────────────┘
             │                        │
     ┌───────▼──────────┐   ┌────────▼──────────┐
     │  Next.js 16      │   │  API Routes        │
     │  (App Router)    │   │  /api/v1/*         │
     │  Frontend Pages  │   │  Route Handlers    │
     │  50+ Static Pages│   │  23 Endpoints      │
     └───────┬──────────┘   └────────┬──────────┘
             │                        │
             └──────────┬─────────────┘
                        │
              ┌─────────▼──────────┐
              │   Service Layer     │
              │  src/server/services│
              │  Business Logic     │
              └─────────┬──────────┘
                        │
              ┌─────────▼──────────┐
              │   Prisma ORM       │
              │   PostgreSQL       │
              │   13 Tables        │
              └────────────────────┘
```

### Frontend Architecture

```
src/app/
├── admin/           # 9 pages — Executive dashboard, queue, branches,
│                    #   insights, resources, performance, customers,
│                    #   payments, settings
├── staff/           # 7 pages — Schedule, queue, consultation,
│                    #   performance, walk-in (2 layouts)
├── customer/        # 7 pages — Dashboard, book, discover, queue,
│                    #   profile, alerts, schedule
├── auth/            # 4 pages — Login, signup, create-account, portal
├── onboarding/      # 3 pages — Welcome, profile, notifications
└── api/v1/          # 23 API route handlers
```

Each portal uses the **server wrapper → client content** pattern:
- `page.tsx` (server) — exports metadata, renders content component
- `Content.tsx` (client, `"use client"`) — interactive UI with hooks, state, animations

---

## System Architecture

### Component Diagram

```mermaid
graph TB
    subgraph "Client"
        B["Browser"]
    end

    subgraph "Next.js 16 Application"
        MW["Middleware
            (Auth Guard)"]
        
        subgraph "Frontend"
            AL["Admin Layout
                Sidebar + Topbar"]
            SL["Staff Layout
                Sidebar + Mobile Nav"]
            CL["Customer Layout
                Top Nav + Mobile Nav"]
            AuL["Auth Layout
                Minimal Center"]
            
            P["50+ Static Pages
                + Dynamic Routes"]
        end

        subgraph "API Layer"
            RH["Route Handlers
                /api/v1/*"]
            AM["API Auth
                JWT Verification"]
            RL["Rate Limiter
                In-Memory"]
        end

        subgraph "Service Layer"
            OS["Organization Service"]
            US["User Service"]
            BS["Branch Service"]
            SVS["Service Catalog"]
            AS["Appointment Service"]
            QS["Queue Service"]
            NS["Notification Service"]
            FS["Feedback Service"]
            PS["Payment Service"]
            AnS["Analytics Service"]
        end

        subgraph "Server Libraries"
            JWT["JWT Auth (jose)"]
            BCR["Password (bcryptjs)"]
            ERR["Error Hierarchy"]
            LOG["Logger (pino)"]
            UTIL["API Utilities"]
        end
    end

    subgraph "Data Layer"
        PR["Prisma ORM v7"]
        PG[("PostgreSQL")]
    end

    subgraph "External"
        ST["Stripe Webhooks"]
    end

    B --> MW
    MW -->|Authenticated| AL
    MW -->|Authenticated| SL
    MW -->|Authenticated| CL
    MW -->|No Session| AuL
    
    P --> AL
    P --> SL
    P --> CL
    
    B --> RH
    RH --> AM
    RH --> RL
    RH --> OS
    RH --> US
    RH --> AS
    RH --> QS
    RH --> NS
    
    OS --> PR
    US --> BCR
    US --> JWT
    AS --> QS
    QS --> NS
    
    PR --> PG
    ST --> PS
```

### Request Flow

```mermaid
sequenceDiagram
    participant U as Browser
    participant MW as Middleware
    participant P as Page
    participant API as API Route
    participant S as Service
    participant DB as PostgreSQL

    Note over U,DB: Page Navigation Flow
    U->>MW: GET /admin/queue
    MW->>MW: Read qflow_session cookie
    MW->>MW: Verify JWT (jose)
    MW->>MW: Check role (ADMIN/OWNER)
    MW->>P: Forward request
    P->>U: Rendered page

    Note over U,DB: API Request Flow
    U->>API: POST /api/v1/appointments
    API->>API: Parse body
    API->>API: Auth check (cookie → JWT)
    API->>S: createAppointment(input)
    S->>S: Conflict detection
    S->>DB: prisma.appointment.findFirst
    DB-->>S: No conflict
    S->>DB: prisma.appointment.create
    DB-->>S: Created appointment
    S-->>API: Appointment result
    API-->>U: { data: { id, ... } }

    Note over U,DB: Error Flow
    U->>API: GET /api/v1/appointments/missing
    API->>S: getAppointmentById()
    S->>DB: prisma.appointment.findFirst
    DB-->>S: null
    S-->>API: Throw NotFoundError
    API-->>U: { error: { code: "NOT_FOUND", ... } }
```

---

## Data Model

```mermaid
erDiagram
    Organization ||--o{ Branch : has
    Organization ||--o{ User : has
    Organization ||--o{ Service : offers
    Organization ||--o{ Appointment : contains
    Organization ||--o{ QueueEntry : contains
    Organization ||--o{ PaymentTransaction : records
    Organization ||--o{ Feedback : receives
    Organization ||--o{ AuditLog : tracks
    Organization ||--o{ StaffService : configures

    Branch ||--o{ User : employs
    Branch ||--o{ Service : provides
    Branch ||--o{ Appointment : hosts
    Branch ||--o{ QueueEntry : manages
    Branch ||--o{ TimeSlot : schedules
    Branch ||--o{ StaffService : scopes

    User ||--o{ Appointment : "books (as customer)"
    User ||--o{ Appointment : "serves (as staff)"
    User ||--o{ QueueEntry : joins
    User ||--o{ Notification : receives
    User ||--o{ PaymentTransaction : pays
    User ||--o{ Feedback : submits
    User ||--o{ AuditLog : performs
    User ||--o{ StaffService : "skilled in"

    Service ||--o{ Appointment : scheduled
    Service ||--o{ QueueEntry : requested
    Service ||--o{ StaffService : links
    
    Appointment ||--o{ PaymentTransaction : billed
    Appointment ||--o{ Feedback : rated

    Organization {
        string id PK
        string name
        string slug UK
        string timezone
        json settings
        string stripeCustomerId UK
    }

    Branch {
        string id PK
        string organizationId FK
        string name
        string address
        float latitude
        float longitude
        boolean isActive
    }

    User {
        string id PK
        string organizationId FK
        string branchId FK
        string email
        string passwordHash
        enum role "OWNER | ADMIN | STAFF | CUSTOMER"
    }

    Appointment {
        string id PK
        string organizationId FK
        string branchId FK
        string customerId FK
        string staffId FK
        datetime startTime
        datetime endTime
        enum status "PENDING | CONFIRMED | IN_PROGRESS | COMPLETED | CANCELLED | NO_SHOW"
    }

    QueueEntry {
        string id PK
        string organizationId FK
        string branchId FK
        string customerId FK
        int ticketNumber
        int position
        enum status "WAITING | CALLED | IN_SERVICE | COMPLETED | SKIPPED | CANCELLED"
    }

    Notification {
        string id PK
        string userId FK
        enum type "APPOINTMENT_REMINDER | QUEUE_CALLED | ..."
        enum channel "PUSH | SMS | EMAIL"
        string title
        string body
        json data
        datetime readAt
    }
```

**13 tables**, each with `organization_id` for multi-tenant isolation. Soft deletes via `deleted_at` on all core entities. Composite indexes on all frequent query patterns.

---

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | Next.js 16 (App Router) | SSR + static generation, Turbopack dev speed |
| **Language** | TypeScript 5 | Type safety across full stack |
| **Styling** | Tailwind CSS v4 | Utility-first design tokens |
| **UI Primitives** | Radix UI | Accessible, headless components |
| **Animation** | Framer Motion | Page transitions, micro-interactions |
| **Charts** | Recharts | Queue analytics visualizations |
| **Maps** | Leaflet + react-leaflet | Multi-branch map view |
| **ORM** | Prisma 7 | Type-safe queries, migrations |
| **Database** | PostgreSQL | Relational integrity, JSON support |
| **Auth** | jose (JWT) + bcryptjs | Stateless auth, secure password hashing |
| **Payments** | Stripe | Subscription billing, payment intents |
| **Logging** | pino + pino-loki | Structured logging, Loki integration |
| **Icons** | Lucide React | Consistent, tree-shakeable icons |
| **Testing** | Vitest + Testing Library | Fast, modern test runner |
| **Validation** | Zod 4 | Schema validation (upcoming) |

---

## Route Structure

### Pages (50+)

```
/                              Marketing landing page
├── /auth/
│   ├── /login                 Sign in (supports ?redirect=)
│   ├── /signup                Create account
│   ├── /create-account        Registration form
│   └── /portal                Staff/Admin portal selector
├── /onboarding/
│   ├── /welcome               First-time user onboarding
│   ├── /profile               Profile setup
│   └── /notifications         Notification preferences
├── /admin/                    (OWNER/ADMIN only)
│   ├── /                      Executive dashboard
│   ├── /queue                 Live queue monitor
│   ├── /branches              Multi-branch map
│   ├── /insights              AI analytics
│   ├── /resources             Staff & capacity management
│   ├── /performance           Staff performance metrics
│   ├── /customers             Customer records
│   ├── /payments              Billing & invoicing
│   └── /settings              Organization configuration
├── /staff/                    (STAFF/ADMIN only)
│   ├── /                      Today's schedule
│   ├── /queue                 Live queue
│   ├── /consultation          Active consultation workspace
│   ├── /performance           Personal metrics
│   ├── /walk-in               Walk-in registration
│   ├── /walk-in-desktop       Walk-in hub (desktop)
│   └── /workspace             Full consultation workspace
└── /customer/                 (authenticated)
    ├── /                      Customer dashboard
    ├── /book                  Book appointment
    ├── /discover              Service discovery
    ├── /queue                 Queue position tracking
    ├── /profile               Profile & preferences
    ├── /alerts                Notification history
    └── /schedule              Upcoming appointments
```

### API Endpoints (23)

```
POST   /api/v1/auth/login           Authenticate user → JWT cookie
POST   /api/v1/auth/register        Create customer account
GET    /api/v1/auth/me              Current user from session
POST   /api/v1/auth/logout          Clear session cookie

GET    /api/v1/organizations        List organizations
POST   /api/v1/organizations        Create organization
GET    /api/v1/organizations/[id]   Get organization
PATCH  /api/v1/organizations/[id]   Update organization
DELETE /api/v1/organizations/[id]   Delete (OWNER only)

GET    /api/v1/branches             List branches
POST   /api/v1/branches             Create branch
GET    /api/v1/branches/[id]        Get branch
PATCH  /api/v1/branches/[id]        Update branch

GET    /api/v1/users                List users
POST   /api/v1/users                Create user
GET    /api/v1/users/[id]           Get user
PATCH  /api/v1/users/[id]           Update user

GET    /api/v1/services             List services
POST   /api/v1/services             Create service
GET    /api/v1/services/[id]        Get service
PATCH  /api/v1/services/[id]        Update service

GET    /api/v1/appointments         List appointments
POST   /api/v1/appointments         Create appointment
GET    /api/v1/appointments/[id]    Get appointment
PATCH  /api/v1/appointments/[id]    Update appointment

GET    /api/v1/queue                List queue entries
POST   /api/v1/queue                Create queue entry
PATCH  /api/v1/queue/[id]           Update queue entry

GET    /api/v1/notifications        List notifications
POST   /api/v1/notifications        Create notification
PATCH  /api/v1/notifications/[id]   Mark as read

POST   /api/v1/feedback             Submit feedback
POST   /api/v1/webhooks/stripe      Stripe webhooks
GET    /api/health                  Health check

GET    /api/v1/analytics            Organization analytics
GET    /api/v1/stats/branch/[id]    Branch-specific stats
GET    /api/v1/stats/staff/[id]     Staff performance stats
```

---

## Security & Auth

### Two-Phase Auth System

**Phase 1 — Demo** (for prototyping): Base64-encoded session cookies via `src/lib/auth.ts`.

**Phase 2 — Production JWT** (active for API and middleware): 
- JWT tokens signed with HS256 via `jose` library
- 24-hour token expiration
- HttpOnly, Secure, SameSite=Lax cookies
- Role-based access control at middleware level

```
Middleware flow:
  Request → Read "qflow_session" cookie → Verify JWT → 
  Extract { userId, organizationId, role, branchId } →
  Route to portal based on role match
```

### Multi-Tenancy

Every database row carries `organization_id`. All service-layer queries filter by it. Cross-tenant data leaks are prevented at the architecture level, not by developer discipline.

### Error Handling

```typescript
AppError (base)
├── NotFoundError      → 404
├── UnauthorizedError  → 401
├── ForbiddenError     → 403
├── ConflictError      → 409
├── ValidationError    → 422
└── RateLimitError     → 429

Response envelope:
  Success: { data: T }
  Failure: { error: { code: string, message: string, details?: any } }
  Status: Never 200 with error body
```

### Rate Limiting

In-memory rate limiter with configurable window and max requests per IP. Configurable per-route thresholds.

---

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 16+
- Stripe account (optional, for payments)

### Installation

```bash
git clone https://github.com/KunjShah95/queueflow.git
cd queueflow
npm install
```

### Environment Variables

Create a `.env` file:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/queueflow"
JWT_SECRET="your-secret-key-at-least-32-chars-long"
STRIPE_SECRET_KEY="sk_test_..."          # Optional
STRIPE_WEBHOOK_SECRET="whsec_..."        # Optional
```

### Database Setup

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### Run Development

```bash
npm run dev        # → http://localhost:3000
npm test           # 155 tests across 19 files
npm run build      # Production build (53 pages)
```

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@queueflow.ai | admin123 |
| Staff | staff@queueflow.ai | admin123 |
| Customer | customer@queueflow.ai | admin123 |

---

## Project Structure

```
queueflow/
├── prisma/
│   ├── schema.prisma          # 13-table data model
│   ├── migrations/            # Migration history
│   └── seed.ts                # Demo data seeder
├── src/
│   ├── app/
│   │   ├── admin/             # Admin portal (9 pages)
│   │   ├── staff/             # Staff portal (7 pages)
│   │   ├── customer/          # Customer portal (7 pages)
│   │   ├── auth/              # Authentication (4 pages)
│   │   ├── onboarding/        # Onboarding flow (3 pages)
│   │   ├── api/v1/            # 23 API route handlers
│   │   ├── layout.tsx         # Root layout + SEO metadata
│   │   ├── robots.ts          # SEO crawl rules
│   │   ├── sitemap.ts         # XML sitemap
│   │   ├── manifest.ts        # PWA manifest
│   │   └── page.tsx           # Marketing homepage
│   ├── components/
│   │   ├── ui/                # Primitives (button, card, badge, etc.)
│   │   ├── shell/             # Layout shell (sidebar, topbar, nav)
│   │   ├── auth/              # Auth components
│   │   ├── marketing/         # Marketing page components
│   │   └── motion/            # Animation components
│   ├── lib/
│   │   ├── api/
│   │   │   ├── client.ts      # Typed fetch wrapper
│   │   │   ├── hooks.ts       # React hooks for all entities
│   │   │   └── data.ts        # Data transformation utilities
│   │   ├── auth.ts            # Demo auth utilities
│   │   └── utils.ts           # cn() helper
│   ├── server/
│   │   ├── db/client.ts       # PrismaClient singleton
│   │   ├── lib/
│   │   │   ├── session.ts     # JWT create/verify (jose)
│   │   │   ├── password.ts    # bcryptjs hash/verify
│   │   │   ├── errors.ts      # AppError hierarchy
│   │   │   ├── api-utils.ts   # Pagination, response helpers
│   │   │   └── logger.ts      # pino structured logging
│   │   ├── services/          # Business logic (9 services)
│   │   └── middleware/
│   │       ├── auth.ts        # API auth helpers
│   │       └── rate-limit.ts  # In-memory rate limiter
│   └── __tests__/             # 19 test files, 155 tests
├── next.config.ts             # SEO headers, image config
├── middleware.ts              # Auth guard for protected routes
└── vitest.config.ts           # Test configuration
```

---

## Future Scalability

QueueFlow is designed for growth at every layer:

### Data Layer
- **Connection pooling**: Prisma + pg with connection pooling for high concurrency
- **Read replicas**: Prisma supports read replicas out of the box — separate read traffic (analytics, dashboards) from writes
- **Sharding**: Organization-level sharding is straightforward — each org's `organization_id` maps to a consistent hash for horizontal scaling
- **Caching layer**: Redis integration point is designed into the service architecture; add Redis for hot queue data, session caching, and real-time wait time calculations

### API Layer
- **Rate limiting**: Already in place per-IP; extend to per-org throttling
- **Caching headers**: Next.js built-in caching for GET endpoints; add `stale-while-revalidate` for dashboard data
- **WebSocket/SSE**: Architecture supports real-time push for queue position updates — SSE is the simplest path, WebSocket via Socket.io for bidirectional needs

### Frontend
- **Code splitting**: Next.js automatically code-splits by route
- **ISR**: Static marketing pages with Incremental Static Regeneration
- **Streaming**: React Server Components streaming for data-heavy dashboards

### Infrastructure
- **Containerization**: Dockerfile ready for container deployment
- **CDN**: Static assets served via CDN (Vercel Edge Network, CloudFront, or Cloudflare)
- **Horizontal scaling**: Stateless design — scale API instances horizontally behind a load balancer
- **Edge**: Middleware runs at the edge (Vercel Edge, Cloudflare Workers) for near-zero latency auth checks

---

## Roadmap

### ✅ Current (v0.1.0)
- [x] Multi-tenant architecture with organization isolation
- [x] Three portal frontends (Admin, Staff, Customer)
- [x] Full REST API with 23 endpoints
- [x] JWT authentication with role-based access control
- [x] Predictive queue management with AI insights
- [x] Appointment scheduling with conflict detection
- [x] Walk-in queue with ticket number and position tracking
- [x] Multi-branch management with interactive map
- [x] Notification system (Push/SMS/Email)
- [x] Stripe payment integration
- [x] Staff performance analytics
- [x] 155 integration tests
- [x] SEO infrastructure (robots, sitemap, metadata, structured data, PWA)

### 🔜 Next (v0.2.0)
- [ ] Real-time queue position updates via Server-Sent Events
- [ ] AI-powered no-show probability scoring
- [ ] Automated wait time predictions with 92%+ accuracy
- [ ] Customer feedback loop with sentiment analysis
- [ ] Multi-language support (i18n)
- [ ] Web dashboard for real-time queue monitoring
- [ ] Email notification templates
- [ ] Mobile push notifications (Firebase Cloud Messaging)
- [ ] Enhanced audit logging with admin actions replay

### 🚀 Medium Term (v0.3.0 — v0.5.0)
- [ ] Redis caching layer for hot queue data
- [ ] Read replica support for analytics queries
- [ ] WebSocket-based real-time collaboration
- [ ] Advanced analytics: trend forecasting, demand prediction
- [ ] Customizable service workflows
- [ ] Resource capacity planning and optimization
- [ ] Staff scheduling with shift management
- [ ] Customer loyalty program integration
- [ ] B2B API with rate limiting and API keys
- [ ] Role-based dashboard customization

### 🌟 Long Term (v1.0.0+)
- [ ] White-label solution for enterprise customers
- [ ] On-premise deployment option
- [ ] AI-driven staff allocation optimization
- [ ] Predictive maintenance alerts
- [ ] Multi-region deployment with data residency
- [ ] Custom reporting engine with drag-and-drop builder
- [ ] Integration marketplace (EHR, CRM, ERP connectors)
- [ ] Mobile SDK for native app integration
- [ ] QueueFlow Marketplace — third-party extensions
- [ ] HIPAA compliance for healthcare deployments
- [ ] SOC 2 Type II certification

---

## Testing

```bash
npm test                     # Run all tests (155 across 19 files)
npm run test:watch           # Watch mode

# Test structure:
src/__tests__/
├── server/
│   ├── lib/                 # Unit tests: session, password, errors, api-utils
│   └── services/            # Integration tests: queue, appointment, notification, analytics
├── components/
│   ├── ui/                  # Component tests: Badge, MetricCard, AiCard
│   ├── admin/               # Page tests: Dashboard, Queue, Insights, Settings
│   └── staff/               # Page tests: Queue, Schedule, Consultation
└── lib/                     # Auth utility tests
```

---

## Contributing

QueueFlow is built with love and TypeScript. If you'd like to contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/amazing-feature`
3. Commit your changes: `git commit -m "feat: add amazing feature"`
4. Push to the branch: `git push origin feat/amazing-feature`
5. Open a pull request

Please ensure all tests pass (`npm test`) and the build succeeds (`npm run build`).

---

## License

MIT © [Kunj Shah](https://github.com/KunjShah95)

---

*Built because waiting rooms shouldn't feel like purgatory.*
