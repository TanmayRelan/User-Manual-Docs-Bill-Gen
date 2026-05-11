const workflows = {
  contractual: ["Client", "Quote", "SOW", "PO", "Rate Card", "Attendance", "Service Request"],
  permanent: ["Client", "Order", "Reminder"],
};

const sections = [
  { group: "Start", id: "home", title: "Home", eyebrow: "Overview" },
  { group: "Start", id: "workflow", title: "Workflows", eyebrow: "Employee path" },
  { group: "Pages", id: "dashboard", title: "Dashboard", eyebrow: "Overview" },
  { group: "Pages", id: "clients", title: "Clients", eyebrow: "Client directory" },
  { group: "Contractual", id: "quotes", title: "Quotes", eyebrow: "Commercial documents" },
  { group: "Contractual", id: "sows", title: "SOW", eyebrow: "Statements of work" },
  { group: "Contractual", id: "purchase-orders", title: "Purchase Orders", eyebrow: "PO control" },
  { group: "Contractual", id: "rate-cards", title: "Rate Cards", eyebrow: "Employee billing setup" },
  { group: "Contractual", id: "attendance", title: "Attendance", eyebrow: "Monthly presence data" },
  { group: "Contractual", id: "billing", title: "Service Requests", eyebrow: "Billing generation" },
  { group: "Permanent", id: "orders", title: "Orders", eyebrow: "Permanent hiring" },
  { group: "Permanent", id: "reminders", title: "Reminders", eyebrow: "Invoice follow-up" },
  { group: "Admin", id: "activity-logs", title: "Activity Logs", eyebrow: "Audit trail" },
  { group: "Admin", id: "checklists", title: "Employee Checklists", eyebrow: "Daily use" },
];

const pages = {
  dashboard: {
    purpose: "The Dashboard gives new employees a quick operational snapshot before they start work. It shows client count, active employees, active POs, billing runs, pending quotes, total revenue, recent billing runs, PO alerts, and tracker export.",
    employeeGoal: "Use this page first to understand whether there are urgent PO alerts, recent billing runs to download, or tracker data needed by the team.",
    sampleRows: [
      ["Apr 2026", "38", "Rs 18,42,000", "0", "Accepted"],
      ["Mar 2026", "36", "Rs 17,85,000", "2", "Review"],
      ["Feb 2026", "34", "Rs 16,90,000", "0", "Accepted"],
    ],
    columns: ["Month", "Employees", "Amount", "Errors", "Status"],
    actions: [
      ["Quick Action: Generate Billing", "Moves the employee to the Service Requests page to generate billing from files or database records.", "Use after rate cards, attendance, and PO links are ready."],
      ["Download Tracker", "Exports an Excel tracker of order/billing information for reporting.", "Use when management asks for a current tracker."],
      ["Search Billing History", "Filters the billing run table by month, client, amount, or status.", "Use when finding a previous run."],
      ["Refresh Dashboard", "Reloads dashboard counts, chart, alerts, and history.", "Use after another employee updates records."],
      ["Download Run", "Downloads the generated billing workbook for a specific previous run.", "Use only sample or approved business records when training."],
    ],
  },
  clients: {
    purpose: "Clients is the shared starting point for both contract types. Every quote, SOW, PO, rate card, order, and reminder depends on a correct client record.",
    employeeGoal: "Create the correct client type first: Contractual for monthly service billing, Permanent for hiring placement billing.",
    sampleRows: [
      ["Aster Digital", "Contractual", "IT Services", "2 leaves", "Active"],
      ["Nova Retail", "Permanent", "Hiring", "30 days", "Active"],
      ["Helio Systems", "Contractual", "Technology", "0 leaves", "Active"],
    ],
    columns: ["Client", "Type", "Industry", "Rule", "Status"],
    actions: [
      ["Add Client", "Opens the client form. Select Contractual or Permanent before entering details.", "Wrong contract type creates downstream confusion, so choose this carefully."],
      ["Contractual client fields", "Stores client name, abbreviation, contact person, email, phone, industry, default leaves, and address.", "Use for quote, SOW, PO, rate card, attendance, and service request flow."],
      ["Permanent client fields", "Stores client name, abbreviation, address, billing address, contacts, invoice due period, and billing rate percent of CTC.", "Use for order and reminder flow."],
      ["Add Contact", "Adds contact rows for permanent clients.", "These contacts are used for reminder communication."],
      ["Search Clients", "Filters visible clients by name, abbreviation, type, or related fields.", "Use before creating a duplicate client."],
      ["Edit Client", "Updates client details.", "Update before creating dependent documents if contact, billing rate, or address is wrong."],
      ["Delete Client", "Removes a client after confirmation.", "Avoid deleting if quotes, SOWs, POs, rate cards, orders, or reminders exist."],
    ],
  },
  quotes: {
    purpose: "Quotes capture the commercial offer sent to a contractual client. A quote can be drafted, sent, accepted, rejected, amended, downloaded, and converted into a SOW.",
    employeeGoal: "Create the commercial quote, keep its status accurate, then convert accepted quotes into SOW records.",
    sampleRows: [
      ["Q-2026-014", "Aster Digital", "Aarav Mehta", "Rs 3,20,000", "Accepted"],
      ["Q-2026-015", "Helio Systems", "Priya Shah", "Rs 2,75,000", "Sent"],
      ["Q-2026-016", "Crest Labs", "Rohan Iyer", "Rs 1,80,000", "To Be Sent"],
    ],
    columns: ["Quote #", "Client", "Candidate", "Total", "Status"],
    actions: [
      ["Create Quote", "Opens the quote form for client, quote date, validity date, mail header, candidate, line items, side note, footer, sender, designation, and body.", "Use only after the contractual client exists."],
      ["Add Item", "Adds a quote line item and recalculates the quote total.", "Use one row per commercial service or role."],
      ["Save", "Stores a new quote or updates an edited quote.", "After save, verify total, validity, and status."],
      ["Filter Client / Status", "Narrows the quote register by client or lifecycle status.", "Use to find pending or accepted quotes."],
      ["View Quote", "Opens detailed quote information.", "Use before changing status or converting to SOW."],
      ["Edit Quote", "Reopens an existing quote for correction.", "Use before a quote is sent or when internal fields need correction."],
      ["Amend Quote", "Creates a new amended version of a quote.", "Use when the commercial terms changed after the original quote."],
      ["Change Status", "Marks quote as Sent, Accepted, Rejected, Expired, or similar lifecycle state.", "Accepted status is important before SOW conversion."],
      ["Download DOCX", "Downloads the quote document.", "Use for sharing the generated quote outside the app."],
      ["Convert to SOW", "Creates a new SOW or links the quote to an existing SOW.", "Use after quote acceptance."],
      ["Terminate / Delete", "Removes or terminates quote records after confirmation.", "Use carefully because linked document folders may also be affected."],
    ],
  },
  sows: {
    purpose: "SOW stores the contractual work agreement after quote acceptance. It links services, roles, quantity, duration, value, uploaded documents, amendments, and PO files.",
    employeeGoal: "Keep the signed work agreement and its documents organized before linking purchase orders and rate cards.",
    sampleRows: [
      ["SOW-AD-026", "Aster Digital", "Developer", "Rs 9,60,000", "Signed"],
      ["SOW-HS-011", "Helio Systems", "Support", "Rs 6,40,000", "Draft"],
      ["SOW-CL-004", "Crest Labs", "Analyst", "Rs 4,80,000", "Amendment Draft"],
    ],
    columns: ["SOW #", "Client", "Role", "Total Value", "Status"],
    actions: [
      ["LINK SOW", "Creates or links a SOW with client, SOW ID, optional quote, SOW date, effective start, end date, line items, duration, and notes.", "Use after quote acceptance or when manually linking a signed SOW."],
      ["Upload SOW Docs", "Uploads PDF/DOC/DOCX SOW documents either linked with an accepted quote or without a quote.", "Use this to keep generated quote, SOW, and PO files in one folder structure."],
      ["Link With Quote", "Uses an accepted quote and stores the generated quote document with the uploaded SOW.", "Best path when quote was created inside the app."],
      ["Upload Without Quote", "Creates the document folder manually with client, candidate, role, SOW number, and reference date.", "Use when the quote was handled outside the app."],
      ["Refresh Library", "Reloads saved SOW document folders.", "Use after uploading SOW or PO documents."],
      ["Document Filters", "Filters saved document folders by company/client, candidate, role, or SOW number.", "Use when searching old signed files."],
      ["Add Item", "Adds SOW line items for role, quantity, amount, and duration.", "These items guide rate card service selection."],
      ["View / Edit", "Views SOW details or edits the SOW form.", "Use before changing status or linking POs."],
      ["Create Amendment", "Creates an amendment draft from an existing SOW.", "Use when dates, values, services, or quantities change."],
      ["Change Status", "Updates SOW as Draft, Signed, Inactive, Expired, or Terminated.", "Signed SOWs should be used for billing setup."],
      ["Link PO Document", "Uploads a PO file into the saved SOW document folder.", "Use once client sends the purchase order document."],
      ["Delete SOW / Folder", "Deletes SOW records or saved document folders after confirmation.", "Use only when the record is incorrect and not needed downstream."],
    ],
  },
  "purchase-orders": {
    purpose: "Purchase Orders control commercial value, validity, consumption, alerts, renewal, and link back to the SOW.",
    employeeGoal: "Create or link active POs before rate cards and service requests consume value.",
    sampleRows: [
      ["PO-AD-7781", "Aster Digital", "SOW-AD-026", "Rs 9,60,000", "64%", "Active"],
      ["PO-HS-2409", "Helio Systems", "SOW-HS-011", "Rs 6,40,000", "83%", "Active"],
      ["PO-CL-1202", "Crest Labs", "SOW-CL-004", "Rs 4,80,000", "100%", "Exhausted"],
    ],
    columns: ["PO #", "Client", "SOW", "Value", "Consumed", "Status"],
    actions: [
      ["LINK PO", "Opens the PO form for reporting client, SOW branch, SOW, PO number, dates, value, threshold, and notes.", "Use after SOW is ready."],
      ["PO Alerts", "Highlights POs near threshold, expired, or nearing end date.", "Check before monthly billing."],
      ["Filter Client / Status", "Filters PO register by client or status.", "Use to find active, exhausted, inactive, renewed, or expired POs."],
      ["View Details", "Shows PO information and consumption ledger.", "Use before renewal or manual consumption."],
      ["Edit PO", "Updates PO dates, value, threshold, SOW link, or notes.", "Use when PO information was entered incorrectly."],
      ["Record Consumption", "Manually logs a consumed amount against a PO.", "Normally billing acceptance applies consumption; use manual entry only when needed."],
      ["Mark Inactive", "Stops billing consumption for a purchase order.", "Use when PO should no longer be used."],
      ["Renew Purchase Order", "Creates a renewed PO with new number, dates, value, and threshold.", "Use when the old PO is expired or exhausted but work continues."],
    ],
  },
  "rate-cards": {
    purpose: "Rate Cards define employee billing setup for contractual clients: employee code, name, client, SOW, service description, billing rate, leaves, reporting date, PO, and billing status.",
    employeeGoal: "Maintain one accurate billing row per employee/service before attendance and service request generation.",
    sampleRows: [
      ["Aster Digital", "EMP-1042", "Neha Rao", "Developer", "Rs 80,000", "Active"],
      ["Aster Digital", "EMP-1088", "Kunal Verma", "Support", "Rs 62,000", "Paused"],
      ["Helio Systems", "EMP-1130", "Maya Nair", "Analyst", "Rs 70,000", "Active"],
    ],
    columns: ["Client", "Emp Code", "Name", "Service", "Rate", "Billing"],
    actions: [
      ["Add Rate Card", "Creates a rate card row with employee details, client, SOW, service description, duration, rate mode, leaves, reporting date, PO, and billing status.", "Use after SOW and PO exist."],
      ["Upload Excel", "Bulk imports rate card rows from an Excel file.", "Use the sample format to avoid import errors."],
      ["Export", "Downloads current rate cards to Excel.", "Use for review or backup."],
      ["Rate Entry Mode", "Choose monthly rate or hourly rate where available. Hourly fields calculate monthly rate from hours and cap.", "Use the mode agreed in the commercial document."],
      ["Pause Billing", "Temporarily stops invoices for a selected date range.", "Use for temporary holds."],
      ["Disable Billing", "Stops billing from a selected date.", "Use when an employee is no longer billable."],
      ["Search / Filter Client", "Finds rate cards by client, employee, manager, SOW, service, PO, or billing status.", "Use before creating a duplicate employee row."],
      ["Edit Rate Card", "Updates employee billing details.", "Use before generating monthly service requests."],
      ["Delete Rate Card", "Deletes a rate card after confirmation.", "Use only if the row is wrong and has no required history."],
    ],
  },
  attendance: {
    purpose: "Attendance records monthly presence, leaves, billing hours, and working days for contractual employees.",
    employeeGoal: "Upload or review attendance for the billing month before generating the service request.",
    sampleRows: [
      ["EMP-1042", "Neha Rao", "21", "168", "1", "22"],
      ["EMP-1088", "Kunal Verma", "19.5", "156", "2.5", "22"],
      ["EMP-1130", "Maya Nair", "22", "176", "0", "22"],
    ],
    columns: ["Emp Code", "Emp Name", "Present", "Hours", "Leaves", "Total"],
    actions: [
      ["Upload Excel", "Uploads attendance Excel for a selected billing month.", "Use the sample template and verify the month before upload."],
      ["Sample Attendance", "Downloads the expected attendance Excel format.", "Use for training and import preparation."],
      ["Summary Tab", "Shows attendance summary for a selected month.", "Use after upload to confirm days present, billing hours, leaves taken, and total days."],
      ["Load Summary", "Loads summary table for the chosen month.", "Use before service request generation."],
      ["Search Attendance", "Filters the summary by employee or related fields.", "Use to verify one employee quickly."],
      ["Manual Entry", "The page contains a manual entry section in code, but the visible tabs focus on upload and summary.", "Use only if enabled in the app by your team."],
    ],
  },
  billing: {
    purpose: "Service Requests generate monthly billing output for contractual clients from uploaded files or database records. They produce Excel outputs, manager summaries, error reports, and an accept/reject decision.",
    employeeGoal: "Generate the monthly service request only after client, quote, SOW, PO, rate card, and attendance setup is complete.",
    sampleRows: [
      ["Aster Digital", "EMP-1042", "Neha Rao", "Approved", "Rs 76,364"],
      ["Aster Digital", "EMP-1088", "Kunal Verma", "Pending", "Rs 54,954"],
      ["Helio Systems", "EMP-1130", "Maya Nair", "Approved", "Rs 70,000"],
    ],
    columns: ["Client", "Emp Code", "Name", "Approval", "Invoice Amount"],
    actions: [
      ["Rate Card Sample", "Downloads sample rate card Excel.", "Use when preparing file-based billing."],
      ["Attendance Sample", "Downloads sample attendance Excel.", "Use when preparing attendance upload."],
      ["Generate from Files", "Uploads rate card Excel, attendance Excel, and billing month to generate service request output.", "Use for file-based runs."],
      ["Generate from Database", "Selects all or specific clients and a billing month, then generates from stored app data.", "Use after app records are maintained in database."],
      ["Download Full Excel", "Downloads the complete generated workbook.", "Use for full review."],
      ["Service Request", "Downloads the service request output.", "Use for billing operations."],
      ["Manager Approval Request", "Downloads manager approval summary.", "Use when reporting managers need to approve billable values."],
      ["Error Report", "Downloads errors found in the run.", "Fix errors before accepting."],
      ["Review", "Opens a previous billing run for review.", "Use before accept/reject if the run is not final."],
      ["Approve Manager Group", "Approves items for a reporting manager.", "Use when manager approval is received."],
      ["Edit Manager Request", "Adjusts manager approval fields such as billable hours where allowed.", "Use only when correction is approved."],
      ["Accept All Pending", "Approves pending items and applies PO consumption.", "Use only after all values and approvals are checked."],
      ["Reject", "Rejects a service request without consuming PO value.", "Use when output is wrong or client rejects the request."],
    ],
  },
  orders: {
    purpose: "Orders record permanent hiring placements. Each order captures the client, candidate, role, offer/joining dates, CTC, invoice due date, invoice amount, invoice number/date, payment status, and remarks.",
    employeeGoal: "Create the order immediately after a candidate joins or the placement becomes billable, so reminders are generated correctly.",
    sampleRows: [
      ["Nova Retail", "Isha Kapoor", "Store Manager", "Rs 12,00,000", "Rs 96,000", "Pending"],
      ["Prime Finance", "Aditya Sen", "Analyst", "Rs 9,50,000", "Rs 76,000", "Sent"],
      ["Orbit Care", "Sara Ali", "HR Lead", "Rs 14,00,000", "Rs 1,12,000", "Paid"],
    ],
    columns: ["Client", "Candidate", "Role", "CTC", "Invoice", "Status"],
    actions: [
      ["Create Order", "Opens the permanent order form for client, candidate, requisition, role, offer date, joining date, CTC, and remarks.", "Use after creating the permanent client."],
      ["Invoice Due On", "Auto-calculated from the permanent client's invoice due rule.", "Do not manually change it in the order form."],
      ["Invoice Amount", "Auto-calculated from CTC and client billing rate.", "Verify client billing rate before saving order."],
      ["Search Orders", "Filters the order ledger.", "Use to find candidate or client history."],
      ["Edit Order", "Updates order details.", "Use before invoice data is finalized."],
      ["Set Invoice Details", "Stores invoice number and invoice date for the order reminder.", "Use when invoice has been sent."],
      ["Delete Order", "Deletes the order after confirmation.", "Use only for accidental or duplicate orders."],
    ],
  },
  reminders: {
    purpose: "Reminders help the team follow up on permanent hiring invoices and payments. Reminders are grouped into active, upcoming, past, and closed buckets.",
    employeeGoal: "Use reminders daily to send follow-ups, update invoice details, extend dates, mark paid, or close completed reminders.",
    sampleRows: [
      ["Nova Retail", "Isha Kapoor", "Due today", "Invoice pending", "Payment pending"],
      ["Prime Finance", "Aditya Sen", "Upcoming", "Invoice sent", "Payment pending"],
      ["Orbit Care", "Sara Ali", "Closed", "Invoice sent", "Paid"],
    ],
    columns: ["Client", "Candidate", "Bucket", "Invoice", "Payment"],
    actions: [
      ["Refresh", "Reloads reminder buckets and counts.", "Use at the start of the day or after updates."],
      ["Search Reminders", "Filters reminder cards by client, candidate, invoice, payment, or status.", "Use to find one pending follow-up."],
      ["Edit Reminder Emails", "Updates primary and secondary recipient emails.", "Use before sending reminder mail."],
      ["Send Mail", "Sends reminder email if mail integration is configured.", "Use after verifying recipient emails."],
      ["Invoice Sent", "Adds invoice number and invoice date.", "Use once the invoice is dispatched."],
      ["Mark Paid / Mark Pending", "Changes payment status.", "Mark paid only after payment confirmation."],
      ["Extend Reminder", "Moves reminder to a new due date.", "Use when client asks for more time or follow-up is rescheduled."],
      ["Close Reminder", "Closes a reminder.", "Use when no more follow-up is required."],
    ],
  },
  "activity-logs": {
    purpose: "Activity Logs show the audit trail of changes across modules: when something happened, which user did it, module, action, record, and details.",
    employeeGoal: "Use this page to investigate who changed a record and when.",
    sampleRows: [
      ["08 May 2026", "ops@example.com", "Client", "Create", "Aster Digital"],
      ["08 May 2026", "finance@example.com", "PO", "Renew", "PO-AD-7781"],
      ["07 May 2026", "billing@example.com", "Service Request", "Accept", "Apr 2026"],
    ],
    columns: ["When", "User", "Module", "Action", "Record"],
    actions: [
      ["Search Logs", "Searches visible logs by user, module, action, record, or detail.", "Use for quick investigation."],
      ["Module Filter", "Shows logs for one module.", "Use when checking changes to Clients, Quotes, SOWs, POs, Rate Cards, Orders, or Reminders."],
      ["Action Filter", "Shows logs for one action type.", "Use when looking for create, update, delete, send, accept, or reject events."],
      ["Sort Columns", "Sorts by when, user, module, action, record, or details.", "Use to trace the latest activity first."],
    ],
  },
};

function flowMarkup(items) {
  return `<div class="flow">${items.map((item, index) => `<span class="step">${item}</span>${index < items.length - 1 ? '<span class="arrow">to</span>' : ""}`).join("")}</div>`;
}

function previewMarkup(pageId, page) {
  const rows = page.sampleRows || [];
  const cols = page.columns || [];
  return `
    <aside class="preview" aria-label="${pageId} sample UI preview">
      <div class="preview-head">
        <span class="preview-title">${pageId.replace(/-/g, " ")}</span>
        <span class="traffic"><span></span><span></span><span></span></span>
      </div>
      <div class="preview-body">
        <div class="mini-hero">
          <h4>${page.employeeGoal.split(".")[0]}</h4>
          <span class="mini-btn">${primaryAction(page)}</span>
        </div>
        <div class="mini-cards">
          <div class="mini-card"><small>Total</small><strong>${rows.length}</strong></div>
          <div class="mini-card"><small>Visible</small><strong>${rows.length}</strong></div>
          <div class="mini-card"><small>Status</small><strong>Demo</strong></div>
        </div>
        <div class="mini-filter"><span></span><span></span><span></span></div>
        <table class="mini-table">
          <thead><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead>
          <tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${statusCell(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>
    </aside>
  `;
}

function statusCell(value) {
  const v = String(value);
  const lower = v.toLowerCase();
  if (["active", "accepted", "approved", "paid", "signed"].some((s) => lower.includes(s))) return `<span class="status ok">${v}</span>`;
  if (["pending", "draft", "review", "upcoming", "paused"].some((s) => lower.includes(s))) return `<span class="status warn">${v}</span>`;
  if (["sent", "demo"].some((s) => lower.includes(s))) return `<span class="status info">${v}</span>`;
  if (["exhausted", "rejected", "error"].some((s) => lower.includes(s))) return `<span class="status bad">${v}</span>`;
  return v;
}

function primaryAction(page) {
  if (!page.actions || !page.actions.length) return "Open";
  return page.actions[0][0];
}

function actionsMarkup(actions) {
  return `<div class="actions-grid">${actions.map(([title, what, when]) => `
    <details class="action-card">
      <summary>${title}<span>Details</span></summary>
      <div class="action-body">
        <p><b>What it does:</b> ${what}</p>
        <p><b>When to use:</b> ${when}</p>
      </div>
    </details>
  `).join("")}</div>`;
}

function homeMarkup() {
  return `
    <div class="hero">
      <section class="panel">
        <p class="kicker">New employee manual</p>
        <h2>Understand the app, the two client workflows, and every major action before touching live billing data.</h2>
        <p class="lead">TeamBees Billing Engine replaces scattered spreadsheets and email follow-up with one controlled system for contractual service billing and permanent hiring invoice follow-up.</p>
        <div class="chips">
          <span class="chip">Contractual clients</span>
          <span class="chip">Permanent clients</span>
          <span class="chip">Quotes and SOWs</span>
          <span class="chip">PO consumption</span>
          <span class="chip">Service requests</span>
          <span class="chip">Reminders</span>
        </div>
      </section>
      ${previewMarkup("dashboard", pages.dashboard)}
    </div>
    <section class="manual-section">
      <h2>Problem This App Solves</h2>
      <p>The app helps the operations and finance team avoid manual billing mistakes by keeping clients, commercial documents, employee billing data, attendance, purchase order consumption, and permanent hiring follow-up in one place.</p>
      <div class="grid two">
        <div class="note"><strong>Contractual problem:</strong> Monthly service billing needs correct quote, SOW, PO, employee rate, attendance, manager approval, and PO consumption tracking.</div>
        <div class="note"><strong>Permanent problem:</strong> Placement orders need correct CTC-based invoice amount, due date, reminder emails, invoice sent tracking, and payment status tracking.</div>
      </div>
    </section>
    <section class="manual-section">
      <h2>How To Read This Manual</h2>
      <ol>
        <li>Start with the workflow page to understand which path applies to the client.</li>
        <li>Open each page section in order and read the action list.</li>
        <li>Use the UI preview only as sample training data. It intentionally avoids real client information.</li>
        <li>Before doing real work, confirm the client type and the month or document being handled.</li>
      </ol>
    </section>
  `;
}

function workflowMarkup() {
  return `
    <section class="manual-section">
      <h2>Two Client Workflows</h2>
      <p>Every employee should first identify the contract type. The same Clients page is used to create both types, but the downstream workflow is different.</p>
      <div class="grid two">
        <div class="workflow-card">
          <strong>Contractual Client Flow</strong>
          ${flowMarkup(workflows.contractual)}
          <p>This path is used when TeamBees bills recurring services or resources. The final output is a service request and billing workbook, with PO consumption applied after approval.</p>
        </div>
        <div class="workflow-card">
          <strong>Permanent Client Flow</strong>
          ${flowMarkup(workflows.permanent)}
          <p>This path is used for hiring placement billing. The order calculates invoice amount and due date, then reminders manage invoice and payment follow-up.</p>
        </div>
      </div>
    </section>
    <section class="manual-section">
      <h2>Contractual Workflow Rules</h2>
      <ol>
        <li>Create the client as Contractual.</li>
        <li>Create and maintain the quote until it is accepted.</li>
        <li>Create or link the SOW, upload signed documents, and keep status current.</li>
        <li>Link the PO to the correct SOW and confirm value, dates, and threshold.</li>
        <li>Create rate cards for billable employees and link each row to SOW/PO where applicable.</li>
        <li>Upload or verify attendance for the billing month.</li>
        <li>Generate the service request, review errors and manager approvals, then accept or reject.</li>
      </ol>
      <p class="callout">Important: accepting a service request can apply PO consumption. Reject when the output is wrong or not approved.</p>
    </section>
    <section class="manual-section">
      <h2>Permanent Workflow Rules</h2>
      <ol>
        <li>Create the client as Permanent and set invoice due rule and billing rate percent.</li>
        <li>Create an order for the placed candidate with role, joining date, and CTC.</li>
        <li>Check the auto-calculated invoice due date and invoice amount.</li>
        <li>Use reminders to send follow-up, mark invoice sent, extend reminder date, mark paid, or close.</li>
      </ol>
      <p class="callout">Important: if invoice amount looks wrong, check the permanent client's billing rate before editing downstream data.</p>
    </section>
  `;
}

function pageMarkup(id) {
  const page = pages[id];
  return `
    <div class="page-layout">
      <section>
        <div class="manual-section" style="margin-top:0">
          <h2>${sections.find((s) => s.id === id).title}</h2>
          <p>${page.purpose}</p>
          <p class="callout">${page.employeeGoal}</p>
        </div>
        <div class="manual-section">
          <h3>Actions Explained</h3>
          ${actionsMarkup(page.actions)}
        </div>
        <div class="manual-section">
          <h3>Employee Notes</h3>
          ${notesFor(id)}
        </div>
      </section>
      ${previewMarkup(id, page)}
    </div>
  `;
}

function notesFor(id) {
  const notes = {
    dashboard: ["Use the dashboard as a starting point, not as the source for editing records.", "PO alerts should be checked before service request acceptance."],
    clients: ["Always search before adding a client.", "Contract Type decides which fields and workflow apply."],
    quotes: ["Accepted quotes are the cleanest source for SOW conversion.", "Use amendments for changed commercial terms instead of overwriting history."],
    sows: ["Signed SOW status is important for billing confidence.", "Saved document folders should not contain real test data during training."],
    "purchase-orders": ["PO start/end dates and value directly affect billing control.", "Threshold alerts help prevent over-consumption."],
    "rate-cards": ["Employee code should match attendance data exactly.", "Pause and disable billing affect service request generation."],
    attendance: ["Billing month must match the month being generated.", "Always review summary after upload."],
    billing: ["Do not accept until errors, missing PO numbers, and manager approvals are checked.", "Reject keeps output downloadable without applying PO consumption."],
    orders: ["Permanent invoice due date and invoice amount are calculated from client rules.", "Use invoice details action after invoice is actually sent."],
    reminders: ["Keep email recipients correct before sending reminders.", "Mark paid only after payment confirmation."],
    "activity-logs": ["Use this page for investigation and accountability.", "Logs are read-only for normal employees."],
  };
  return `<ul>${(notes[id] || []).map((n) => `<li>${n}</li>`).join("")}</ul>`;
}

function checklistsMarkup() {
  return `
    <section class="manual-section">
      <h2>Daily Employee Checklists</h2>
      <div class="grid two">
        <div class="workflow-card">
          <strong>Contractual billing checklist</strong>
          <ol>
            <li>Confirm client is Contractual.</li>
            <li>Confirm quote, SOW, and PO are linked and current.</li>
            <li>Confirm rate cards are active and linked to the right SOW/PO.</li>
            <li>Upload or verify attendance for the billing month.</li>
            <li>Generate service request.</li>
            <li>Review errors, missing PO numbers, and manager approvals.</li>
            <li>Download outputs for review.</li>
            <li>Accept only after approval; reject if correction is needed.</li>
          </ol>
        </div>
        <div class="workflow-card">
          <strong>Permanent follow-up checklist</strong>
          <ol>
            <li>Confirm client is Permanent.</li>
            <li>Verify billing rate percent and invoice due rule.</li>
            <li>Create order with candidate, role, joining date, and CTC.</li>
            <li>Check invoice due date and invoice amount.</li>
            <li>Open reminders daily.</li>
            <li>Send reminder mail only after checking recipients.</li>
            <li>Mark invoice sent with invoice number and date.</li>
            <li>Mark paid or close reminder when complete.</li>
          </ol>
        </div>
      </div>
    </section>
    <section class="manual-section">
      <h2>Common Mistakes To Avoid</h2>
      <ul>
        <li>Creating a permanent client as contractual, or the reverse.</li>
        <li>Generating service requests before attendance is uploaded for the correct month.</li>
        <li>Accepting a service request before checking PO consumption impact.</li>
        <li>Using real client data in training screenshots or demos.</li>
        <li>Deleting records that have downstream documents, billing runs, or reminders.</li>
      </ul>
    </section>
  `;
}

function renderNav(filter = "") {
  const nav = document.getElementById("navList");
  const filtered = sections.filter((s) => `${s.group} ${s.title} ${s.eyebrow}`.toLowerCase().includes(filter.toLowerCase()));
  let currentGroup = "";
  nav.innerHTML = filtered.map((s) => {
    const group = s.group !== currentGroup ? `<div class="nav-section">${(currentGroup = s.group)}</div>` : "";
    return `${group}<button class="nav-link" data-id="${s.id}" type="button"><span class="dot"></span>${s.title}</button>`;
  }).join("") || '<div class="empty">No manual section found.</div>';
  nav.querySelectorAll(".nav-link").forEach((btn) => btn.addEventListener("click", () => {
    location.hash = btn.dataset.id;
  }));
  updateActiveNav();
}

function render() {
  const id = (location.hash || "#home").replace("#", "");
  const section = sections.find((s) => s.id === id) || sections[0];
  document.getElementById("pageTitle").textContent = section.title === "Home" ? "TeamBees Billing Engine Manual" : section.title;
  document.getElementById("eyebrow").textContent = section.eyebrow;
  const content = document.getElementById("content");
  if (section.id === "home") content.innerHTML = homeMarkup();
  else if (section.id === "workflow") content.innerHTML = workflowMarkup();
  else if (section.id === "checklists") content.innerHTML = checklistsMarkup();
  else content.innerHTML = pageMarkup(section.id);
  updateActiveNav();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function updateActiveNav() {
  const id = (location.hash || "#home").replace("#", "");
  document.querySelectorAll(".nav-link").forEach((btn) => btn.classList.toggle("active", btn.dataset.id === id));
}

document.getElementById("searchInput").addEventListener("input", (event) => renderNav(event.target.value));
document.getElementById("printPage").addEventListener("click", () => window.print());
document.getElementById("expandAll").addEventListener("click", () => {
  document.querySelectorAll("details.action-card").forEach((detail) => {
    detail.open = true;
  });
});
window.addEventListener("hashchange", render);

renderNav();
render();
