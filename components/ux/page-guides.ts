export type PageGuide = {
  job: string
  why: string
  firstAction: string
  firstActionDescription: string
  workflow: Array<{ title: string; description: string }>
  metricReasons: string[]
  recordExplanation: string
  editExplanation: string
  afterSave: string
  statusAction: { label: string; status: string }
  statusOptions: string[]
}

export const adminPageGuides: Record<string, PageGuide> = {
  approvals: {
    job: "Decide which important business changes are allowed to continue.",
    why: "Discounts, credit, refunds, and stock changes can reduce profit or block an order. One decision here controls what the team can do next.",
    firstAction: "Review high-priority requests",
    firstActionDescription:
      "Open the oldest high-impact request, check its business impact, then approve or reject it.",
    workflow: [
      {
        title: "Find the risk",
        description: "Start with high-priority or pending requests.",
      },
      {
        title: "Check the request",
        description:
          "Open it and review the related order, value, and requester.",
      },
      {
        title: "Make the decision",
        description:
          "Edit missing details, then approve or reject the request.",
      },
    ],
    metricReasons: [
      "Work still waiting for your decision.",
      "Shows decision volume and team progress.",
      "Helps spot unclear or risky requests.",
      "Measures whether approvals block operations.",
    ],
    recordExplanation:
      "Each row is one business decision. The impact column shows what money, credit, or stock is affected.",
    editExplanation:
      "Use Edit when the request is missing context. Use Approve only after checking the related record and impact.",
    afterSave:
      "The request is updated and the team can see the latest decision details.",
    statusAction: { label: "Approve request", status: "Approved" },
    statusOptions: ["High priority", "Pending", "Approved", "Rejected"],
  },
  "activity-log": {
    job: "Understand who changed business data and when it changed.",
    why: "A clear audit history helps resolve mistakes, protect the company, and explain changes to buyers or staff.",
    firstAction: "Review recent data changes",
    firstActionDescription:
      "Search by order, person, or record ID when you need to understand what happened.",
    workflow: [
      {
        title: "Choose a record",
        description: "Search for the order, payment, product, or staff member.",
      },
      {
        title: "Read the change",
        description: "Open the event to see the source and responsible person.",
      },
      {
        title: "Record the outcome",
        description:
          "Add a manual note if follow-up or an explanation is needed.",
      },
    ],
    metricReasons: [
      "Shows today’s total system activity.",
      "Counts edits that changed business data.",
      "Connects decisions to the audit trail.",
      "Highlights possible access or security risk.",
    ],
    recordExplanation:
      "Every row records an action, its affected record, who performed it, and where it came from.",
    editExplanation:
      "System events should not be changed. Add or edit only manual investigation notes.",
    afterSave:
      "The audit note becomes part of the mock history for this session.",
    statusAction: { label: "Mark reviewed", status: "Reviewed" },
    statusOptions: ["Order", "Payment", "Inventory", "Quotation", "Reviewed"],
  },
  clients: {
    job: "Keep a complete commercial profile for every buyer company.",
    why: "Sales, credit, interests, and order history in one place help the team sell the right products and avoid payment risk.",
    firstAction: "Follow up with at-risk buyers",
    firstActionDescription:
      "Open buyers on credit hold or without recent activity before contacting healthy accounts.",
    workflow: [
      {
        title: "Find the buyer",
        description: "Search by company, country, interest, or salesperson.",
      },
      {
        title: "Understand the account",
        description: "Review revenue, interests, owner, and account status.",
      },
      {
        title: "Update and act",
        description:
          "Edit details, record the follow-up, then create a quote or order.",
      },
    ],
    metricReasons: [
      "Shows the size and health of your buyer base.",
      "Measures new business development.",
      "Shows which relationships create revenue.",
      "Warns how much unpaid buyer credit is at risk.",
    ],
    recordExplanation:
      "Each row is a buyer company. Revenue shows relationship value; status shows account health and selling risk.",
    editExplanation:
      "Edit the company, market interest, sales owner, or expected value whenever the buyer’s business changes.",
    afterSave:
      "The buyer profile is updated for sales, quotations, orders, and reporting.",
    statusAction: { label: "Mark follow-up complete", status: "Active" },
    statusOptions: [
      "VIP",
      "Active",
      "New",
      "Follow-up due",
      "Credit hold",
      "Inactive",
    ],
  },
  products: {
    job: "Maintain the products that staff can quote and buyers can order.",
    why: "Correct MOQ, price, stock, packaging, and lead time prevent wrong quotations and delivery promises.",
    firstAction: "Review low-stock products",
    firstActionDescription:
      "Check products used in open orders before publishing or accepting more demand.",
    workflow: [
      {
        title: "Check availability",
        description: "Review active, low-stock, and made-to-order products.",
      },
      {
        title: "Verify selling data",
        description:
          "Open the item and check SKU, stock, price, MOQ, and category.",
      },
      {
        title: "Publish the update",
        description: "Edit incorrect data, save, then make the product active.",
      },
    ],
    metricReasons: [
      "Shows total catalog size and active range.",
      "Warns which products may stop sales or orders.",
      "Tracks catalog growth and new selling options.",
      "Estimates the selling value of available products.",
    ],
    recordExplanation:
      "Each row is a sellable product. Stock answers whether it can be promised; price answers what staff should quote.",
    editExplanation:
      "Edit when price, stock, SKU, category, packaging, MOQ, or production availability changes.",
    afterSave:
      "The latest product data becomes available to quotation and sales workflows.",
    statusAction: { label: "Publish product", status: "Active" },
    statusOptions: ["Draft", "Active", "Low stock", "Production", "Inactive"],
  },
  quotations: {
    job: "Turn a buyer request into a clear, profitable wholesale offer.",
    why: "A quotation aligns products, quantity, price, currency, freight, and trade terms before an order is confirmed.",
    firstAction: "Follow up on expiring quotes",
    firstActionDescription:
      "Open quotes expiring this week, verify pricing, then send or contact the buyer.",
    workflow: [
      {
        title: "Choose the opportunity",
        description:
          "Start with approval-needed, draft, or expiring quotations.",
      },
      {
        title: "Verify the offer",
        description:
          "Check buyer, products, price, currency, freight, and validity.",
      },
      {
        title: "Send and follow up",
        description:
          "Edit missing terms, mark sent, then track the buyer response.",
      },
    ],
    metricReasons: [
      "Shows the current potential sales value.",
      "Shows deals waiting for a buyer decision.",
      "Measures how often quotations become orders.",
      "Helps compare deal size and sales effort.",
    ],
    recordExplanation:
      "Each row is a commercial offer. Status tells you who must act next: owner, salesperson, or buyer.",
    editExplanation:
      "Edit products, terms, owner, or value before sending. Accepted quotations should be converted into orders.",
    afterSave:
      "The quotation is updated and ready for approval, sending, or buyer follow-up.",
    statusAction: { label: "Mark as sent", status: "Sent" },
    statusOptions: [
      "Draft",
      "Approval needed",
      "Sent",
      "Negotiating",
      "Accepted",
      "Expired",
    ],
  },
  orders: {
    job: "Control every confirmed order from deposit to delivery.",
    why: "One order view keeps sales, production, warehouse, finance, and shipping aligned on the same promise to the buyer.",
    firstAction: "Resolve orders at risk",
    firstActionDescription:
      "Open delayed, payment-due, or approval-blocked orders before reviewing on-schedule work.",
    workflow: [
      {
        title: "Find the blocker",
        description: "Filter orders by risky status or search the buyer PO.",
      },
      {
        title: "Check the promise",
        description:
          "Review buyer, value, fulfillment stage, and latest update.",
      },
      {
        title: "Move the order",
        description:
          "Edit the record and update its status after the next operation finishes.",
      },
    ],
    metricReasons: [
      "Shows total current workload and sales value.",
      "Shows factory work and possible production delays.",
      "Shows goods that warehouse and shipping must handle.",
      "Measures completed revenue and delivery performance.",
    ],
    recordExplanation:
      "Each row is a confirmed buyer order. Fulfillment tells where the goods are; status tells whether intervention is needed.",
    editExplanation:
      "Edit when the buyer PO, destination, value, owner, or fulfillment stage changes.",
    afterSave:
      "The new order information becomes the latest operational truth for the team.",
    statusAction: { label: "Confirm next stage", status: "On schedule" },
    statusOptions: [
      "Payment due",
      "On schedule",
      "Ready",
      "In transit",
      "Delivered",
      "Delayed",
      "On hold",
    ],
  },
  inventory: {
    job: "Know how much stock is available, reserved, incoming, or at risk.",
    why: "Accurate inventory prevents overselling, production stops, and incorrect delivery commitments.",
    firstAction: "Resolve stock alerts",
    firstActionDescription:
      "Review items below safety stock or reserved for urgent orders, then plan replenishment.",
    workflow: [
      {
        title: "Find the shortage",
        description: "Start with low-stock, negative, or reserved inventory.",
      },
      {
        title: "Verify the quantity",
        description:
          "Open the SKU and compare available, reserved, and expected stock.",
      },
      {
        title: "Adjust or replenish",
        description:
          "Edit the quantity with a reason, then confirm the stock update.",
      },
    ],
    metricReasons: [
      "Shows stock that can be used now.",
      "Warns which SKUs need action.",
      "Shows goods already promised to orders.",
      "Shows money currently tied up in inventory.",
    ],
    recordExplanation:
      "Each row is stock for one SKU and location. Status shows whether sales and production can rely on it.",
    editExplanation:
      "Adjust stock only after a count, receipt, reservation, damage, or approved correction.",
    afterSave:
      "The mock stock balance and its latest update are recorded for this session.",
    statusAction: { label: "Confirm stock update", status: "Healthy" },
    statusOptions: [
      "Healthy",
      "Low stock",
      "Reserved",
      "Incoming",
      "Out of stock",
    ],
  },
  production: {
    job: "Plan and monitor factory work needed to fulfill orders.",
    why: "Production dates, capacity, materials, and delays decide whether buyer delivery promises can be kept.",
    firstAction: "Review delayed work orders",
    firstActionDescription:
      "Open delayed or material-blocked jobs, assign an owner, and update the recovery date.",
    workflow: [
      {
        title: "Review exceptions",
        description: "Start with delayed, blocked, or overdue production.",
      },
      {
        title: "Check dependencies",
        description:
          "Review order, material, factory line, owner, and due date.",
      },
      {
        title: "Update the plan",
        description:
          "Edit the schedule and confirm the next production status.",
      },
    ],
    metricReasons: [
      "Shows all current factory jobs.",
      "Shows work actively consuming capacity.",
      "Highlights delivery risk caused by production.",
      "Measures how much factory capacity is committed.",
    ],
    recordExplanation:
      "Each row is a production job connected to demand. Its status shows progress or the blocker to resolve.",
    editExplanation:
      "Edit the assigned line, owner, quantity, schedule, or status after production planning changes.",
    afterSave: "Sales and operations can use the updated production promise.",
    statusAction: { label: "Confirm production plan", status: "On schedule" },
    statusOptions: [
      "Planned",
      "In production",
      "On schedule",
      "Blocked",
      "Delayed",
      "Completed",
    ],
  },
  shipments: {
    job: "Track goods from warehouse handoff until buyer delivery.",
    why: "Accurate booking, documents, tracking, and ETA updates keep buyers informed and reduce delivery disputes.",
    firstAction: "Update delayed shipments",
    firstActionDescription:
      "Open delayed or document-blocked shipments, verify the carrier update, then notify the buyer.",
    workflow: [
      {
        title: "Check exceptions",
        description:
          "Start with delayed, unbooked, or document-pending shipments.",
      },
      {
        title: "Verify movement",
        description:
          "Review route, carrier, container or tracking ID, and ETA.",
      },
      {
        title: "Update and notify",
        description:
          "Save the latest status, then send the buyer an accurate update.",
      },
    ],
    metricReasons: [
      "Shows goods currently moving to buyers.",
      "Warns which delivery promises changed.",
      "Shows shipments arriving soon and needing follow-up.",
      "Measures goods value currently in transit.",
    ],
    recordExplanation:
      "Each row is one buyer delivery. Route and ETA explain movement; status explains whether action is needed.",
    editExplanation:
      "Edit when booking, carrier, tracking, documents, route, ETA, or delivery status changes.",
    afterSave:
      "The shipment timeline and buyer-facing delivery information are updated.",
    statusAction: { label: "Confirm tracking update", status: "In transit" },
    statusOptions: [
      "Booking needed",
      "Booked",
      "Documents pending",
      "In transit",
      "Delayed",
      "Delivered",
    ],
  },
  payments: {
    job: "Control money received, outstanding balances, and buyer credit risk.",
    why: "Orders should move only when payment conditions are satisfied. Clear balances protect cash flow and profit.",
    firstAction: "Collect overdue balances",
    firstActionDescription:
      "Open the oldest overdue payment, verify the invoice, then record collection activity or payment.",
    workflow: [
      {
        title: "Find the exposure",
        description: "Start with overdue, partial, or high-value balances.",
      },
      {
        title: "Verify the payment",
        description:
          "Check buyer, invoice or order, currency, amount, and due date.",
      },
      {
        title: "Record the outcome",
        description:
          "Edit reference details and mark paid when funds are confirmed.",
      },
    ],
    metricReasons: [
      "Shows money already collected.",
      "Shows cash still expected from buyers.",
      "Warns about late invoices and credit risk.",
      "Helps forecast near-term cash flow.",
    ],
    recordExplanation:
      "Each row connects buyer money to an order or invoice. Status tells finance and operations whether funds are cleared.",
    editExplanation:
      "Edit only after checking the bank reference, currency, amount, due date, and related order.",
    afterSave:
      "The balance status is updated for finance and order release decisions.",
    statusAction: { label: "Record as paid", status: "Paid" },
    statusOptions: ["Pending", "Partial", "Paid", "Overdue", "Refunded"],
  },
  reports: {
    job: "Turn business data into decisions about sales, profit, stock, buyers, and operations.",
    why: "Reports explain what changed, why it changed, and where the owner should act next.",
    firstAction: "Open the executive report",
    firstActionDescription:
      "Start with the monthly business review, then open a focused report for the problem you find.",
    workflow: [
      {
        title: "Choose the question",
        description:
          "Decide whether you need sales, profit, buyer, stock, or delivery insight.",
      },
      {
        title: "Set the scope",
        description:
          "Open a report template and edit date, market, owner, or currency filters.",
      },
      {
        title: "Generate and act",
        description:
          "Generate the report, export it, and follow its priority finding.",
      },
    ],
    metricReasons: [
      "Shows total business performance available to analyze.",
      "Measures profitability after cost.",
      "Highlights money buyers still owe.",
      "Shows inventory value and working capital.",
    ],
    recordExplanation:
      "Each row is a report template. Its detail explains the business question and its owner explains who uses it.",
    editExplanation:
      "Edit the report scope or value to simulate date, market, currency, and team filters.",
    afterSave:
      "The report template is ready to generate with the selected mock scope.",
    statusAction: { label: "Generate report", status: "Ready" },
    statusOptions: ["Draft", "Ready", "Generated", "Scheduled"],
  },
  users: {
    job: "Control which staff members can view or change each part of the business.",
    why: "Correct access protects financial and buyer data while giving every employee the tools needed for their role.",
    firstAction: "Review access changes",
    firstActionDescription:
      "Open pending or recently changed users and confirm their role matches their responsibility.",
    workflow: [
      {
        title: "Find the person",
        description: "Search by name, team, role, or access status.",
      },
      {
        title: "Check responsibility",
        description: "Review role, department, region, and business scope.",
      },
      {
        title: "Save access",
        description:
          "Edit the assignment, then activate or suspend the account.",
      },
    ],
    metricReasons: [
      "Shows everyone with system access.",
      "Shows users actively working in the system.",
      "Highlights invitations or access setup still waiting.",
      "Warns about accounts needing a security review.",
    ],
    recordExplanation:
      "Each row is a staff account. Role and status explain what the person can do and whether access is active.",
    editExplanation:
      "Edit when a person changes role, department, region, responsibility, or employment status.",
    afterSave:
      "The mock role and access status are updated across the owner view.",
    statusAction: { label: "Activate access", status: "Active" },
    statusOptions: ["Invited", "Active", "Review needed", "Suspended"],
  },
  settings: {
    job: "Define the business rules used across every order, price, document, and team workflow.",
    why: "Company, currency, warehouse, tax, document, and notification settings keep every module consistent.",
    firstAction: "Review business defaults",
    firstActionDescription:
      "Check the company, currency, trade terms, and warehouse defaults before changing advanced settings.",
    workflow: [
      {
        title: "Choose a setting group",
        description:
          "Open company, finance, order, warehouse, or notification settings.",
      },
      {
        title: "Review the impact",
        description: "Read which records and users will use this default.",
      },
      {
        title: "Save the change",
        description:
          "Edit the value, confirm it, then verify the updated status.",
      },
    ],
    metricReasons: [
      "Shows configured business areas.",
      "Shows locations used for inventory and orders.",
      "Shows currencies enabled for selling and reporting.",
      "Warns about settings that need owner review.",
    ],
    recordExplanation:
      "Each row is one settings group. The detail explains its scope and the value shows its current default.",
    editExplanation:
      "Edit carefully because a default may affect new records created across the whole business.",
    afterSave:
      "The new mock default is available to future records in this frontend session.",
    statusAction: { label: "Confirm configuration", status: "Active" },
    statusOptions: ["Active", "Review needed", "Draft", "Disabled"],
  },
}

export const staffPageGuides: Record<string, PageGuide> = {
  tasks: {
    job: "Finish the buyer and order work assigned to you today.",
    why: "Tasks turn business problems into clear personal actions so buyer follow-ups and deadlines are not missed.",
    firstAction: "Complete today’s high-priority task",
    firstActionDescription:
      "Open the earliest high-priority task, read its related record, do the work, then mark it complete.",
    workflow: [
      {
        title: "Prioritize",
        description: "Start with high priority and due-today work.",
      },
      {
        title: "Do the work",
        description:
          "Open the task and use its buyer, quote, or order context.",
      },
      {
        title: "Close the loop",
        description: "Edit the note if needed, then mark the task completed.",
      },
    ],
    metricReasons: [
      "Shows what must be finished today.",
      "Shows your completed work and consistency.",
      "Helps plan the next seven days.",
    ],
    recordExplanation:
      "Each card is one action assigned to you. Due time sets priority; the subtitle explains the business reason.",
    editExplanation:
      "Edit the title, context, due date, value, or priority when the task changes.",
    afterSave: "Your updated task returns to the correct priority list.",
    statusAction: { label: "Mark task complete", status: "Completed" },
    statusOptions: ["Due today", "In progress", "Waiting", "Completed"],
  },
  buyers: {
    job: "Manage the buyer accounts assigned to you and keep every relationship moving.",
    why: "Current interests, account value, risk, and follow-up timing help you have better sales conversations.",
    firstAction: "Contact buyers needing follow-up",
    firstActionDescription:
      "Open the highest-value buyer with a follow-up or payment issue, then record the result.",
    workflow: [
      {
        title: "Choose the account",
        description:
          "Start with follow-up due, payment hold, or high-value buyers.",
      },
      {
        title: "Prepare the conversation",
        description: "Review interests, lifetime value, and current business.",
      },
      {
        title: "Record the result",
        description: "Edit the note and mark the follow-up complete.",
      },
    ],
    metricReasons: [
      "Shows the size of your buyer responsibility.",
      "Identifies relationships that need contact.",
      "Shows the revenue value of your portfolio.",
    ],
    recordExplanation:
      "Each card is a buyer assigned to you. Value shows relationship importance; status shows what needs attention.",
    editExplanation:
      "Edit the buyer note, interests, follow-up date, or account context after every important conversation.",
    afterSave:
      "The buyer’s latest sales context is available for your next quote or order.",
    statusAction: { label: "Complete follow-up", status: "Active" },
    statusOptions: [
      "Active",
      "Follow-up due",
      "Payment hold",
      "Waiting for buyer",
    ],
  },
  quotations: {
    job: "Prepare and follow the quotations you own.",
    why: "Clear value, terms, expiry, and buyer status show which opportunities can become orders.",
    firstAction: "Follow up on the next expiring quote",
    firstActionDescription:
      "Open the quotation, verify its offer and expiry, then send it or contact the buyer.",
    workflow: [
      {
        title: "Choose the quote",
        description: "Start with approval-needed or soon-to-expire quotations.",
      },
      {
        title: "Check the offer",
        description:
          "Review buyer, terms, value, validity, and internal approval.",
      },
      {
        title: "Send and track",
        description: "Edit if needed, mark sent, and schedule buyer follow-up.",
      },
    ],
    metricReasons: [
      "Shows your active sales opportunity value.",
      "Shows work waiting for buyer response.",
      "Measures how well your quotes become orders.",
    ],
    recordExplanation:
      "Each card is one offer. Status explains the next owner: you, an approver, or the buyer.",
    editExplanation:
      "Edit the quote context, value, due date, or status before sending it to the buyer.",
    afterSave: "The quotation is ready for its next sales step.",
    statusAction: { label: "Mark as sent", status: "Sent" },
    statusOptions: [
      "Draft",
      "Approval needed",
      "Sent",
      "Negotiating",
      "Accepted",
      "Expired",
    ],
  },
  orders: {
    job: "Keep buyers informed about the orders assigned to you.",
    why: "Buyer-facing order updates reduce questions and make payment, approval, production, and delivery problems easier to solve.",
    firstAction: "Resolve orders needing buyer action",
    firstActionDescription:
      "Open the highest-priority payment or approval blocker and contact the buyer first.",
    workflow: [
      {
        title: "Find the blocker",
        description: "Start with buyer-action or delayed orders.",
      },
      {
        title: "Check operations",
        description:
          "Review current stage, due date, value, and latest internal update.",
      },
      {
        title: "Update the buyer",
        description: "Edit the note and mark the buyer update sent.",
      },
    ],
    metricReasons: [
      "Shows your current order responsibility.",
      "Shows orders blocked by a buyer decision.",
      "Prepares you for this month’s deliveries.",
    ],
    recordExplanation:
      "Each card is an assigned order. Status shows risk; due date shows when your communication matters.",
    editExplanation:
      "Edit the buyer update, due date, context, or status after speaking with operations or the buyer.",
    afterSave:
      "Your latest order context is recorded for the next buyer conversation.",
    statusAction: { label: "Mark buyer updated", status: "Buyer updated" },
    statusOptions: [
      "Buyer action",
      "On schedule",
      "In transit",
      "Buyer updated",
      "Delivered",
      "Delayed",
    ],
  },
  products: {
    job: "Find accurate products to recommend and quote to buyers.",
    why: "Price, MOQ, stock, packaging, and lead time decide whether a product fits the buyer’s request.",
    firstAction: "Check products before quoting",
    firstActionDescription:
      "Search the buyer’s category, then open shortlisted products and confirm availability.",
    workflow: [
      {
        title: "Search the need",
        description: "Use SKU, product, or category from the buyer request.",
      },
      {
        title: "Check selling facts",
        description: "Review MOQ, price, availability, and lead time.",
      },
      {
        title: "Use or request",
        description:
          "Add it to your shortlist or request an operations update.",
      },
    ],
    metricReasons: [
      "Shows products currently available to sell.",
      "Highlights new products for buyer outreach.",
      "Warns which items need confirmation before quoting.",
    ],
    recordExplanation:
      "Each card is a product you can discuss with buyers. Availability and lead time protect your promise.",
    editExplanation:
      "Staff cannot change catalog truth; edit your request note and send it to the product team.",
    afterSave: "Your product request is recorded for operations follow-up.",
    statusAction: { label: "Add to shortlist", status: "Shortlisted" },
    statusOptions: [
      "Available",
      "Low availability",
      "Made to order",
      "Shortlisted",
    ],
  },
  shipments: {
    job: "Give your buyers accurate delivery updates for assigned shipments.",
    why: "Clear route, carrier, tracking, and ETA information builds trust and prevents avoidable delivery confusion.",
    firstAction: "Notify buyers about delays",
    firstActionDescription:
      "Open the delayed shipment, verify the revised ETA, then record that the buyer was informed.",
    workflow: [
      {
        title: "Check exceptions",
        description: "Start with delayed or soon-arriving shipments.",
      },
      {
        title: "Verify the facts",
        description: "Review route, carrier, tracking ID, ETA, and delay.",
      },
      {
        title: "Inform the buyer",
        description: "Edit the note and mark the buyer notification sent.",
      },
    ],
    metricReasons: [
      "Shows deliveries you currently own.",
      "Prepares you for arrivals requiring buyer contact.",
      "Highlights a shipment missing a current update.",
    ],
    recordExplanation:
      "Each card is a delivery for one of your buyers. The ETA and status explain what you must communicate.",
    editExplanation:
      "Edit your shipment note or follow-up date after checking the operations tracking record.",
    afterSave: "Your buyer communication history is updated for the shipment.",
    statusAction: { label: "Mark buyer notified", status: "Buyer notified" },
    statusOptions: ["In transit", "Delayed", "Delivered", "Buyer notified"],
  },
  profile: {
    job: "Keep your contact, language, territory, and buyer-facing introduction accurate.",
    why: "Buyers and coworkers need the right contact details and must understand which markets and accounts you support.",
    firstAction: "Review your contact information",
    firstActionDescription:
      "Check your email, phone, languages, and sales region before editing the buyer introduction.",
    workflow: [
      {
        title: "Review",
        description:
          "Check the current identity, contact, and territory information.",
      },
      {
        title: "Edit",
        description:
          "Change any incorrect field or improve the buyer introduction.",
      },
      {
        title: "Save",
        description: "Save changes and confirm the success message.",
      },
    ],
    metricReasons: [],
    recordExplanation: "The form is your staff and buyer-facing profile.",
    editExplanation:
      "Update it when your phone, language, region, title, or responsibilities change.",
    afterSave: "Your mock staff profile is updated for this frontend session.",
    statusAction: { label: "Save profile", status: "Active" },
    statusOptions: ["Active"],
  },
}
