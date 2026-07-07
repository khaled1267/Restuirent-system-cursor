# Restaurant Management System — Features

Feature list derived from [Architecture.md](Architecture.md). Each module lists individual features with name, description, roles, and priority.

**Priority legend:** `High` = required for daily operations · `Medium` = important but can follow core · `Low` = nice to have within a release

---

## Menu

### Feature 1 — Public Menu Browse

| | |
|---|---|
| **Description** | Customers view all active menu items grouped by category on `/menu`, with name, price, and description. |
| **User Roles** | Customer |
| **Priority** | High |

### Feature 2 — Add Menu Item

| | |
|---|---|
| **Description** | Staff create a new menu item with name, category, price, description, optional image, and active flag. |
| **User Roles** | admin, manager |
| **Priority** | High |

### Feature 3 — Edit Menu Item

| | |
|---|---|
| **Description** | Staff update an existing menu item's details (name, category, price, description, image). |
| **User Roles** | admin, manager |
| **Priority** | High |

### Feature 4 — Disable Menu Item

| | |
|---|---|
| **Description** | Staff soft-disable an item (`active: false`) so it no longer appears on the public menu without deleting history. |
| **User Roles** | admin, manager |
| **Priority** | High |

### Feature 5 — Admin Menu List (All Items)

| | |
|---|---|
| **Description** | Dashboard view of all menu items including inactive ones, for full menu management. |
| **User Roles** | admin, manager |
| **Priority** | High |

### Feature 6 — Menu Item Images

| | |
|---|---|
| **Description** | Upload or link an image URL for menu items displayed on public and dashboard pages. |
| **User Roles** | admin, manager · Customer (view only) |
| **Priority** | Medium |

### Feature 7 — Category Management

| | |
|---|---|
| **Description** | Dedicated UI to add, rename, or reorder menu categories instead of typing category as free text. |
| **User Roles** | admin, manager |
| **Priority** | Low |

---

## Tables

### Feature 8 — Create Table

| | |
|---|---|
| **Description** | Staff define a table with number, seat count, and zone (Indoor, Patio, Bar). |
| **User Roles** | admin, manager |
| **Priority** | High |

### Feature 9 — Table List View

| | |
|---|---|
| **Description** | Dashboard grid or list showing all tables with number, seats, zone, and current status. |
| **User Roles** | admin, manager, waiter |
| **Priority** | High |

### Feature 10 — Update Table Status

| | |
|---|---|
| **Description** | Staff manually set table status to `free`, `occupied`, or `reserved`. |
| **User Roles** | admin, manager, waiter |
| **Priority** | High |

### Feature 11 — Auto Table Status on Order

| | |
|---|---|
| **Description** | When a dine-in order is created, the linked table automatically becomes `occupied`; when bill is paid, table returns to `free`. |
| **User Roles** | System (triggered by waiter, manager) |
| **Priority** | High |

### Feature 12 — Edit Table Details

| | |
|---|---|
| **Description** | Staff update table number, seats, or zone after initial creation. |
| **User Roles** | admin, manager |
| **Priority** | Medium |

### Feature 13 — Floor Plan Visual Layout

| | |
|---|---|
| **Description** | Visual map of the dining area showing table positions and live status colors. |
| **User Roles** | admin, manager, waiter |
| **Priority** | Low |

---

## Orders

### Feature 14 — Create Dine-In Order

| | |
|---|---|
| **Description** | Waiter selects a table and menu items to create a dine-in order with auto-calculated subtotal. |
| **User Roles** | admin, manager, waiter |
| **Priority** | High |

### Feature 15 — Create Takeaway Order

| | |
|---|---|
| **Description** | Waiter creates an order without a table (`type: takeaway`) for pickup orders. |
| **User Roles** | admin, manager, waiter |
| **Priority** | High |

### Feature 16 — Order Status Workflow

| | |
|---|---|
| **Description** | Move orders through `pending` → `preparing` → `ready` → `served` (or `cancelled`). Kitchen updates cooking stages; waiter marks served. |
| **User Roles** | admin, manager, waiter, kitchen |
| **Priority** | High |

### Feature 17 — Active Orders List

| | |
|---|---|
| **Description** | Dashboard list of today's orders filterable by status, type, and table. |
| **User Roles** | admin, manager, waiter, kitchen |
| **Priority** | High |

### Feature 18 — Order Detail View

| | |
|---|---|
| **Description** | View a single order with items, table, status history, timestamps, and order number. |
| **User Roles** | admin, manager, waiter, kitchen |
| **Priority** | High |

### Feature 19 — Cancel Order

| | |
|---|---|
| **Description** | Staff cancel an order before or during preparation; linked table freed if applicable. |
| **User Roles** | admin, manager, waiter |
| **Priority** | Medium |

### Feature 20 — Edit Order Items

| | |
|---|---|
| **Description** | Add or remove items on an open order before it is served. |
| **User Roles** | admin, manager, waiter |
| **Priority** | Medium |

### Feature 21 — Kitchen-Only View

| | |
|---|---|
| **Description** | Simplified order queue for kitchen staff showing only items and statuses relevant to preparation. |
| **User Roles** | kitchen |
| **Priority** | Medium |

### Feature 22 — Customer Order Status Lookup

| | |
|---|---|
| **Description** | Customer checks order progress on `/order/[id]` using order ID or order number. |
| **User Roles** | Customer |
| **Priority** | Low |

---

## Reservations

### Feature 23 — Customer Reservation Form

| | |
|---|---|
| **Description** | Public form on `/reserve` for date, time, party size, name, phone, email, and optional notes. |
| **User Roles** | Customer |
| **Priority** | High |

### Feature 24 — Reservation Confirmation Message

| | |
|---|---|
| **Description** | After submitting, customer sees a confirmation that the booking is pending staff approval. |
| **User Roles** | Customer |
| **Priority** | High |

### Feature 25 — Reservations List (Dashboard)

| | |
|---|---|
| **Description** | Staff view all reservations filterable by date and status. |
| **User Roles** | admin, manager, waiter |
| **Priority** | High |

### Feature 26 — Confirm Reservation

| | |
|---|---|
| **Description** | Staff approve a pending reservation and optionally assign a table. |
| **User Roles** | admin, manager, waiter |
| **Priority** | High |

### Feature 27 — Cancel Reservation

| | |
|---|---|
| **Description** | Staff or system mark a reservation as `cancelled`; linked table freed if reserved. |
| **User Roles** | admin, manager, waiter |
| **Priority** | High |

### Feature 28 — Mark Guest Seated

| | |
|---|---|
| **Description** | When guests arrive, staff set reservation to `seated` and table to `occupied`. |
| **User Roles** | admin, manager, waiter |
| **Priority** | High |

### Feature 29 — Mark No-Show

| | |
|---|---|
| **Description** | Staff record a no-show for a confirmed reservation that did not arrive. |
| **User Roles** | admin, manager, waiter |
| **Priority** | Medium |

### Feature 30 — Staff-Created Reservation

| | |
|---|---|
| **Description** | Staff create a reservation from the dashboard on behalf of a walk-in or phone caller. |
| **User Roles** | admin, manager, waiter |
| **Priority** | Medium |

### Feature 31 — Reservation Availability Check

| | |
|---|---|
| **Description** | Customer or staff see available time slots based on table capacity and existing bookings. |
| **User Roles** | Customer · admin, manager, waiter |
| **Priority** | Low |

---

## Billing

### Feature 32 — Generate Bill from Order

| | |
|---|---|
| **Description** | Create a bill linked to an order with subtotal copied from order items. |
| **User Roles** | admin, manager |
| **Priority** | High |

### Feature 33 — Apply Tax

| | |
|---|---|
| **Description** | Calculate and add tax to the bill total using a configurable rate. |
| **User Roles** | admin, manager |
| **Priority** | High |

### Feature 34 — Apply Discount

| | |
|---|---|
| **Description** | Apply a flat or percentage discount before final total. |
| **User Roles** | admin, manager |
| **Priority** | Medium |

### Feature 35 — Record Payment

| | |
|---|---|
| **Description** | Mark bill as paid with payment method (cash, card, upi) and timestamp; free dine-in table on completion. |
| **User Roles** | admin, manager |
| **Priority** | High |

### Feature 36 — Bills List

| | |
|---|---|
| **Description** | Dashboard list of bills filterable by payment status (unpaid, paid, partial). |
| **User Roles** | admin, manager |
| **Priority** | High |

### Feature 37 — Partial Payment

| | |
|---|---|
| **Description** | Record a partial payment and keep bill in `partial` status until fully paid. |
| **User Roles** | admin, manager |
| **Priority** | Low |

### Feature 38 — Print / Export Bill

| | |
|---|---|
| **Description** | Print-friendly bill view for handing to the customer or receipt printer. |
| **User Roles** | admin, manager |
| **Priority** | Medium |

---

## Customer UI

### Feature 39 — Home Page

| | |
|---|---|
| **Description** | Public landing page with restaurant name, hours, and navigation to menu and reservations. |
| **User Roles** | Customer |
| **Priority** | High |

### Feature 40 — Responsive Mobile Layout

| | |
|---|---|
| **Description** | All public pages work well on phones and tablets for customers browsing on the go. |
| **User Roles** | Customer |
| **Priority** | High |

### Feature 41 — Menu Category Navigation

| | |
|---|---|
| **Description** | Jump links or tabs to filter menu items by category on the public menu page. |
| **User Roles** | Customer |
| **Priority** | Medium |

---

## Admin Dashboard & Auth

### Feature 42 — Staff Login

| | |
|---|---|
| **Description** | Staff authenticate via Better Auth to access the dashboard. |
| **User Roles** | admin, manager, waiter, kitchen |
| **Priority** | High |

### Feature 43 — Role-Based Dashboard Access

| | |
|---|---|
| **Description** | Navigation and pages shown based on staff role (e.g. kitchen sees orders only). |
| **User Roles** | admin, manager, waiter, kitchen |
| **Priority** | High |

### Feature 44 — Dashboard Overview

| | |
|---|---|
| **Description** | Home dashboard showing today's active orders, upcoming reservations, and table status summary. |
| **User Roles** | admin, manager, waiter |
| **Priority** | High |

### Feature 45 — Dashboard Sidebar Navigation

| | |
|---|---|
| **Description** | Persistent nav linking to menu, tables, orders, reservations, and billing modules. |
| **User Roles** | admin, manager, waiter, kitchen (limited links) |
| **Priority** | High |

### Feature 46 — Staff User Management

| | |
|---|---|
| **Description** | Admin creates staff accounts and assigns roles (admin, manager, waiter, kitchen). |
| **User Roles** | admin |
| **Priority** | Medium |

### Feature 47 — API Role Enforcement

| | |
|---|---|
| **Description** | Server validates staff role on protected write endpoints, not just the dashboard UI. |
| **User Roles** | System |
| **Priority** | Medium |

---

## Release Roadmap

Features grouped by planned release. MVP aligns with [Architecture.md](Architecture.md) Version 1 scope.

---

### MVP (Version 1)

Core operations needed to run a single restaurant day-to-day.

| # | Feature Name | Module |
|---|--------------|--------|
| 1 | Public Menu Browse | Menu |
| 2 | Add Menu Item | Menu |
| 3 | Edit Menu Item | Menu |
| 4 | Disable Menu Item | Menu |
| 5 | Admin Menu List (All Items) | Menu |
| 8 | Create Table | Tables |
| 9 | Table List View | Tables |
| 10 | Update Table Status | Tables |
| 11 | Auto Table Status on Order | Tables |
| 14 | Create Dine-In Order | Orders |
| 15 | Create Takeaway Order | Orders |
| 16 | Order Status Workflow | Orders |
| 17 | Active Orders List | Orders |
| 18 | Order Detail View | Orders |
| 23 | Customer Reservation Form | Reservations |
| 24 | Reservation Confirmation Message | Reservations |
| 25 | Reservations List (Dashboard) | Reservations |
| 26 | Confirm Reservation | Reservations |
| 27 | Cancel Reservation | Reservations |
| 28 | Mark Guest Seated | Reservations |
| 32 | Generate Bill from Order | Billing |
| 33 | Apply Tax | Billing |
| 35 | Record Payment | Billing |
| 36 | Bills List | Billing |
| 39 | Home Page | Customer UI |
| 40 | Responsive Mobile Layout | Customer UI |
| 42 | Staff Login | Auth |
| 43 | Role-Based Dashboard Access | Auth |
| 44 | Dashboard Overview | Auth |
| 45 | Dashboard Sidebar Navigation | Auth |

**MVP total: 30 features**

---

### Version 2

Enhancements that improve efficiency and polish without changing core architecture.

| # | Feature Name | Module |
|---|--------------|--------|
| 6 | Menu Item Images | Menu |
| 12 | Edit Table Details | Tables |
| 19 | Cancel Order | Orders |
| 20 | Edit Order Items | Orders |
| 21 | Kitchen-Only View | Orders |
| 29 | Mark No-Show | Reservations |
| 30 | Staff-Created Reservation | Reservations |
| 34 | Apply Discount | Billing |
| 38 | Print / Export Bill | Billing |
| 41 | Menu Category Navigation | Customer UI |
| 46 | Staff User Management | Auth |
| 47 | API Role Enforcement | Auth |

**Version 2 total: 12 features**

---

### Future Features

Not in current architecture; may require new modules, integrations, or collections.

| # | Feature Name | Module | Notes |
|---|--------------|--------|-------|
| 7 | Category Management | Menu | Dedicated categories collection |
| 13 | Floor Plan Visual Layout | Tables | Visual table map UI |
| 22 | Customer Order Status Lookup | Orders | Public `/order/[id]` page |
| 31 | Reservation Availability Check | Reservations | Slot/capacity engine |
| 37 | Partial Payment | Billing | Split payment tracking |
| — | Online Payment Gateway | Billing | Stripe, Razorpay, etc. |
| — | Customer Accounts | Auth | Login, order history, loyalty |
| — | Inventory Management | New module | Stock, suppliers, low-stock alerts |
| — | Daily Sales Reports | New module | Revenue, top items, shift summary |
| — | Multi-Location Support | Platform | Multiple restaurants in one system |
| — | Delivery Integration | Orders | Third-party delivery platforms |
| — | Native Mobile App | Platform | iOS / Android staff or customer apps |
| — | SMS / Email Notifications | Notifications | Reservation confirmations, order ready |
| — | Kitchen Display System (KDS) | Orders | Dedicated full-screen kitchen monitor mode |

**Future total: 14 items** (4 from backlog above + 10 new capabilities)

---

## Module Summary

| Module | MVP | Version 2 | Future |
|--------|-----|-----------|--------|
| Menu | 5 | 1 | 1 |
| Tables | 4 | 1 | 1 |
| Orders | 5 | 3 | 2 |
| Reservations | 6 | 2 | 1 |
| Billing | 4 | 2 | 2 |
| Customer UI | 2 | 1 | 0 |
| Auth & Dashboard | 4 | 2 | 1 |
| New modules | — | — | 6 |

This document should be updated when features move between releases or new modules are added to [Architecture.md](Architecture.md).
