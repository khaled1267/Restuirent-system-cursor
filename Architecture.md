# Restaurant Management System — Architecture

A simple full-stack app for day-to-day restaurant operations: menu, tables, orders, reservations, and billing. Customers browse the menu and book tables on a public site; staff manage everything from a protected admin dashboard.

---

## 1. Overview

| Layer | Role |
|-------|------|
| **Customer UI** | Public pages — menu, table booking, optional order status |
| **Admin Dashboard** | Protected staff UI — manage menu, tables, orders, reservations, billing |
| **API** | Single Express file (`server/index.js`) — all REST endpoints |
| **Database** | MongoDB — plain documents via native driver (no Mongoose) |

**Principles:** JavaScript only, no TypeScript, no MVC on the backend, keep the stack small and readable.

---

## 2. System Diagram

```mermaid
flowchart TB
  subgraph clients [Next.js Client]
    PublicUI[Customer UI]
    AdminUI[Admin Dashboard]
  end

  subgraph server [Express]
    IndexJS[index.js]
  end

  subgraph data [MongoDB]
    DB[(restaurant DB)]
  end

  PublicUI -->|"/api/*"| IndexJS
  AdminUI -->|"/api/* + auth"| IndexJS
  IndexJS --> DB
```

---

## 3. Tech Stack

| Area | Choice |
|------|--------|
| Backend | Node.js, Express |
| Database | MongoDB (`mongodb` native driver) |
| Frontend | Next.js (App Router), JavaScript |
| Auth | Better Auth (admin/staff only) |
| Styling | Tailwind CSS, DaisyUI |
| Font | Plus Jakarta Sans |

---

## 4. Project Structure

```
Resturent-managemeent/
├── Architecture.md          # this document
├── server/
│   ├── index.js             # entire backend API
│   ├── package.json
│   └── .env                 # MONGODB_URI, PORT
└── client/
    ├── app/
    │   ├── (public)/        # customer-facing routes
    │   │   ├── page.js      # home
    │   │   ├── menu/
    │   │   └── reserve/
    │   ├── dashboard/       # admin routes (protected)
    │   │   ├── menu/
    │   │   ├── tables/
    │   │   ├── orders/
    │   │   ├── reservations/
    │   │   └── billing/
    │   └── layout.js
    ├── components/
    ├── lib/
    │   ├── auth.js          # Better Auth config
    │   └── api.js           # fetch helpers
    └── package.json
```

---

## 5. Core Modules

### 5.1 Menu

Manage what the restaurant sells.

| Admin | Customer |
|-------|----------|
| Add / edit / disable items and categories | Browse menu by category |
| Set name, price, description, image | See prices and availability |

**Collection:** `menu`

```javascript
{
  _id: ObjectId,
  name: "Margherita Pizza",
  category: "Pizza",
  price: 12.99,
  description: "...",
  imageUrl: "...",
  active: true,
  createdAt: ISODate
}
```

---

### 5.2 Tables

Track physical seating in the restaurant.

| Admin | Customer |
|-------|----------|
| Define tables (number, seats, zone) | See available slots when booking |
| View status: free, occupied, reserved | — |

**Collection:** `tables`

```javascript
{
  _id: ObjectId,
  number: 5,
  seats: 4,
  zone: "Patio",              // Indoor | Patio | Bar
  status: "free"              // free | occupied | reserved
}
```

---

### 5.3 Orders

Link menu items to a table or takeaway order.

| Admin | Customer |
|-------|----------|
| Create and update orders from dashboard | Optional: view order status by link/code |
| Kitchen flow: pending → preparing → ready → served | — |
| Assign to table or mark as takeaway | — |

**Collection:** `orders`

```javascript
{
  _id: ObjectId,
  orderNumber: "ORD-1042",
  type: "dine-in",            // dine-in | takeaway
  tableId: ObjectId,          // null for takeaway
  items: [
    { menuId: ObjectId, name: "Margherita", qty: 2, price: 12.99 }
  ],
  status: "pending",          // pending | preparing | ready | served | cancelled
  subtotal: 25.98,
  createdAt: ISODate,
  updatedAt: ISODate
}
```

---

### 5.4 Reservations

Customers book a table; staff confirm or manage from the dashboard.

| Admin | Customer |
|-------|----------|
| View list of bookings | Pick date, time, party size |
| Confirm, cancel, assign table | Submit name, phone, email |

**Collection:** `reservations`

```javascript
{
  _id: ObjectId,
  customerName: "Jane Doe",
  phone: "+1...",
  email: "jane@example.com",
  date: "2026-07-10",         // YYYY-MM-DD
  time: "19:00",
  partySize: 4,
  tableId: ObjectId,          // assigned by admin (optional at create)
  status: "pending",          // pending | confirmed | seated | cancelled | no-show
  notes: "",
  createdAt: ISODate
}
```

---

### 5.5 Billing

Close the loop on payment for orders (especially dine-in).

| Admin | Customer |
|-------|----------|
| Generate bill from order | View total (optional) |
| Apply tax, discount, record payment method | — |
| Mark paid / partial / unpaid | — |

**Collection:** `bills`

```javascript
{
  _id: ObjectId,
  orderId: ObjectId,
  orderNumber: "ORD-1042",
  subtotal: 25.98,
  tax: 2.08,
  discount: 0,
  total: 28.06,
  paymentStatus: "unpaid",    // unpaid | paid | partial
  paymentMethod: "cash",      // cash | card | upi (nullable until paid)
  paidAt: ISODate,
  createdAt: ISODate
}
```

---

## 6. User Interfaces

### 6.1 Customer-Facing UI (public)

No login required for basic flows.

| Route | Purpose |
|-------|---------|
| `/` | Home — hero, hours, links to menu and reserve |
| `/menu` | Full menu with categories |
| `/reserve` | Reservation form (date, time, party, contact) |
| `/order/[id]` | Optional order status lookup |

Built with Next.js Server Components where possible; forms as Client Components. Styled with DaisyUI and Plus Jakarta Sans.

---

### 6.2 Admin Dashboard (protected)

Staff sign in via Better Auth. All routes under `/dashboard/*`.

| Route | Purpose |
|-------|---------|
| `/dashboard` | Overview — today's orders, reservations, open tables |
| `/dashboard/menu` | CRUD menu items |
| `/dashboard/tables` | Table list and status |
| `/dashboard/orders` | Active orders, status updates |
| `/dashboard/reservations` | Booking list, confirm / assign table |
| `/dashboard/billing` | Bills, mark paid, print-friendly view |

**Roles:**

| Role | Access |
|------|--------|
| `admin` | Full access |
| `manager` | Menu, tables, orders, reservations, billing |
| `waiter` | Orders, tables, reservations (read/update) |
| `kitchen` | Orders only (status updates) |

---

## 7. API Design

All endpoints live in `server/index.js` under the `/api` prefix.

### Menu

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/menu` | List active items (public) |
| GET | `/api/menu/all` | List all items (admin) |
| POST | `/api/menu` | Create item |
| PUT | `/api/menu/:id` | Update item |
| DELETE | `/api/menu/:id` | Soft-delete / disable |

### Tables

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/tables` | List tables |
| POST | `/api/tables` | Create table |
| PATCH | `/api/tables/:id` | Update status or details |

### Orders

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/orders` | List (filter by status, date) |
| GET | `/api/orders/:id` | Single order |
| POST | `/api/orders` | Create order |
| PATCH | `/api/orders/:id` | Update status or items |

### Reservations

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/reservations` | List (admin) |
| POST | `/api/reservations` | Create (public or admin) |
| PATCH | `/api/reservations/:id` | Confirm, assign table, cancel |

### Billing

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/bills` | List bills |
| POST | `/api/bills` | Create bill from order |
| PATCH | `/api/bills/:id` | Record payment |

Responses are JSON. Errors: `{ "error": "message" }` with HTTP 400 / 404 / 500.

---

## 8. Typical Flows

### Dine-in order

```mermaid
sequenceDiagram
  participant W as Waiter Dashboard
  participant API as index.js
  participant DB as MongoDB

  W->>API: POST /api/orders
  API->>DB: insert order, set table occupied
  W->>API: PATCH /api/orders/:id
  Note over W,API: preparing → ready → served
  W->>API: POST /api/bills
  API->>DB: insert bill
  W->>API: PATCH /api/bills/:id
  API->>DB: mark paid, free table
```

### Customer reservation

```mermaid
sequenceDiagram
  participant C as Customer UI
  participant API as index.js
  participant A as Admin Dashboard

  C->>API: POST /api/reservations
  API-->>C: pending confirmation
  A->>API: PATCH /api/reservations/:id
  Note over A,API: confirmed, tableId assigned
  A->>API: PATCH /api/tables/:id
  Note over A,API: status reserved
```

---

## 9. Environment Variables

**Server (`server/.env`)**

```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/restaurant
```

**Client (`client/.env.local`)**

```
NEXT_PUBLIC_API_URL=http://localhost:4000
BETTER_AUTH_SECRET=...
BETTER_AUTH_URL=http://localhost:3000
```

---

## 10. What We Are Not Building (v1)

Keeping scope simple:

- No multi-location / franchise support
- No inventory or supplier management
- No online payment gateway (record payment method manually)
- No native mobile apps (responsive web only)
- No microservices or separate API files

These can be added later without changing the core module layout.

---

## 11. Summary

| Module | Collection | Public UI | Admin UI |
|--------|------------|-----------|----------|
| Menu | `menu` | `/menu` | `/dashboard/menu` |
| Tables | `tables` | — | `/dashboard/tables` |
| Orders | `orders` | `/order/[id]` (optional) | `/dashboard/orders` |
| Reservations | `reservations` | `/reserve` | `/dashboard/reservations` |
| Billing | `bills` | — | `/dashboard/billing` |

One Express file, one MongoDB database, one Next.js app with two surfaces (public + dashboard). That is the full architecture.
