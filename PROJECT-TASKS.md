# Restaurant Management System — Project Task Plan

Master task document for building the full-stack restaurant POS app. Tasks are grouped by **user story**, numbered for execution (`T-001`, `T-002`, …), and tracked with checkboxes.

**Related docs:** [Architecture.md](Architecture.md) · [Features.md](Features.md)

---

## How to use this document

1. **Execute a task** — Tell the agent: *"Execute T-014"* or *"Execute task T-014"*.
2. **Status updates** — When a task is finished, the agent marks it `[x]` here and checks off subtasks and acceptance criteria.
3. **Dependencies** — Do not start a task until its **Depends on** tasks are `[x]` complete.
4. **Scope** — **MVP** tasks are required for Version 1. **V2** and **Future** tasks are labeled and can wait.

### Status legend

| Mark | Meaning |
|------|---------|
| `[ ]` | Not started |
| `[~]` | In progress |
| `[x]` | Complete |
| `[—]` | Cancelled / deferred |

### Release labels

| Label | Meaning |
|-------|---------|
| **MVP** | Version 1 — daily operations |
| **V2** | Version 2 — enhancements |
| **Future** | Backlog — not in current architecture scope |

---

## Progress summary

| Release | Total | Done | In progress | Remaining |
|---------|-------|------|-------------|-----------|
| MVP | 42 | 8 | 0 | 34 |
| V2 | 14 | 0 | 0 | 14 |
| Future | 6 | 0 | 0 | 6 |
| **All** | **62** | **8** | **0** | **54** |

*Update this table when tasks are completed.*

### Quick index (MVP tasks)

| ID | Task | Story |
|----|------|-------|
| T-001 | Server project scaffold | US-00 |
| T-002 | Client project scaffold | US-00 |
| T-003 | MongoDB connection & collection helpers | US-00 |
| T-004 | Express API foundation | US-00 |
| T-005 | Client root layout, theme & global styles | US-00 |
| T-006 | API client helpers (`lib/api.js`) | US-00 |
| T-007 | Better Auth setup | US-00 |
| T-008 | Dashboard route protection | US-00 |
| T-009 | Public site layout & home page | US-01 |
| T-010 | Menu API — public & admin endpoints | US-02, US-03 |
| T-011 | Public menu page (`/menu`) | US-02 |
| T-012 | Admin menu list page | US-03 |
| T-013 | Add menu item (form + API integration) | US-03 |
| T-014 | Edit menu item | US-03 |
| T-015 | Disable menu item (soft delete) | US-03 |
| T-016 | Tables API endpoints | US-04 |
| T-017 | Dashboard tables list & status update | US-04 |
| T-018 | Create table (form + API) | US-04 |
| T-019 | Orders API — CRUD & status workflow | US-05, US-06 |
| T-020 | Active orders list page | US-05 |
| T-021 | Order detail page | US-05 |
| T-022 | Create dine-in order | US-05 |
| T-023 | Create takeaway order | US-05 |
| T-024 | Auto table status on order & payment | US-04, US-05 |
| T-025 | Reservations API endpoints | US-07, US-08 |
| T-026 | Public reservation form (`/reserve`) | US-07 |
| T-027 | Reservation confirmation UX | US-07 |
| T-028 | Dashboard reservations list | US-08 |
| T-029 | Confirm reservation & assign table | US-08 |
| T-030 | Cancel reservation | US-08 |
| T-031 | Mark guest seated | US-08 |
| T-032 | Bills API endpoints | US-09 |
| T-033 | Bills list page | US-09 |
| T-034 | Generate bill from order | US-09 |
| T-035 | Apply tax on bill | US-09 |
| T-036 | Record payment & free table | US-09 |
| T-037 | Staff login page | US-10 |
| T-038 | Dashboard shell & sidebar navigation | US-10 |
| T-039 | Role-based nav visibility | US-10 |
| T-040 | Dashboard overview page | US-10 |
| T-041 | Responsive mobile layouts (public + dashboard) | US-01 |
| T-042 | End-to-end MVP smoke test & seed data | US-00 |

---

## US-00 — Development foundation

> **As a developer**, I need a working project skeleton so features can be built on a consistent stack.

**Release:** MVP  
**Feature refs:** Infrastructure (Architecture §4, §9)

---

### T-001 — Server project scaffold

| Field | Value |
|-------|-------|
| **Status** | `[x]` Complete |
| **Release** | MVP |
| **Depends on** | — |

**Subtasks**

- [x] Create `server/package.json` with Express and `mongodb` dependencies
- [x] Create `server/index.js` entry point that starts HTTP server on `PORT`
- [x] Add `server/.env.example` with `PORT`, `MONGODB_URI`
- [x] Add npm scripts: `start`, `dev` (e.g. nodemon)

**Acceptance criteria**

- [x] `npm install` and `npm run dev` start the server without errors
- [x] Server listens on configured port (default `4000`)
- [x] Health route `GET /api/health` returns `{ ok: true }`

---

### T-002 — Client project scaffold

| Field | Value |
|-------|-------|
| **Status** | `[x]` Complete |
| **Release** | MVP |
| **Depends on** | — |

**Subtasks**

- [x] Create Next.js App Router app in `client/` (JavaScript only)
- [x] Install and configure Tailwind CSS + DaisyUI
- [x] Add `client/.env.local.example` with `NEXT_PUBLIC_API_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`
- [x] Verify `npm run dev` starts on port `3000`

**Acceptance criteria**

- [x] No TypeScript files (`*.ts`, `*.tsx`) in the project
- [x] App Router structure exists: `client/app/`
- [x] Tailwind utilities render correctly on a test page

---

### T-003 — MongoDB connection & collection helpers

| Field | Value |
|-------|-------|
| **Status** | `[x]` Complete |
| **Release** | MVP |
| **Depends on** | T-001 |

**Subtasks**

- [x] Connect to MongoDB via native `MongoClient` on server startup
- [x] Add helper to get `Db` and named collections
- [x] Define collection names: `menu`, `tables`, `orders`, `reservations`, `bills`
- [x] Handle connection errors gracefully (log + exit or retry)

**Acceptance criteria**

- [x] Server connects to `MONGODB_URI` on startup
- [x] Connection failure produces a clear error message
- [x] No Mongoose or ORM used

---

### T-004 — Express API foundation

| Field | Value |
|-------|-------|
| **Status** | `[x]` Complete |
| **Release** | MVP |
| **Depends on** | T-001, T-003 |

**Subtasks**

- [x] Enable CORS for client origin
- [x] Add `express.json()` body parser
- [x] Add centralized error handler returning `{ error: "message" }`
- [x] Add 404 handler for unknown `/api/*` routes
- [x] All routes live in `server/index.js` (no routes/ folder)

**Acceptance criteria**

- [x] Invalid JSON body returns 400 with `{ error: ... }`
- [x] Unknown API route returns 404 JSON error
- [x] Client can call `/api/health` cross-origin during dev

---

### T-005 — Client root layout, theme & global styles

| Field | Value |
|-------|-------|
| **Status** | `[x]` Complete |
| **Release** | MVP |
| **Depends on** | T-002 |

**Subtasks**

- [x] Configure Plus Jakarta Sans via `next/font/google` in root layout
- [x] Set DaisyUI custom theme (`restaurant`) in `tailwind.config.js`
- [x] Add `globals.css` with base styles
- [x] Set `data-theme="restaurant"` on `<html>`

**Acceptance criteria**

- [x] Plus Jakarta Sans is the primary font across the app
- [x] DaisyUI components (`btn`, `card`) render with the custom theme
- [x] Root layout wraps all routes

---

### T-006 — API client helpers

| Field | Value |
|-------|-------|
| **Status** | `[x]` Complete |
| **Release** | MVP |
| **Depends on** | T-002, T-004 |

**Subtasks**

- [x] Create `client/lib/api.js` with base URL from `NEXT_PUBLIC_API_URL`
- [x] Add helpers: `apiGet`, `apiPost`, `apiPut`, `apiPatch`, `apiDelete`
- [x] Parse JSON responses and throw on non-OK status with error message
- [x] Add `client/lib/constants.js` for shared enums (order status, table status, etc.)

**Acceptance criteria**

- [x] Helpers prepend `/api` correctly
- [x] API errors surface `{ error }` message from server
- [x] Helpers work from both Server and Client Components where applicable

---

### T-007 — Better Auth setup

| Field | Value |
|-------|-------|
| **Status** | `[x]` Complete |
| **Release** | MVP |
| **Depends on** | T-002, T-003 |

**Subtasks**

- [x] Configure Better Auth in `client/lib/auth.js`
- [x] Add auth API route handler at `app/api/auth/[...all]/route.js`
- [x] Store users/sessions (per Better Auth + MongoDB adapter if used)
- [x] Support staff roles: `admin`, `manager`, `waiter`, `kitchen`
- [x] Document how to create the first admin user

**Acceptance criteria**

- [x] Staff can sign up / sign in via Better Auth endpoints
- [x] Session persists across page reloads
- [x] User record includes a `role` field

---

### T-008 — Dashboard route protection

| Field | Value |
|-------|-------|
| **Status** | `[x]` Complete |
| **Release** | MVP |
| **Depends on** | T-007 |

**Subtasks**

- [x] Add `client/proxy.js` to protect `/dashboard/*` (Next.js 16 proxy)
- [x] Redirect unauthenticated users to `/login`
- [x] Add server-side session check helper in `client/lib/auth.js` (or equivalent)
- [x] Block non-staff roles from dashboard if needed

**Acceptance criteria**

- [x] Unauthenticated visit to `/dashboard` redirects to `/login`
- [x] Authenticated staff can access `/dashboard`
- [x] Public routes (`/`, `/menu`, `/reserve`) remain accessible without login

---

### T-042 — End-to-end MVP smoke test & seed data

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-001 through T-041 |

**Subtasks**

- [ ] Add seed script or documented manual seed steps (menu items, tables, staff user)
- [ ] Walk through full dine-in flow: order → bill → payment → table free
- [ ] Walk through reservation flow: submit → confirm → seated
- [ ] Walk through public menu and home page
- [ ] Fix any blocking bugs found during smoke test

**Acceptance criteria**

- [ ] All MVP tasks T-001–T-041 marked `[x]`
- [ ] Core flows work without console errors
- [ ] README or this doc notes how to seed dev data

---

## US-01 — Customer visits the restaurant website

> **As a customer**, I want a welcoming home page so I can learn about the restaurant and navigate to the menu or reservations.

**Release:** MVP  
**Feature refs:** F-39 (Home Page), F-40 (Responsive Mobile Layout)

---

### T-009 — Public site layout & home page

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-005, T-006 |

**Subtasks**

- [ ] Create route group `app/(public)/` with shared layout
- [ ] Build `PublicNav` with links to Home, Menu, Reserve
- [ ] Build home page (`/`) with restaurant name, hours, hero, CTA buttons
- [ ] Add footer with basic contact info

**Acceptance criteria**

- [ ] `/` loads without authentication
- [ ] Navigation links reach `/menu` and `/reserve`
- [ ] Page uses DaisyUI components and restaurant theme

---

### T-041 — Responsive mobile layouts (public + dashboard)

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-009, T-038 |

**Subtasks**

- [ ] Public pages readable on phone (320px+): home, menu, reserve
- [ ] Dashboard sidebar collapses to drawer/hamburger on small screens
- [ ] Touch targets ≥ 44px for primary actions
- [ ] Tables and lists scroll horizontally or stack on mobile where needed

**Acceptance criteria**

- [ ] No horizontal overflow on mobile for public pages
- [ ] Dashboard usable on tablet portrait width
- [ ] F-40 acceptance: all public pages work well on phones

---

## US-02 — Customer browses the menu

> **As a customer**, I want to view the menu by category so I can see what's available and how much items cost.

**Release:** MVP  
**Feature refs:** F-1 (Public Menu Browse)

---

### T-010 — Menu API — public & admin endpoints

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-004 |

**Subtasks**

- [ ] `GET /api/menu` — return active items only, sorted by category
- [ ] `GET /api/menu/all` — return all items (including inactive); staff auth required
- [ ] `POST /api/menu` — create item (name, category, price, description, active, optional imageUrl)
- [ ] `PUT /api/menu/:id` — update item
- [ ] `DELETE /api/menu/:id` — soft-disable (`active: false`)
- [ ] Validate required fields; return 400 `{ error }` on invalid input

**Acceptance criteria**

- [ ] Public endpoint never returns `active: false` items
- [ ] Admin write endpoints reject unauthenticated requests
- [ ] Document shape matches Architecture §5.1

---

### T-011 — Public menu page

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-006, T-010, T-009 |

**Subtasks**

- [ ] Create `app/(public)/menu/page.js`
- [ ] Fetch active menu server-side via `GET /api/menu`
- [ ] Group items by category
- [ ] Display name, price, description per item
- [ ] Show empty state when no items exist

**Acceptance criteria**

- [ ] `/menu` shows only active items
- [ ] Items grouped by category with clear headings
- [ ] Prices formatted consistently (e.g. `$12.99`)

---

## US-03 — Staff manages the menu

> **As an admin or manager**, I want to add, edit, and disable menu items so the restaurant menu stays accurate.

**Release:** MVP  
**Feature refs:** F-2, F-3, F-4, F-5

---

### T-012 — Admin menu list page

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-008, T-010 |

**Subtasks**

- [ ] Create `app/dashboard/menu/page.js`
- [ ] Fetch all items via `GET /api/menu/all`
- [ ] Table/grid: name, category, price, active status
- [ ] Link/button to add new item
- [ ] Row actions: edit, disable

**Acceptance criteria**

- [ ] Inactive items visible in dashboard list
- [ ] Only `admin` and `manager` can access (others redirected or hidden)
- [ ] F-5 satisfied: full menu management view

---

### T-013 — Add menu item

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-012 |

**Subtasks**

- [ ] Build `MenuItemForm` component (client component)
- [ ] Fields: name, category, price, description, active toggle
- [ ] Submit calls `POST /api/menu`
- [ ] Show success/error feedback; redirect or refresh list

**Acceptance criteria**

- [ ] New item appears in admin list after save
- [ ] New active item appears on public `/menu`
- [ ] Validation errors displayed inline or via alert

---

### T-014 — Edit menu item

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-013 |

**Subtasks**

- [ ] Edit page or modal at `dashboard/menu/[id]` (or inline edit)
- [ ] Pre-fill form from existing item
- [ ] Submit calls `PUT /api/menu/:id`
- [ ] Changes reflect on public menu when item is active

**Acceptance criteria**

- [ ] Updated name/price/category visible on admin list and public menu
- [ ] F-3 satisfied

---

### T-015 — Disable menu item (soft delete)

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-012 |

**Subtasks**

- [ ] Disable action calls `DELETE /api/menu/:id`
- [ ] Confirm dialog before disabling
- [ ] Disabled items show inactive badge in admin list
- [ ] Optional: re-enable via edit form (`active: true`)

**Acceptance criteria**

- [ ] Disabled item removed from public `/menu`
- [ ] Item still visible in admin list as inactive
- [ ] F-4 satisfied

---

## US-04 — Staff manages restaurant tables

> **As staff**, I want to view and manage tables so I know which seats are free, occupied, or reserved.

**Release:** MVP  
**Feature refs:** F-8, F-9, F-10, F-11

---

### T-016 — Tables API endpoints

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-004 |

**Subtasks**

- [ ] `GET /api/tables` — list all tables
- [ ] `POST /api/tables` — create (number, seats, zone, status default `free`)
- [ ] `PATCH /api/tables/:id` — update status and/or details
- [ ] Validate zone enum: `Indoor`, `Patio`, `Bar`
- [ ] Validate status enum: `free`, `occupied`, `reserved`

**Acceptance criteria**

- [ ] Document shape matches Architecture §5.2
- [ ] Duplicate table numbers rejected with 400 error
- [ ] Staff auth required for write operations

---

### T-017 — Dashboard tables list & status update

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-008, T-016 |

**Subtasks**

- [ ] Create `app/dashboard/tables/page.js`
- [ ] Grid/list: table number, seats, zone, status badge
- [ ] Status color coding (free / occupied / reserved)
- [ ] Manual status dropdown or buttons → `PATCH /api/tables/:id`

**Acceptance criteria**

- [ ] F-9, F-10 satisfied
- [ ] `admin`, `manager`, `waiter` can view; write access per role rules
- [ ] Status change persists after page refresh

---

### T-018 — Create table

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-017 |

**Subtasks**

- [ ] `TableForm` component: number, seats, zone
- [ ] Submit → `POST /api/tables`
- [ ] New table appears in list with status `free`

**Acceptance criteria**

- [ ] F-8 satisfied
- [ ] Only `admin` and `manager` can create tables

---

### T-024 — Auto table status on order & payment

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-019, T-036 |

**Subtasks**

- [ ] On dine-in order create: set linked table to `occupied`
- [ ] On bill paid: set linked table to `free`
- [ ] On order cancel (if implemented): free table if applicable
- [ ] On reservation confirm with table: set table to `reserved` (coordinate with T-029)

**Acceptance criteria**

- [ ] F-11 satisfied
- [ ] Table status on dashboard updates without manual intervention
- [ ] Takeaway orders do not affect any table

---

## US-05 — Waiter creates and manages orders

> **As a waiter**, I want to create orders and track their progress so food gets to the right table or customer.

**Release:** MVP  
**Feature refs:** F-14, F-15, F-17, F-18

---

### T-019 — Orders API — CRUD & status workflow

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-004, T-010, T-016 |

**Subtasks**

- [ ] `GET /api/orders` — list with filters (status, date, type)
- [ ] `GET /api/orders/:id` — single order with items
- [ ] `POST /api/orders` — create dine-in or takeaway; auto-calc subtotal; generate `orderNumber`
- [ ] `PATCH /api/orders/:id` — update status and/or items
- [ ] Status flow: `pending` → `preparing` → `ready` → `served` | `cancelled`
- [ ] Snapshot item name/price from menu at order time

**Acceptance criteria**

- [ ] Document shape matches Architecture §5.3
- [ ] Dine-in requires valid `tableId`; takeaway has `tableId: null`
- [ ] Invalid status transitions return 400

---

### T-020 — Active orders list page

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-008, T-019 |

**Subtasks**

- [ ] Create `app/dashboard/orders/page.js`
- [ ] List today's orders with status, type, table, order number
- [ ] Filters: status, type, table
- [ ] Link to order detail and create new order

**Acceptance criteria**

- [ ] F-17 satisfied
- [ ] List updates after creating or updating an order
- [ ] Kitchen role can access this page

---

### T-021 — Order detail page

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-020 |

**Subtasks**

- [ ] Create `app/dashboard/orders/[id]/page.js`
- [ ] Show items, quantities, subtotal, table, timestamps, order number
- [ ] Status stepper or buttons for workflow transitions
- [ ] `PATCH /api/orders/:id` on status change

**Acceptance criteria**

- [ ] F-16, F-18 satisfied
- [ ] Status history or `updatedAt` visible
- [ ] Kitchen can move order through preparing → ready

---

### T-022 — Create dine-in order

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-020, T-024 |

**Subtasks**

- [ ] Create order form: select table, add menu items with qty
- [ ] Show running subtotal
- [ ] Submit → `POST /api/orders` with `type: "dine-in"`
- [ ] Redirect to order detail on success

**Acceptance criteria**

- [ ] F-14 satisfied
- [ ] Table becomes `occupied` after order creation
- [ ] Only free/appropriate tables selectable

---

### T-023 — Create takeaway order

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-020 |

**Subtasks**

- [ ] Reuse order form without table selection
- [ ] Submit → `POST /api/orders` with `type: "takeaway"`
- [ ] Takeaway badge visible in orders list

**Acceptance criteria**

- [ ] F-15 satisfied
- [ ] No table linked; no table status change

---

## US-06 — Kitchen staff updates order status

> **As kitchen staff**, I want a clear view of orders to prepare so I can mark them ready for service.

**Release:** MVP (basic); V2 (dedicated view)  
**Feature refs:** F-16 (shared with US-05), F-21 (V2)

*MVP is covered by T-020 and T-021 with kitchen role access. V2 adds a dedicated kitchen queue.*

---

### T-043 — Kitchen-only view *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-021, T-039 |

**Subtasks**

- [ ] Create `app/dashboard/orders/kitchen/page.js`
- [ ] Show only `pending` and `preparing` orders, large readable cards
- [ ] Quick actions: start preparing, mark ready
- [ ] Hide billing/menu nav for `kitchen` role

**Acceptance criteria**

- [ ] F-21 satisfied
- [ ] High contrast, large text for kitchen display
- [ ] Kitchen role lands here or sees it prominently in nav

---

## US-07 — Customer books a table online

> **As a customer**, I want to submit a reservation request so I can dine at the restaurant at my preferred time.

**Release:** MVP  
**Feature refs:** F-23, F-24

---

### T-025 — Reservations API endpoints

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-004, T-016 |

**Subtasks**

- [ ] `GET /api/reservations` — list (admin; filter by date, status)
- [ ] `POST /api/reservations` — public create (name, phone, email, date, time, partySize, notes)
- [ ] `PATCH /api/reservations/:id` — confirm, assign table, cancel, seated, no-show
- [ ] Default status on create: `pending`

**Acceptance criteria**

- [ ] Document shape matches Architecture §5.4
- [ ] Public POST works without auth
- [ ] Admin PATCH requires staff auth

---

### T-026 — Public reservation form

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-009, T-025 |

**Subtasks**

- [ ] Create `app/(public)/reserve/page.js`
- [ ] Form fields: date, time, party size, name, phone, email, notes
- [ ] Client-side validation for required fields
- [ ] Submit → `POST /api/reservations`

**Acceptance criteria**

- [ ] F-23 satisfied
- [ ] `/reserve` accessible without login
- [ ] Invalid input shows friendly errors

---

### T-027 — Reservation confirmation UX

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-026 |

**Subtasks**

- [ ] After successful submit, show confirmation message (not just redirect)
- [ ] Message states booking is **pending staff approval**
- [ ] Optionally show reservation reference/id

**Acceptance criteria**

- [ ] F-24 satisfied
- [ ] User cannot edit reservation from public UI after submit (MVP)

---

## US-08 — Staff manages reservations

> **As staff**, I want to review and act on reservations so guests are seated smoothly.

**Release:** MVP  
**Feature refs:** F-25, F-26, F-27, F-28

---

### T-028 — Dashboard reservations list

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-008, T-025 |

**Subtasks**

- [ ] Create `app/dashboard/reservations/page.js`
- [ ] List reservations with date, time, party size, customer, status
- [ ] Filter by date and status

**Acceptance criteria**

- [ ] F-25 satisfied
- [ ] Pending reservations clearly highlighted

---

### T-029 — Confirm reservation & assign table

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-028, T-024 |

**Subtasks**

- [ ] Confirm action → status `confirmed`, optional `tableId`
- [ ] If table assigned, set table status to `reserved`
- [ ] UI to pick available table from dropdown

**Acceptance criteria**

- [ ] F-26 satisfied
- [ ] Confirmed reservation shows assigned table number

---

### T-030 — Cancel reservation

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-028 |

**Subtasks**

- [ ] Cancel action → status `cancelled`
- [ ] Free linked table if it was `reserved`
- [ ] Confirm dialog before cancel

**Acceptance criteria**

- [ ] F-27 satisfied
- [ ] Cancelled reservations remain in list with badge

---

### T-031 — Mark guest seated

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-029 |

**Subtasks**

- [ ] Seated action → reservation status `seated`
- [ ] Linked table → `occupied`

**Acceptance criteria**

- [ ] F-28 satisfied
- [ ] Table and reservation statuses consistent on dashboard

---

## US-09 — Staff handles billing and payments

> **As a manager**, I want to generate bills and record payments so dine-in and takeaway orders are closed properly.

**Release:** MVP  
**Feature refs:** F-32, F-33, F-35, F-36

---

### T-032 — Bills API endpoints

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-004, T-019 |

**Subtasks**

- [ ] `GET /api/bills` — list (filter by paymentStatus)
- [ ] `GET /api/bills/:id` — single bill
- [ ] `POST /api/bills` — create from order (copy subtotal)
- [ ] `PATCH /api/bills/:id` — apply tax, record payment
- [ ] Payment methods: `cash`, `card`, `upi`
- [ ] Payment status: `unpaid`, `paid`, `partial`

**Acceptance criteria**

- [ ] Document shape matches Architecture §5.5
- [ ] One bill per order (duplicate creation rejected)
- [ ] Total = subtotal + tax - discount (discount 0 for MVP)

---

### T-033 — Bills list page

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-008, T-032 |

**Subtasks**

- [ ] Create `app/dashboard/billing/page.js`
- [ ] List bills: order number, total, payment status, date
- [ ] Filter by unpaid / paid
- [ ] Link to bill detail

**Acceptance criteria**

- [ ] F-36 satisfied
- [ ] Only `admin` and `manager` access billing

---

### T-034 — Generate bill from order

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-033, T-021 |

**Subtasks**

- [ ] "Generate bill" action on served (or ready) orders
- [ ] `POST /api/bills` with `orderId`
- [ ] Redirect to bill detail

**Acceptance criteria**

- [ ] F-32 satisfied
- [ ] Bill subtotal matches order subtotal

---

### T-035 — Apply tax on bill

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-034 |

**Subtasks**

- [ ] Configurable tax rate (env var or constant, e.g. 8%)
- [ ] Bill detail shows subtotal, tax line, total
- [ ] Tax calculated on bill create or via PATCH

**Acceptance criteria**

- [ ] F-33 satisfied
- [ ] Tax amount and total displayed clearly

---

### T-036 — Record payment & free table

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-035, T-024 |

**Subtasks**

- [ ] Payment form: method selection (cash/card/upi)
- [ ] `PATCH /api/bills/:id` → `paymentStatus: paid`, `paidAt`, `paymentMethod`
- [ ] Trigger table free for linked dine-in order

**Acceptance criteria**

- [ ] F-35 satisfied
- [ ] Paid bill shows method and timestamp
- [ ] Dine-in table returns to `free`

---

## US-10 — Staff logs in and uses the dashboard

> **As staff**, I want secure login and role-appropriate navigation so I only see what I need for my job.

**Release:** MVP  
**Feature refs:** F-42, F-43, F-44, F-45

---

### T-037 — Staff login page

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-007 |

**Subtasks**

- [ ] Create `app/login/page.js`
- [ ] Email/password form wired to Better Auth
- [ ] Redirect to `/dashboard` on success
- [ ] Show error on invalid credentials

**Acceptance criteria**

- [ ] F-42 satisfied
- [ ] Unauthenticated users can access `/login`
- [ ] Successful login establishes session

---

### T-038 — Dashboard shell & sidebar navigation

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-008, T-005 |

**Subtasks**

- [ ] Create `app/dashboard/layout.js` with sidebar
- [ ] Nav links: Overview, Menu, Tables, Orders, Reservations, Billing
- [ ] Highlight active route
- [ ] Sign out button

**Acceptance criteria**

- [ ] F-45 satisfied
- [ ] All dashboard module pages share the same layout
- [ ] Sidebar persists across dashboard routes

---

### T-039 — Role-based nav visibility

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-038, T-007 |

**Subtasks**

- [ ] Create `client/lib/roles.js` with permission helpers
- [ ] Hide nav items based on role (e.g. kitchen → orders only)
- [ ] Optionally guard pages server-side with redirect

**Acceptance criteria**

- [ ] F-43 satisfied
- [ ] `kitchen` does not see billing or menu management
- [ ] `waiter` sees orders, tables, reservations but not billing

---

### T-040 — Dashboard overview page

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | MVP |
| **Depends on** | T-038, T-020, T-028, T-017 |

**Subtasks**

- [ ] Create `app/dashboard/page.js`
- [ ] Summary cards: active orders count, today's reservations, table status breakdown
- [ ] Quick links to common actions

**Acceptance criteria**

- [ ] F-44 satisfied
- [ ] Data fetched from existing APIs
- [ ] Page loads for admin, manager, waiter

---

## V2 — Enhancement user stories

*Execute after all MVP tasks (T-001–T-042) are complete.*

---

### US-11 — Staff uploads menu item images *(V2)*

**Feature refs:** F-6

#### T-044 — Menu item image URL support *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-013 |

**Subtasks**

- [ ] Add `imageUrl` field to menu form
- [ ] Display image on public menu and admin list
- [ ] Fallback placeholder when no image

**Acceptance criteria**

- [ ] F-6 satisfied
- [ ] Broken image URLs handled gracefully

---

### US-12 — Staff edits table details *(V2)*

**Feature refs:** F-12

#### T-045 — Edit table details *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-018 |

**Subtasks**

- [ ] Edit form for number, seats, zone
- [ ] `PATCH /api/tables/:id` for detail updates

**Acceptance criteria**

- [ ] F-12 satisfied
- [ ] Cannot set duplicate table number

---

### US-13 — Staff cancels or edits open orders *(V2)*

**Feature refs:** F-19, F-20

#### T-046 — Cancel order *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-021 |

**Subtasks**

- [ ] Cancel button on order detail (before served)
- [ ] Status → `cancelled`; free table if dine-in

**Acceptance criteria**

- [ ] F-19 satisfied

#### T-047 — Edit order items *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-021 |

**Subtasks**

- [ ] Add/remove items on open orders
- [ ] Recalculate subtotal on PATCH

**Acceptance criteria**

- [ ] F-20 satisfied
- [ ] Cannot edit served or cancelled orders

---

### US-14 — Staff records no-shows and phone reservations *(V2)*

**Feature refs:** F-29, F-30

#### T-048 — Mark reservation no-show *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-028 |

**Subtasks**

- [ ] No-show action → status `no-show`
- [ ] Free reserved table if applicable

**Acceptance criteria**

- [ ] F-29 satisfied

#### T-049 — Staff-created reservation *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-028 |

**Subtasks**

- [ ] "New reservation" form on dashboard (reuse public form fields)
- [ ] Optional immediate confirm/assign table

**Acceptance criteria**

- [ ] F-30 satisfied

---

### US-15 — Manager applies discounts and prints bills *(V2)*

**Feature refs:** F-34, F-38

#### T-050 — Apply discount on bill *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-035 |

**Subtasks**

- [ ] Flat or percentage discount field on bill
- [ ] Recalculate total; persist on bill document

**Acceptance criteria**

- [ ] F-34 satisfied

#### T-051 — Print / export bill view *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-036 |

**Subtasks**

- [ ] Print-friendly bill page or `@media print` styles
- [ ] Browser print dialog works cleanly

**Acceptance criteria**

- [ ] F-38 satisfied

---

### US-16 — Customer navigates menu by category *(V2)*

**Feature refs:** F-41

#### T-052 — Menu category jump navigation *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-011 |

**Subtasks**

- [ ] Category tabs or anchor links on `/menu`
- [ ] Smooth scroll to category section

**Acceptance criteria**

- [ ] F-41 satisfied

---

### US-17 — Admin manages staff accounts *(V2)*

**Feature refs:** F-46, F-47

#### T-053 — Staff user management UI *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-007, T-039 |

**Subtasks**

- [ ] `app/dashboard/staff/page.js` (admin only)
- [ ] List staff users with roles
- [ ] Create user and assign role

**Acceptance criteria**

- [ ] F-46 satisfied
- [ ] Only `admin` can access

#### T-054 — API role enforcement on write endpoints *(V2)*

| Field | Value |
|-------|-------|
| **Status** | `[ ]` Not started |
| **Release** | V2 |
| **Depends on** | T-007 |

**Subtasks**

- [ ] Add role-check middleware/helpers in `server/index.js`
- [ ] Enforce roles per endpoint (menu write → admin/manager, etc.)
- [ ] Return 403 `{ error }` when role insufficient

**Acceptance criteria**

- [ ] F-47 satisfied
- [ ] Direct API calls cannot bypass UI role restrictions

---

## Future backlog

*Not scheduled. Create new tasks (T-055+) when promoted from [Features.md](Features.md) Future section.*

| ID | Task | Feature ref | Status |
|----|------|-------------|--------|
| T-055 | Dedicated category management module | F-7 | `[ ]` |
| T-056 | Floor plan visual table layout | F-13 | `[ ]` |
| T-057 | Customer order status lookup (`/order/[id]`) | F-22 | `[ ]` |
| T-058 | Reservation availability / time slots | F-31 | `[ ]` |
| T-059 | Partial payment tracking | F-37 | `[ ]` |
| T-060 | Daily sales reports module | Future | `[ ]` |

---

## Suggested execution order (MVP)

For best flow, execute MVP tasks in this order:

```
T-001 → T-002 → T-003 → T-004 → T-005 → T-006 → T-007 → T-008
→ T-009 → T-010 → T-011 → T-012 → T-013 → T-014 → T-015
→ T-016 → T-017 → T-018
→ T-019 → T-020 → T-021 → T-022 → T-023
→ T-025 → T-026 → T-027 → T-028 → T-029 → T-030 → T-031
→ T-032 → T-033 → T-034 → T-035 → T-036 → T-024
→ T-037 → T-038 → T-039 → T-040 → T-041 → T-042
```

---

## Changelog

| Date | Change |
|------|--------|
| 2026-07-07 | Initial task plan created from Architecture.md and Features.md |
| 2026-07-07 | T-001 complete — server scaffold (Express, health route, npm scripts) |
| 2026-07-07 | T-002–T-008 complete — foundation (client, MongoDB Atlas, auth, dashboard protection) |
