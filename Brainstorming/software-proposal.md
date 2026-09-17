# Software Proposal

## Working Title

**Wholesale Business Management Platform**

## Overview

A web-based system for wholesalers, manufacturers, exporters, and factory owners to manage their daily business. Staff will use an internal dashboard, while each buyer will have a dedicated portal.

## Business Problems

- Buyer information is spread across chat, email, and spreadsheets.
- Quotations, orders, payments, and shipments are hard to track together.
- Stock and production availability are not always clear to sales teams.
- Buyers must repeatedly ask for order and shipment updates.
- Revenue and profit per buyer are difficult to calculate.

## Proposed Solution

Create one platform that connects:

- Buyers and contacts
- Products, variants, MOQ, and wholesale pricing
- Quotations and orders
- Stock or production status
- Payments and balances
- Shipments and trade documents
- Buyer history, revenue, and profit
- A self-service buyer portal

## User Roles

| Role | Main Purpose |
| --- | --- |
| Owner/Admin | View the whole business and manage access |
| Sales Staff | Manage buyers, quotations, and orders |
| Warehouse Staff | Manage stock, picking, and packing |
| Shipping Staff | Manage shipments, tracking, and documents |
| Buyer | Place orders and view their own records |

## Core Business Flow

1. Add a buyer or receive an inquiry.
2. Prepare a quotation with products, MOQ, price tiers, currency, and trade terms.
3. Buyer accepts the quotation.
4. Convert it into an order and record the deposit.
5. Reserve stock or start production.
6. Pack the order and create the shipment.
7. Add tracking and shipping documents.
8. Record the remaining payment and close the order.
9. Update buyer revenue and profit automatically.

## International Wholesale Support

- Multiple currencies
- Multiple languages later
- Product units, cartons, weight, and volume
- Minimum order quantity (MOQ)
- Tiered wholesale pricing
- Incoterms such as EXW, FOB, CIF, and DDP
- Deposit and balance payments
- Country, port, and shipping details
- Commercial invoice and packing list records

## Frontend-Only Scope

The first phase will include:

- Responsive staff dashboard
- Responsive buyer portal
- Reusable layouts and components
- Mock business data
- Forms, tables, filters, status badges, and detail pages
- Clickable main workflows
- Loading, empty, and error states

The first phase will not include a real database, authentication, payment gateway, shipping API, email, or accounting integration.

## Expected Result

A realistic frontend prototype that can be tested with wholesale business owners before backend development begins.

