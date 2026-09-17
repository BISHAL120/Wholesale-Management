# Frontend Development Plan

## Phase 1 — Confirm Business Rules

- Choose ready-stock, made-to-order, or both.
- Confirm user roles and permissions.
- Confirm order, payment, and shipment statuses.
- Choose the first language, currency, and trade terms.

**Output:** Approved workflows and feature scope.

## Phase 2 — Structure and Design

- Create the route and navigation structure.
- Define the Owner/Super Admin Dashboard, staff dashboard and buyer portal layouts.
- Prepare mock data models.
- Design the main page wireframes.

**Output:** Page map, layouts, and reusable design system.

## Phase 3 — Shared Frontend Foundation

- Build navigation, header, page containers, and responsive layouts.
- Build common tables, forms, filters, status badges, and dialogs.
- Add mock data and frontend state.

**Output:** Reusable frontend components.

## Phase 4 — Owner/Super Admin Dashboard

This is the main control room for the complete business. The owner has full access to view, create, edit, approve, and manage all business data.

### Business Overview

- Total sales, revenue, cost, profit, and outstanding payments
- New buyers, active buyers, quotations, and order summaries
- Stock value, low-stock products, and inventory movement
- Production, packing, shipment, and delivery progress
- Recent activity, urgent tasks, delays, and business alerts

### Full Business Control

- View and edit all clients, products, quotations, orders, payments, stock, and shipments
- Manage staff users, roles, permissions, warehouses, currencies, and company settings
- Approve discounts, quotations, order changes, refunds, and important stock adjustments
- View a complete business activity and change history

### Reports and Analytics

- Sales, revenue, cost, and profit reports
- Buyer, product, category, and salesperson performance reports
- Orders, payments, unpaid balances, and overdue payment reports
- Inventory value, stock movement, and low-stock reports
- Shipment, delivery, delay, and carrier performance reports
- Filter reports by date, currency, warehouse, buyer, product, and staff member
- Export or print reports

**Output:** Complete Owner/Super Admin control room with full business visibility and control.

## Phase 5 — Staff Dashboard

- Role-based dashboard overview
- Client management
- Product and category management
- Quotation and order management
- Inventory management
- Shipment and payment tracking
- Buyer profiles and allowed reports

**Output:** Staff interfaces with access based on their responsibilities.

## Phase 6 — Buyer Portal

- Buyer home page
- Product catalog
- Request quotation or place order
- Order, payment, and shipment history
- Business profile and team contacts
- Documents and notifications

**Output:** Complete buyer-facing interface.

## Phase 7 — Review and Handoff

- Check mobile, tablet, and desktop views.
- Check loading, empty, error, and permission states.
- Run lint, type checks, and production build.
- Prepare backend requirements from the final frontend.

**Output:** Tested frontend ready for user feedback and backend planning.

## Proposed Route Map

```text
/admin
/admin/approvals
/admin/activity-log
/admin/clients
/admin/products
/admin/quotations
/admin/orders
/admin/inventory
/admin/production
/admin/shipments
/admin/payments
/admin/reports
/admin/users
/admin/settings

/dashboard
/dashboard/tasks
/dashboard/buyers
/dashboard/quotations
/dashboard/orders
/dashboard/products
/dashboard/shipments
/dashboard/profile

/portal
/portal/catalog
/portal/quotations
/portal/orders
/portal/orders/[orderId]
/portal/shipments
/portal/documents
/portal/profile
```

## Recommended First Build Order

1. Dashboard shell and navigation
2. Owner/Super Admin Dashboard
3. Client list and buyer profile
4. Product catalog
5. Quotations and orders
6. Inventory, payments, and shipments
7. Reports, approvals, users, and settings
8. Staff dashboards
9. Buyer portal
