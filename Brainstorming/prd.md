# Product Requirements Document (PRD)

## Document Status

- Product: Wholesale Business Management Platform
- Version: 0.1
- Status: Draft for brainstorming
- Current scope: Frontend-only Next.js application

## 1. Product Summary

A web application for international wholesalers, manufacturers, exporters, and factory owners. It will connect buyers, products, quotations, orders, inventory, payments, and shipments in one system.

Staff will use an internal management dashboard. Buyers will use a separate self-service portal.

## 2. Product Goal

Help wholesale businesses manage the complete buyer journey:

`Inquiry → Quotation → Order → Payment → Stock or production → Shipment → Delivery`

## 3. Main Problems to Solve

- Business data is spread across chat, email, paper, and spreadsheets.
- Staff cannot quickly see the latest order, payment, or shipment status.
- Wholesale pricing, MOQ, and buyer-specific deals are difficult to manage.
- Buyers depend on sales staff for every update.
- Revenue, cost, and profit per buyer are unclear.

## 4. Target Users

| User | Main Needs |
| --- | --- |
| Owner/Admin | Business overview, reports, settings, and user access |
| Sales Staff | Buyers, quotations, prices, orders, and follow-ups |
| Warehouse Staff | Stock, reservations, picking, and packing |
| Shipping Staff | Shipments, tracking, ports, and documents |
| Buyer | Products, quotations, orders, payments, and shipment updates |

## 5. Product Scope

### Staff Application

- Dashboard
- Client management
- Product and category management
- Quotations and orders
- Stock and inventory
- Payments and balances
- Shipments and documents
- Buyer profiles and reports
- Company settings

### Buyer Portal

- Buyer dashboard
- Product catalog
- Quotation requests and approvals
- Order placement and history
- Payment and balance history
- Shipment tracking
- Business profile and documents

## 6. Functional Requirements

### FR-01: Dashboard

- Show sales, orders, unpaid balances, shipments, and stock alerts.
- Allow filtering by date, currency, salesperson, and status.

### FR-02: Client Management

- Create and manage buyer companies, contacts, addresses, and notes.
- Track interests, assigned salesperson, order history, revenue, and profit.

### FR-03: Product Management

- Manage products, categories, variants, SKUs, images, and specifications.
- Support MOQ, units, packaging, price tiers, cost, lead time, and buyer-specific prices.

### FR-04: Quotation Management

- Create quotations with products, quantity, pricing, discounts, freight, and totals.
- Support currency, payment terms, expiry date, and Incoterms.
- Revise, approve, reject, or convert a quotation into an order.

### FR-05: Order Management

- Create and manage ready-stock or made-to-order orders.
- Track deposit, stock, production, packing, shipment, and completion status.
- Show items, totals, notes, documents, and an activity timeline.

### FR-06: Inventory Management

- Show available, reserved, incoming, damaged, and total stock.
- Record stock movements and show low-stock warnings.
- Reserve stock for confirmed orders.

### FR-07: Payment Management

- Record deposits, partial payments, balances, refunds, and adjustments.
- Calculate paid, unpaid, and overdue amounts for each order and buyer.

### FR-08: Shipment Management

- Create one or more shipments for an order.
- Record carrier, tracking, cartons, weight, volume, ports, and delivery dates.
- Attach invoices, packing lists, and shipping documents.

### FR-09: Buyer Profile and Reports

- Show buyer details, interests, order history, revenue, cost, profit, and balance.
- Report sales and profit by buyer, product, category, date, and salesperson.

### FR-10: Buyer Portal

- Let buyers manage their company information and addresses.
- Let buyers browse products, request quotations, and approve quotations.
- Let buyers view their orders, payments, shipments, and documents.

## 7. Important Business Rules

- A buyer company can have multiple contacts and addresses.
- Products can have several variants and price tiers.
- MOQ can apply to a product, variant, or quotation line.
- An accepted quotation can be converted into an order.
- An order can use available stock, production, or both.
- One order can have multiple payments and shipments.
- Stock becomes reserved after order confirmation.
- Profit is calculated from sales value minus product and order-related costs.
- Buyers can only view their own company records.

## 8. Main Data Records

- Company and staff user
- Buyer company, contact, and address
- Product, category, variant, and price tier
- Quotation and quotation item
- Order and order item
- Warehouse and stock movement
- Payment
- Shipment and package
- Document, note, task, and activity

## 9. Frontend Requirements

- Build with the existing Next.js setup.
- Use mock data; no backend is required in this phase.
- Support desktop, tablet, and mobile screens.
- Provide staff and buyer portal layouts.
- Include search, filters, sorting, pagination, and clear status badges.
- Include form validation and confirmation dialogs.
- Include loading, empty, success, and error states.
- Keep components reusable and accessible.

## 10. Frontend Acceptance Criteria

- Users can navigate every main module.
- Core list, detail, create, and edit screens are designed.
- A quotation can be demonstrated from creation to order conversion.
- An order can be demonstrated through payment, fulfillment, and shipment.
- A buyer profile shows complete business history and summary values.
- The buyer portal shows only buyer-facing information.
- Main workflows work with realistic mock data.
- The project passes lint, type checks, and production build.

## 11. Out of Scope for This Phase

- Real authentication and permissions
- Database and backend APIs
- Live payments
- Live shipping carrier tracking
- Email or messaging delivery
- Accounting integration
- Automatic currency exchange rates
- Production deployment

## 12. Success Measures

- A business owner can understand the order status without training.
- Staff can find a buyer, product, order, payment, or shipment quickly.
- Buyers can check progress without contacting the sales team.
- The prototype covers the complete wholesale order workflow.
- User feedback is clear enough to plan the backend.

## 13. Open Decisions

- Confirm support for ready-stock, made-to-order, or both.
- Decide whether the product serves one company or multiple companies.
- Choose the first languages and default currency.
- Confirm quotation approval and price negotiation rules.
- Confirm deposit and remaining-payment rules.
- Confirm required shipping and customs documents.
- Decide which costs are included in profit calculation.

## 14. Related Documents

- [Software Proposal](./software-proposal.md)
- [Development Plan](./development-plan.md)
- [Feature List](./feature-list.md)
- [Functionality List](./functionality-list.md)
