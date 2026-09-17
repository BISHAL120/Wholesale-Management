# 🌐 Nexus Wholesale — Enterprise B2B Manufacturing & Export Platform

[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Base UI](https://img.shields.io/badge/Base_UI-1.7.0-purple?style=flat-square)](https://base-ui.com/)
[![License](https://img.shields.io/badge/License-Private-emerald?style=flat-square)](#)

> **An enterprise-grade wholesale, factory manufacturing, and international export operations platform.** Engineered to bridge the gap between factory shop floors, ocean freight container logistics, cross-border treasury settlements, and global buyer relationships.

---

## 📌 Table of Contents

- [Executive Summary & Problem Statement](#-executive-summary--problem-statement)
- [System Architecture & Lifecycle](#-system-architecture--lifecycle)
- [Key Features & Functional Modules](#-key-features--functional-modules)
  - [1. Executive Command Center (`/admin`)](#1-executive-command-center-admin)
  - [2. Multi-Stage Orders Kanban & Commercial Invoicing (`/admin/orders`)](#2-multi-stage-orders-kanban--commercial-invoicing-adminorders)
  - [3. Quotations & Proforma Invoicing (`/admin/quotations`)](#3-quotations--proforma-invoicing-adminquotations)
  - [4. Factory Shop Floor & AQL 2.5 Quality Inspection (`/admin/production`)](#4-factory-shop-floor--aql-25-quality-inspection-adminproduction)
  - [5. Ocean Freight Radar & Container Dispatch (`/admin/shipments`)](#5-ocean-freight-radar--container-dispatch-adminshipments)
  - [6. Cross-Border Treasury & Payments (`/admin/payments`)](#6-cross-border-treasury--payments-adminpayments)
  - [7. International Buyer CRM (`/admin/clients`)](#7-international-buyer-crm-adminclients)
  - [8. Product Catalog & MOQ Tiered Pricing (`/admin/products`)](#8-product-catalog--moq-tiered-pricing-adminproducts)
  - [9. Warehouse & CBM Inventory Management (`/admin/inventory`)](#9-warehouse--cbm-inventory-management-admininventory)
  - [10. Executive Approvals & Trade Risk Matrix (`/admin/approvals`)](#10-executive-approvals--trade-risk-matrix-adminapprovals)
  - [11. Audit Trail & Trade Compliance (`/admin/activity-log`)](#11-audit-trail--trade-compliance-adminactivity-log)
  - [12. Business Intelligence & Export Analytics (`/admin/reports`)](#12-business-intelligence--export-analytics-adminreports)
  - [13. Sales Staff Operations Portal (`/dashboard`)](#13-sales-staff-operations-portal-dashboard)
  - [14. Enterprise Settings & Settlement Config (`/admin/settings`)](#14-enterprise-settings--settlement-config-adminsettings)
- [International Trade Standards Supported](#-international-trade-standards-supported)
- [Tech Stack & Architecture](#-tech-stack--architecture)
- [Project Directory Structure](#-project-directory-structure)
- [Getting Started](#-getting-started)
- [Verification & Quality Assurance](#-verification--quality-assurance)

---

## 🎯 Executive Summary & Problem Statement

### The Problem
Cross-border wholesale manufacturing and export operations are traditionally fragmented:
- **Scattered Communication**: Overseas inquiries, price negotiations, and packing requirements get lost across WeChat, WhatsApp, email threads, and loose spreadsheets.
- **Disconnected Financials**: Tracking 30% advance production deposits and 70% pre-shipment balance payments against Bill of Lading (B/L) releases is fraught with human error.
- **Production Blindspots**: Sales teams quote lead times without real-time visibility into factory line loading (SMT, CNC, assembly) or material availability.
- **Container Space Inefficiency**: Calculating carton dimensions, volume (CBM), gross weight, and fitting into standard maritime containers (20GP, 40GP, 40HQ, LCL) is often calculated manually.
- **Client Anxiety**: Overseas buyers constantly chase sales reps for manufacturing progress, QC reports, container numbers, and vessel ETDs/ETAs.

### The Solution: Nexus Wholesale
Nexus Wholesale unifies the entire international trade pipeline into an intuitive, reactive, and synchronized digital platform:

```
[ Overseas Buyer Inquiry ]
           │
           ▼
[ Proforma Invoice (PI) & Tiered Pricing ] ──(Buyer Acceptance)──┐
                                                                 │
┌────────────────────────────────────────────────────────────────┘
│
▼
[ 30% T/T Wire Deposit ] ──(SWIFT Confirmation)──┐
                                                 │
┌────────────────────────────────────────────────┘
│
▼
[ Factory Work Order Issued ] ──► [ Line Assembly (SMT/CNC) ]
                                                 │
                                                 ▼
[ AQL 2.5 QC Audit Passed ] ◄────────────────────┘
           │
           ▼
[ 70% Pre-Shipment Balance Demand ] ──(Wire Settled)──┐
                                                     │
┌────────────────────────────────────────────────────┘
│
▼
[ Customs Declaration & Clearance ]
           │
           ▼
[ Ocean Container Loading (20GP/40GP/40HQ) & B/L Release ]
           │
           ▼
[ Ocean Transit & Port of Destination Berth Delivery ]
```

---

## ⚡ System Architecture & Lifecycle

Nexus Wholesale is structured around a centralized reactive store with **LocalStorage persistence** (`wholesale_management_state_v1`) and real-time state transitions:

1. **Quotation Conversion**: One-click conversion of an accepted Proforma Quotation generates an active wholesale order, assigns an automated PO number, calculates container requirements, and initiates a 30% production deposit demand.
2. **Deposit Verification**: Confirming the 30% SWIFT wire automatically triggers factory scheduling, issuing a production job to active assembly lines with batch allocations.
3. **Quality Control Handshake**: When manufacturing concludes, the system locks the order until a rigorous **AQL 2.5 Inspection Audit** is executed and signed off by the Chief Quality Officer.
4. **Logistics & Balance Settlement**: Passing inspection automatically reserves ocean carrier space (e.g., COSCO, Maersk), generates container booking numbers, creates a Bill of Lading draft, and issues the 70% balance payment invoice.
5. **Customs & Ocean Dispatch**: Once full payment is confirmed, the shipment transitions to "Customs Cleared", releasing the container for terminal loading and ocean transit tracking.

---

## 🚀 Key Features & Functional Modules

### 1. Executive Command Center (`/admin`)
- **Real-Time World Clocks**: Live synchronized UTC clocks for **Shenzhen Factory (UTC+8)**, **Port of Rotterdam (UTC+2)**, and **Port of Los Angeles (UTC-7)** to coordinate cross-time-zone trade.
- **Live Trade Telemetry Bar**: Active factory line status (OEE %), live currency exchange rates (USD/CNY, USD/EUR), and terminal berth congestion alerts.
- **Four Core Operational Radars**:
  - *Active Order Pipeline*: Total monetary volume of orders currently moving through production and logistics.
  - *Treasury Collections*: Total settled wire transfers vs. pending balance demands.
  - *Ocean Transit Volume*: Active TEU (Twenty-foot Equivalent Unit) container capacity and cartons on water.
  - *Factory Shop Floor*: Units actively undergoing fabrication across all operational lines.
- **Workflow Action Center**: Instant access to Proforma creation, Kanban management, and system resets.

### 2. Multi-Stage Orders Kanban & Commercial Invoicing (`/admin/orders`)
- **Dual Visual Modes**: Seamless toggle between an interactive **Kanban Board** and a high-density **Data Table**.
- **Lifecycle Stages**:
  1. `30% Deposit Pending` (Amber)
  2. `In Production` (Sky)
  3. `QC Audit Ready` (Purple)
  4. `70% Balance Due` (Rose)
  5. `Customs Cleared` (Teal)
  6. `On Ocean Vessel` (Blue)
  7. `Delivered` (Emerald)
- **Container Load Analysis**: Automatic volume (CBM) and weight computation against standard container payload maximums (`20GP`, `40GP`, `40HQ`, `LCL`).
- **Commercial Invoice Modal**: Formats and generates official, print-ready Commercial Invoices complete with exporter tax details, consignee information, Incoterms, HS codes, carton breakdowns, and authorized signatures.

### 3. Quotations & Proforma Invoicing (`/admin/quotations`)
- **Proforma Invoice (PI) Engine**: Create detailed international trade quotes with custom PI numbers (`PI-2026-XXXX`).
- **Incoterms & Logistics Estimates**: Full support for `FOB`, `CIF`, `EXW`, `DDP`, and `CFR` with custom ocean freight estimates and marine cargo insurance calculations.
- **Printable Proforma Modal**: Export-grade proforma layout ready for direct buyer transmission and banking submission.
- **One-Click Order Conversion**: Instantly convert approved quotes into active production orders with zero manual data re-entry.

### 4. Factory Shop Floor & AQL 2.5 Quality Inspection (`/admin/production`)
- **Active Manufacturing Lines**:
  - *Line A*: High-Speed SMT & Electronic Assembly (320 Units/Hr, 96.2% OEE).
  - *Line B*: Precision CNC & Aluminum Extrusion (180 Units/Hr, 98.5% OEE).
  - *Line C*: Ultrasonic Assembly & Master Packaging (250 Units/Hr, 92.8% OEE).
- **AQL 2.5 Inspection Dialog**: Built-in quality assurance protocol tracking:
  - Sample size evaluation based on batch volume.
  - Granular defect classification: Critical, Major, and Minor defect thresholds.
  - Inspector sign-off, digital audit notes, and automated booking trigger upon pass.

### 5. Ocean Freight Radar & Container Dispatch (`/admin/shipments`)
- **Maritime Trade Corridors**:
  - *Trans-Pacific North America Corridor* (Shenzhen Yantian → Los Angeles / Long Beach).
  - *Asia-Europe Maritime Gateway* (Ningbo-Zhoushan → Rotterdam / Hamburg).
  - *Middle East Gulf Direct* (Shanghai Yangshan → Jebel Ali Port, Dubai).
- **Shipment Record Tracking**: Carrier names (COSCO, Maersk, Evergreen), Vessel & Voyage numbers, Master Bill of Lading (`B/L`), Container seal numbers, ETD, ETA, and Customs Declaration codes.
- **Interactive Dispatch Action**: Elevate shipments from container loading to ocean transit with automatic order stage advancement.

### 6. Cross-Border Treasury & Payments (`/admin/payments`)
- **Milestone Payment Matching**: Dedicated tracking for `30% Production Deposit`, `70% Balance Payment`, `Sample Order`, and `Tooling Fee`.
- **SWIFT Wire Verification**: Log international wire transfers with bank MT103 / SWIFT reference numbers, payment methods (T/T, Letter of Credit), and confirmation statuses.
- **Overdue Balance Protection**: Automatic identification of delinquent payments prior to original Bill of Lading release.

### 7. International Buyer CRM (`/admin/clients`)
- **Global Buyer Directory**: Contact details, country codes, tax / VAT / EIN numbers, destination ports, and assigned sales managers.
- **Financial Profile**: Lifetime revenue generated, total completed purchase orders, credit terms (Net 30, T/T 30/70, CAD), and credit hold flags.

### 8. Product Catalog & MOQ Tiered Pricing (`/admin/products`)
- **Wholesale Price Tiers**: Define multi-tier volume pricing matrices (e.g., 100+ pcs, 500+ pcs, 2,000+ pcs).
- **Master Carton Packaging Specs**: Record units per carton, gross/net weight in kg, package dimensions (L × W × H in cm), and CBM volume per carton.
- **Manufacturing Parameters**: Factory unit cost, lead times, OEM capability flag, and custom export packaging readiness.

### 9. Warehouse & CBM Inventory Management (`/admin/inventory`)
- **Three-Tier Stock Visibility**:
  - *Ready Stock*: Available immediately for export allocation.
  - *Reserved Stock*: Allocated to confirmed orders awaiting dispatch.
  - *Work-in-Progress (WIP)*: Currently on factory assembly lines.
- **Occupancy & Volume**: Total warehouse CBM utilization based on active carton specs.

### 10. Executive Approvals & Trade Risk Matrix (`/admin/approvals`)
- **Risk Governance**: Central approval desk for:
  - *Credit Limit Overdrafts*
  - *Bill of Lading (B/L) Release Waivers*
  - *Foreign Exchange (FX) Forward Locks*
  - *Volume Discount Price Exceptions*
- **Audit Traceability**: Approval actions require executive review notes and record timestamps.

### 11. Audit Trail & Trade Compliance (`/admin/activity-log`)
- **Immutable Log**: Comprehensive operational history recording actor, role, event type, reference ID, financial amount, IP address, and status.
- **Monitored Actions**: SWIFT wire confirmations, Customs clearance submissions, AQL 2.5 inspections, and credit limit overrides.

### 12. Business Intelligence & Export Analytics (`/admin/reports`)
- **Financial Performance**: Gross revenue, COGS, gross export profit margin, and pending receivable balances.
- **Geographic Export Share**: Regional breakdowns across North America, Europe, Asia-Pacific, and Middle East.
- **Top Buyer Valuation**: Revenue contribution and profit generation per overseas client.

### 13. Sales Staff Operations Portal (`/dashboard`)
- **Personal Sales Rep Cockpit**: Quota pacing vs. monthly targets, assigned buyer account tracking, and active quotation valuations.
- **Daily Action Checklist**: Time-slotted tasks for quotation expirations, packaging approvals, price revisions, and wire confirmations.
- **Dedicated Buyer Sub-Routes**: Dedicated responsive portals for staff management (`/dashboard/buyers`, `/dashboard/orders`, `/dashboard/quotations`, `/dashboard/products`, `/dashboard/shipments`, `/dashboard/tasks`, `/dashboard/profile`).

### 14. Enterprise Settings & Settlement Config (`/admin/settings`)
- **Treasury Banking Settlement**: Primary receiving account setup (Bank of China SWIFT, IBAN, Beneficiary Name).
- **Export Compliance Identifiers**: China CR Code, EU EORI Number, and US IRS EIN.
- **Multi-Currency Oracle**: Toggle active base display currency between `USD ($)`, `EUR (€)`, `CNY (¥)`, and `GBP (£)` with live conversion rates.

---

## 🌍 International Trade Standards Supported

| Standard | Implementation Details |
| :--- | :--- |
| **Incoterms® 2020** | Full calculation and documentation support for `FOB` (Free on Board), `CIF` (Cost, Insurance & Freight), `EXW` (Ex Works), `DDP` (Delivered Duty Paid), and `CFR` (Cost and Freight). |
| **ISO Container Types** | Payload & volume math for `20GP` (28 CBM / 21t), `40GP` (58 CBM / 26t), `40HQ` (68 CBM / 26t), and `LCL` (Less than Container Load). |
| **AQL 2.5 Sampling** | ANSI/ASQ Z1.4 / ISO 2859-1 sampling tables with Critical, Major, and Minor defect acceptance thresholds. |
| **Multi-Currency FX** | Instant real-time conversion and localized formatting across `USD`, `EUR`, `CNY`, and `GBP`. |
| **Commercial Invoicing** | Standard international customs invoice format with HS codes, country of origin, port pairings, and trade terms. |

---

## 💻 Tech Stack & Architecture

- **Framework**: [Next.js 16.2.6](https://nextjs.org/) (App Router, Turbopack, React Server Components ready)
- **UI & Runtime**: [React 19.2.4](https://react.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom typography, dark mode tokens, and animations
- **Component Primitives**: [@base-ui/react](https://base-ui.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Iconography**: [@phosphor-icons/react](https://phosphoricons.com/)
- **Form Management & Validation**: [React Hook Form](https://react-hook-form.com/) with [Zod v4](https://zod.dev/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **State Management**: Reactive React Context Store with resilient LocalStorage synchronization

---

## 📂 Project Directory Structure

```
wholesale-management/
├── Brainstorming/                   # Original product specs, PRD, and UX planning documents
│   ├── README.md
│   ├── development-plan.md
│   ├── feature-list.md
│   ├── functionality-list.md
│   ├── prd.md
│   ├── software-proposal.md
│   └── ux-workflows.md
├── app/
│   ├── admin/                       # Executive & Operations Command Suite
│   │   ├── page.tsx                 # Command Center Overview Hub
│   │   ├── activity-log/            # Security & Trade Audit Trail
│   │   ├── approvals/               # Risk Governance & Approval Matrix
│   │   ├── clients/                 # International Buyer CRM
│   │   ├── inventory/               # Warehouse CBM Stock Management
│   │   ├── orders/                  # Orders Kanban & Commercial Invoicing
│   │   ├── payments/                # Treasury & SWIFT Wire Settlement
│   │   ├── production/              # Factory Lines & AQL 2.5 Inspection
│   │   ├── products/                # Product Catalog & Tiered Pricing
│   │   ├── quotations/              # Quotations & Proforma Invoices (PI)
│   │   ├── reports/                 # Executive BI & Export Analytics
│   │   ├── settings/                # Banking, Customs & FX Settings
│   │   ├── shipments/               # Ocean Freight Radar & Container Dispatch
│   │   └── users/                   # Role-Based Access Control
│   ├── dashboard/                   # Sales Staff & Buyer Workspace
│   │   ├── page.tsx                 # Staff Cockpit & Sales Quota
│   │   ├── buyers/                  # Assigned Buyer List
│   │   ├── orders/                  # Open Sales Orders
│   │   ├── products/                # Catalog Quick View
│   │   ├── profile/                 # Rep Profile & Settings
│   │   ├── quotations/              # Active Proposals
│   │   ├── shipments/               # Rep Ocean Shipments
│   │   └── tasks/                   # Action Checklist
│   ├── globals.css                  # Tailwind v4 theme, design tokens & styling
│   ├── layout.tsx                   # Root layout with font definitions & providers
│   ├── not-found.tsx                # Custom 404 page
│   └── page.tsx                     # Root redirect to /admin
├── components/
│   ├── admin/                       # Admin page views and operational hubs
│   ├── clients/                     # Buyer creation & details dialogs
│   ├── dashboard/                   # Dashboard widgets, headers & sidebars
│   ├── layout/                      # ManagementShell, Navigation & Command Palette (⌘K)
│   ├── orders/                      # Create Order, Order Details & Commercial Invoice modals
│   ├── payments/                    # SWIFT payment recording dialogs
│   ├── production/                  # AQL 2.5 Quality Inspection Audit modal
│   ├── products/                    # Product creation & SKU details modals
│   ├── quotations/                  # Proforma Invoice modal & Quote builder
│   ├── shipments/                   # Container booking & tracking modals
│   ├── ui/                          # 50+ Shadcn / Base UI accessible primitives
│   └── ux/                          # Contextual workflow guides & helper banners
├── hooks/                           # Custom React hooks (useMobile, etc.)
├── lib/
│   ├── utils.ts                     # Class merge & utility functions
│   └── wholesale/                   # Domain Logic Core
│       ├── currency-context.tsx     # Multi-currency engine (USD, EUR, CNY, GBP)
│       ├── mock-data.ts             # Realistic export & manufacturing seed data
│       ├── types.ts                 # Full TypeScript domain interfaces & types
│       └── wholesale-store.tsx      # Reactive store with LocalStorage persistence
├── eslint.config.mjs                # ESLint configuration
├── package.json                     # Dependency manifests & NPM scripts
├── tsconfig.json                    # TypeScript compiler configuration
└── README.md                        # Project documentation (this file)
```

---

## 🛠️ Getting Started

### Prerequisites
- **Node.js**: `v20.x` or later
- **Package Manager**: `pnpm` (recommended), `npm`, or `yarn`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/BISHAL120/Wholesale-Management.git
   cd Wholesale-Management
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Start the local development server**:
   ```bash
   pnpm dev
   ```

4. **Access the application**:
   - Open your browser to [http://localhost:3000](http://localhost:3000)
   - Automatically redirects to the **Admin Command Center** at `/admin`
   - Access the **Sales Staff Portal** at `/dashboard`
   - Press <kbd>⌘</kbd> + <kbd>K</kbd> (or <kbd>Ctrl</kbd> + <kbd>K</kbd>) anywhere to open the **Command Palette**

---

## 🧪 Verification & Quality Assurance

The codebase adheres to strict type-safety and code hygiene standards:

- **Type Checking**:
  ```bash
  pnpm typecheck
  ```
- **Code Linting**:
  ```bash
  pnpm lint
  ```
- **Production Build Validation**:
  ```bash
  pnpm build
  ```

---

## 📄 License

Private & Proprietary. Developed for international wholesale, manufacturing, and export operations.
