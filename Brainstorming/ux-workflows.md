# UX and Page Workflow Plan

## Main UX Rule

Every page must answer five questions without training:

1. What job does this page help me finish?
2. Why does this information matter?
3. What should I click first?
4. How do I view and edit a record?
5. What happens after I save or change the status?

## Shared Record Flow

1. Read the page purpose and **Start here** guidance.
2. Use the urgent metric or status filter to find work needing attention.
3. Click the record name or **View** action.
4. Review its business context and recommended next step.
5. Click **Edit**, change the required information, and save.
6. Use the page-specific action such as **Approve**, **Mark paid**, or **Notify buyer**.
7. The record status and latest update change immediately using mock frontend state.

## Owner / Super Admin Pages

| Route                 | Page job and reason                                                                                  | First action                                        | Main flow                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `/admin`              | See business health and exceptions in one control room. The owner needs priorities, not only charts. | Review blocking approvals and overdue money.        | Read action center → open risk → resolve it in its module → return to overview.          |
| `/admin/approvals`    | Control discounts, credit, refunds, and stock changes because they affect profit and order progress. | Open the highest-impact pending request.            | Filter pending → open request → verify impact → edit context → approve or reject.        |
| `/admin/activity-log` | Explain who changed data and when for control, security, and problem solving.                        | Search the affected record or person.               | Search → open event → review source and user → add note → mark reviewed/export.          |
| `/admin/clients`      | Keep buyer identity, interests, value, credit, and relationship ownership together.                  | Contact a credit-hold or inactive high-value buyer. | Find buyer → review profile → edit details → complete follow-up → create quote/order.    |
| `/admin/products`     | Keep the catalog accurate so staff do not quote the wrong price, stock, or lead time.                | Review low-stock products used by open orders.      | Filter alert → open product → verify SKU/price/stock → edit → publish.                   |
| `/admin/quotations`   | Create profitable, complete buyer offers before orders are confirmed.                                | Follow up on quotes expiring soon.                  | Open quote → verify buyer/terms/value → edit → approve/send → track response.            |
| `/admin/orders`       | Keep sales, production, finance, warehouse, and shipping aligned on confirmed work.                  | Resolve delayed, payment-due, or blocked orders.    | Filter risk → open order → review promise → edit → confirm next stage.                   |
| `/admin/inventory`    | Prevent overselling and production stops through accurate available, reserved, and incoming stock.   | Resolve items below safety stock.                   | Open SKU → verify balance → edit adjustment with reason → confirm/replenish.             |
| `/admin/production`   | Protect delivery promises by controlling factory work, materials, dates, and capacity.               | Review delayed or blocked jobs.                     | Open job → check dependencies → edit owner/schedule → confirm production plan.           |
| `/admin/shipments`    | Keep booking, documents, tracking, route, and ETA accurate for buyer delivery.                       | Update delayed shipments.                           | Open exception → verify carrier information → edit tracking/ETA → notify buyer.          |
| `/admin/payments`     | Protect cash flow and decide whether orders can move.                                                | Collect the oldest high-value overdue balance.      | Open payment → verify reference/amount → edit → record paid/partial → release next work. |
| `/admin/reports`      | Answer business questions about sales, profit, buyers, inventory, and delivery.                      | Open the monthly executive report.                  | Choose question → edit scope/filters → generate → export → act on finding.               |
| `/admin/users`        | Give each employee the correct access without exposing unnecessary business data.                    | Review pending and recently changed access.         | Find user → check role/scope → edit → activate or suspend.                               |
| `/admin/settings`     | Keep shared company, currency, warehouse, document, and workflow rules consistent.                   | Review business defaults.                           | Choose group → understand impact → edit value → confirm configuration.                   |

## Staff Workspace Pages

| Route                   | Page job and reason                                                                  | First action                                       | Main flow                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------- | --------------------------------------------------------------------------------- |
| `/dashboard`            | Show only Mia’s work, goals, assigned buyers, and deadlines.                         | Complete the first high-priority task.             | Read today’s action center → open task/account → update it → return to workspace. |
| `/dashboard/tasks`      | Turn assigned business problems into clear daily actions.                            | Open the earliest high-priority task.              | Prioritize → open context → edit task → do work → mark complete.                  |
| `/dashboard/buyers`     | Manage assigned relationships with the right interest, value, and follow-up context. | Contact the highest-value buyer needing follow-up. | Open buyer → prepare conversation → edit note → complete follow-up.               |
| `/dashboard/quotations` | Prepare and follow the offers owned by the staff user.                               | Open the next expiring or approval-needed quote.   | Verify offer → edit → mark sent → schedule follow-up.                             |
| `/dashboard/orders`     | Keep assigned buyers informed about payment, approval, production, and delivery.     | Resolve buyer-action orders.                       | Open blocker → check operations → edit note → mark buyer updated.                 |
| `/dashboard/products`   | Find products that fit buyer requests without promising incorrect availability.      | Search the requested category and confirm stock.   | Search → open product → review MOQ/price/lead time → shortlist/request update.    |
| `/dashboard/shipments`  | Give assigned buyers accurate delivery information.                                  | Notify buyers about changed ETAs.                  | Open delayed shipment → verify tracking → edit note → mark buyer notified.        |
| `/dashboard/profile`    | Keep staff contact, language, region, and buyer-facing details accurate.             | Review contact and sales-region information.       | Review fields → edit → save → confirmation appears.                               |

## Information Design

- Page purpose and reason appear before the data.
- A three-step workflow explains the order of work.
- **Start here** points to the first useful action.
- Every metric explains why it matters.
- Record sections explain what each row or card represents.
- Detail dialogs show context, next step, Edit, and the page-specific status action.
- Edit dialogs use meaningful labels and explain what happens after saving.
