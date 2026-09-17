# Wholesale Management Software — Brainstorming

## Goal

Build a simple management platform for international wholesalers, manufacturers, and factory owners. It will help their teams manage buyers, products, orders, inventory, payments, and shipments from one place.

The first version will be a **frontend-only Next.js application** using mock data.

## Documents

1. [Product Requirements Document](./prd.md)
2. [Software Proposal](./software-proposal.md)
3. [Development Plan](./development-plan.md)
4. [Feature List](./feature-list.md)
5. [Functionality List](./functionality-list.md)
6. [UX and Page Workflow Plan](./ux-workflows.md)

## Main Users

- Business owner or admin
- Sales team
- Warehouse team
- Shipping team
- Buyer or customer

## Main Wholesale Workflow

`Buyer inquiry → Quotation → Order confirmation → Payment/deposit → Stock or production → Shipment → Delivery → Final profit record`

## Product Principles

- Easy for non-technical business owners
- Suitable for international wholesale trade
- Clear status for every order and shipment
- Separate staff dashboard and buyer portal
- Support both ready-stock and made-to-order products
- Keep important buyer and business records in one place

## Current Decisions

- Platform type: Web application
- Frontend: Next.js
- Current phase: Frontend design and mock workflows
- Primary market: International wholesalers and manufacturers

## Decisions to Discuss Next

- Ready-stock, made-to-order, or both?
- Single company per installation or multiple companies?
- Main languages and currencies for the first release?
- Should quotations require buyer approval inside the portal?
- How will deposits and remaining payments be recorded?
- Which shipping documents are most important for the first release?
