/* HR Agentic AI Workspace – front-end demo. All data is temporary and lives in memory. */
"use strict";

/* ---------- ICONS ---------- */
const ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  chat: '<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  bell: '<path d="M18 9a6 6 0 0 0-12 0c0 6-3 7-3 7h18s-3-1-3-7"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  doc: '<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5M9 13h7M9 17h7"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 14a7 7 0 0 1 4 7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  userplus: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  exit: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/>',
  move: '<path d="M7 7h13l-4-4M17 17H4l4 4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2M6 6l10-3v3"/>',
  shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
  scale: '<path d="M12 3v18M6 21h12M4 7h16M4 7l-2 6a3 3 0 0 0 6 0zM20 7l-2 6a3 3 0 0 0 6 0z"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l4 2"/>',
  inbox: '<path d="M3 13l3-9h12l3 9v7H3z"/><path d="M3 13h5l2 3h4l2-3h5"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6M2 13v3M22 13v3"/>'
};
const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.bot}</svg>`;

/* ---------- PEOPLE ---------- */
const EMPLOYEE = { name: "Karuppasamy V", first: "Karuppasamy", initials: "KV", role: "Employee", id: "EMP-2043", title: "Python Developer", dept: "Engineering", manager: "Priya Sharma", location: "Chennai", joined: "12 Mar 2024", email: "karuppasamy.v@example.com", phone: "+91 90000 00000" };
const MANAGER = { name: "Priya Sharma", first: "Priya", initials: "PS", role: "HR Manager" };

const TEAM = [
  { id: "EMP-2043", name: "Karuppasamy V", title: "Python Developer", dept: "Engineering", status: "Active", location: "Chennai" },
  { id: "EMP-1877", name: "Anitha Raman", title: "UI Designer", dept: "Design", status: "On Leave", location: "Bengaluru" },
  { id: "EMP-1650", name: "Rahul Mehta", title: "QA Engineer", dept: "Engineering", status: "Notice Period", location: "Pune" },
  { id: "EMP-2101", name: "Sneha Iyer", title: "Data Analyst", dept: "Analytics", status: "Onboarding", location: "Hyderabad" },
  { id: "EMP-1422", name: "Vikram Nair", title: "Team Lead", dept: "Engineering", status: "Active", location: "Chennai" },
  { id: "EMP-1933", name: "Meera Joseph", title: "Finance Executive", dept: "Finance", status: "Active", location: "Kochi" }
];

/* ---------- AGENTS ---------- */
const DOMAINS = ["Talent Acquisition", "Employee Lifecycle", "HR Operations", "People Development", "HR Intelligence"];

// q = suggested questions with sample answers; act = a task that needs manager approval
const A = (id, name, domain, ic, desc, steps, keys, q, act) => ({ id, name, domain, icon: ic, desc, steps, keys, q, act });

const AGENTS = [
  A("recruitment", "Recruitment Agent", 0, "users", "Job descriptions, candidate sourcing and shortlisting",
    ["Job requirements received", "Candidate profiles retrieved", "Shortlist prepared"], "candidate hire job shortlist resume offer",
    [["Please shortlist candidates for a Python Developer role.", "I reviewed 42 profiles and shortlisted 3:\n• John Smith – 92% match, 4 yrs Python\n• Divya K – 87% match, 3 yrs Django\n• Arjun Das – 81% match, 5 yrs backend"],
     ["Draft a job description for a Python Developer.", "Here is a draft:\nRole: Python Developer (Engineering, Chennai)\nMust have: Python, REST APIs, SQL, Git\nGood to have: FastAPI, cloud basics\nExperience: 2–5 years"]],
    { q: "Send an offer to John Smith.", type: "Candidate Offer", priority: "High", person: "John Smith", dept: "Engineering", text: "Offer draft is ready for John Smith (Python Developer). Manager approval is required before it is released.", info: { Candidate: "John Smith", Position: "Python Developer", "Offered CTC": "₹14.5 LPA", "Joining date": "18 Jan 2027" } }),
  A("interview", "Interview Agent", 0, "calendar", "Availability, interview scheduling and feedback",
    ["Panel availability checked", "Interview slots identified", "Invitation prepared"], "interview schedule slot feedback panel",
    [["Show available interview slots for John Smith.", "Open slots for the panel:\n• 14 Jan · 10:00 AM\n• 14 Jan · 11:00 AM\n• 15 Jan · 02:00 PM"],
     ["Summarise feedback for the last interview.", "Panel rating 4.2 / 5. Strengths: Python fundamentals, problem solving. To probe: system design. Recommendation: move to the next round."]],
    { q: "Schedule the interview for John Smith.", type: "Interview Scheduling", priority: "Medium", person: "John Smith", dept: "Engineering", text: "Interviewer availability was checked and slots identified. Manager confirmation is required before the invitation is sent.", info: { Candidate: "John Smith", Position: "Python Developer", Panel: "Vikram Nair, Meera Joseph" }, slots: ["14 Jan · 10:00 AM", "14 Jan · 11:00 AM", "15 Jan · 02:00 PM"] }),
  A("onboarding", "Onboarding Agent", 1, "userplus", "Joining activities and onboarding coordination",
    ["New joiner record read", "Checklist assigned", "IT and facility tasks raised"], "onboard joining laptop induction checklist",
    [["What is pending in my onboarding checklist?", "2 items are pending:\n• Upload address proof\n• Complete the security awareness course\nEverything else (ID card, email, laptop) is done."],
     ["Who is my onboarding buddy?", "Your buddy is Vikram Nair (Team Lead, Engineering). A 30-minute intro is suggested for your first week."]],
    { q: "Request a late document submission exception.", type: "Onboarding Exception", priority: "Medium", person: "Sneha Iyer", dept: "Analytics", text: "A new joiner needs extra time to submit the previous employer's relieving letter.", info: { Employee: "Sneha Iyer", "Missing item": "Relieving letter", "Extension asked": "15 days" } }),
  A("support", "Employee Support Agent", 1, "help", "Employee questions and HR requests",
    ["Question understood", "Knowledge base searched", "Answer shared"], "help support query ticket id card insurance benefit",
    [["How do I update my bank details?", "Open My Profile, choose 'Payroll information' and upload a cancelled cheque. Changes made before the 20th apply in the same month."],
     ["What health insurance benefits do I have?", "Your sample plan covers you, spouse and 2 children up to ₹5,00,000 a year. See the Benefits Guide under Documents."]]),
  A("exit", "Exit Agent", 1, "exit", "Exit formalities and clearance tracking",
    ["Resignation recorded", "Clearance requests raised", "Settlement initiated"], "exit resign notice clearance relieving",
    [["What is the notice period?", "The standard notice period is 60 days for confirmed employees and 15 days during probation."],
     ["Show the exit clearance checklist.", "• Manager handover\n• IT asset return\n• Finance dues\n• Admin / ID card\n• Exit interview"]],
    { q: "Start exit clearance for Rahul Mehta.", type: "Exit Clearance", priority: "High", person: "Rahul Mehta", dept: "Engineering", text: "Handover and asset return are recorded. Manager sign-off is required to close exit clearance.", info: { Employee: "Rahul Mehta", "Last working day": "15 Jan 2027", "Assets returned": "Laptop, ID card", "Open dues": "None" } }),
  A("document", "Document Agent", 1, "doc", "Document collection and validation",
    ["Document received", "Details extracted", "Validation completed"], "document letter proof certificate verify upload",
    [["Which documents are missing?", "Only your address proof is missing. PAN, degree certificate and offer letter are on file."],
     ["Generate an employment verification letter.", "A draft letter is ready: name, designation (Python Developer) and joining date (12 Mar 2024). It can be issued after HR signature."]],
    { q: "Verify my uploaded address proof.", type: "Document Verification", priority: "Low", person: EMPLOYEE.name, dept: "Engineering", text: "An address proof was uploaded and read automatically. A reviewer must confirm it.", info: { Employee: EMPLOYEE.name, Document: "Address proof", "Auto-check": "Name matches, address readable" } }),
  A("mobility", "Internal Mobility Agent", 1, "move", "Internal roles and employee movement",
    ["Profile and skills read", "Open roles matched", "Recommendation shared"], "role transfer mobility internal opening move promotion",
    [["Which internal roles match my skills?", "3 matches:\n• Backend Engineer, Platform – 88%\n• Data Engineer, Analytics – 76%\n• AI Engineer, Innovation Lab – 71%"],
     ["What skills do I need for the AI Engineer role?", "Gaps to close: prompt design, vector databases and model evaluation. The Learning Agent has a 6-week path for these."]],
    { q: "Apply for the Backend Engineer role.", type: "Internal Transfer", priority: "Medium", person: EMPLOYEE.name, dept: "Engineering", text: "An internal application needs the current manager's consent.", info: { Employee: EMPLOYEE.name, "Current role": "Python Developer", "Applied role": "Backend Engineer, Platform" } }),
  A("leave", "Leave & Attendance Agent", 2, "clock", "Leave balance and attendance requests",
    ["Balance checked", "Policy rules applied", "Request recorded"], "leave holiday attendance wfh absent balance",
    [["What is my leave balance?", "Casual: 4 days\nSick: 7 days\nEarned: 12 days\nNext holiday: 1 Jan 2027."],
     ["Show my attendance for this month.", "December: 19 days present, 2 work-from-home, 1 leave, no unmarked days."]],
    { q: "Apply for a leave exception of 3 days.", type: "Leave Exception", priority: "Medium", person: EMPLOYEE.name, dept: "Engineering", text: "Casual leave requested beyond the notice rule. Manager approval is required.", info: { Employee: EMPLOYEE.name, Dates: "11–13 Jan 2027", Days: "3", Reason: "Family function" } }),
  A("payroll", "Payroll Agent", 2, "wallet", "Payroll queries and corrections",
    ["Payslip retrieved", "Components compared", "Query resolved"], "salary payroll payslip tax pf deduction reimbursement",
    [["Explain the deductions on my last payslip.", "Your sample payslip shows provident fund, professional tax and income tax (TDS). No unusual deductions this month."],
     ["When is the next salary credit?", "Salary is credited on the last working day: 31 Dec 2026."]],
    { q: "Raise a payroll correction for missed overtime.", type: "Payroll Correction", priority: "High", person: EMPLOYEE.name, dept: "Engineering", text: "Overtime hours were approved but not paid. A correction needs approval.", info: { Employee: EMPLOYEE.name, "Pay period": "Dec 2026", "Overtime hours": "8", Amount: "₹4,200" } }),
  A("policy", "Policy & Compliance Agent", 2, "shield", "Policy search and compliance guidance",
    ["Policy library searched", "Relevant clause found", "Guidance shared"], "policy compliance rule conduct posh wfh remote",
    [["What is the work-from-home policy?", "Up to 2 days a week with manager agreement. Core hours are 11 AM to 4 PM."],
     ["Which compliance trainings are due?", "Information Security (due 15 Jan) and Code of Conduct refresher (due 31 Jan)."]]),
  A("performance", "Performance Agent", 3, "trend", "Performance cycles and reviews",
    ["Goals loaded", "Progress calculated", "Review summary drafted"], "performance goal review appraisal rating",
    [["Show my goals for this cycle.", "• Ship the reporting API – 80%\n• Raise test coverage to 75% – 60%\n• Mentor one new joiner – 40%"],
     ["Help me write my self-appraisal.", "Start with outcomes: what you shipped, the effect it had, and one thing you will improve. Share your notes and I will shape them into a draft."]]),
  A("learning", "Learning Agent", 3, "cap", "Learning paths and course assignments",
    ["Skills assessed", "Courses matched", "Learning path assigned"], "learn course training skill certificate",
    [["Recommend a learning path for me.", "AI Engineering path (6 weeks): prompt design, retrieval, agent workflows and evaluation."],
     ["What courses am I enrolled in?", "Information Security (20% done) and Advanced Python (65% done)."]]),
  A("engagement", "Engagement Agent", 3, "heart", "Employee engagement activities",
    ["Events calendar read", "Interests matched", "Invitation shared"], "event engagement survey activity celebration",
    [["What events are coming up?", "• New Year lunch – 1st week of Jan\n• Hack Day – 22 Jan\n• Wellness session – 29 Jan"],
     ["Share feedback for the pulse survey.", "Thanks. Type your feedback here; in this demo it stays in your browser session only."]]),
  A("relations", "Employee Relations Agent", 3, "scale", "Employee relations support",
    ["Concern logged", "Guidance prepared", "Case owner suggested"], "concern grievance conflict complaint relation",
    [["How do I raise a workplace concern?", "You can speak to your manager or HR partner, or file a confidential concern. An HR case owner replies within 2 working days."],
     ["Help me prepare for a difficult conversation.", "Note the specific situation, its effect on the work and the change you would like. Keep to facts and ask for their view too."]]),
  A("analytics", "HR Analytics Agent", 4, "chart", "HR metrics and workforce insights",
    ["Data collected", "Metrics calculated", "Insight summarised"], "analytics metric attrition report trend insight",
    [["What is the current attrition rate?", "Sample data: 11.4% annualised, down 1.2 points on the previous quarter. Engineering is at 9.8%."],
     ["Show headcount by department.", "Engineering 86 · Sales 34 · Finance 14 · Design 12 · Analytics 10"]]),
  A("planning", "Workforce Planning Agent", 4, "globe", "Headcount and workforce planning",
    ["Current headcount read", "Demand forecast applied", "Plan drafted"], "headcount workforce plan forecast budget capacity",
    [["Forecast hiring needs for next quarter.", "Sample forecast: 9 hires – Engineering 5, Sales 3, Analytics 1."],
     ["Where are the capacity gaps?", "Platform engineering and data analytics are the two teams above 90% utilisation."]])
];
const agentById = (id) => AGENTS.find((a) => a.id === id);

/* ---------- APPROVAL QUEUE (mock, in memory) ---------- */
let nextReq = 1001;
function makeRequest(agentId, data, status = "Pending", date = "30 Dec", note = "") {
  const r = { id: "REQ-" + nextReq++, agentId, type: data.type, priority: data.priority, person: data.person, dept: data.dept, text: data.text, info: data.info, slots: data.slots, status, date, note,
    history: [{ t: date, e: `Created by ${agentById(agentId).name}` }, { t: date, e: "Placed in approval queue" }] };
  if (status !== "Pending") r.history.push({ t: date, e: `${status} by ${MANAGER.name}` });
  return r;
}
const seed = (id, over) => Object.assign({}, agentById(id).act, over);
const requests = [
  makeRequest("interview", seed("interview"), "Pending", "30 Dec"),
  makeRequest("onboarding", seed("onboarding"), "Pending", "30 Dec"),
  makeRequest("exit", seed("exit"), "Pending", "29 Dec"),
  makeRequest("leave", seed("leave", { person: "Anitha Raman", dept: "Design", info: { Employee: "Anitha Raman", Dates: "28–31 Dec 2026", Days: "4", Reason: "Travel" } }), "Approved", "29 Dec"),
  makeRequest("payroll", seed("payroll", { person: "Meera Joseph", dept: "Finance", info: { Employee: "Meera Joseph", "Pay period": "Nov 2026", Amount: "₹2,000" } }), "Rejected", "28 Dec", "Amount already paid in the November cycle."),
  makeRequest("recruitment", seed("recruitment"), "Pending", "28 Dec"),
  makeRequest("payroll", seed("payroll"), "Pending", "27 Dec"),
  makeRequest("document", seed("document"), "Pending", "27 Dec")
];

/* ---------- NOTIFICATIONS, DOCUMENTS ---------- */
const notifications = [
  { role: "employee", title: "Payroll query completed", body: "The Payroll Agent answered your payslip question.", time: "Today", read: false, link: "#/chat/payroll" },
  { role: "employee", title: "Course due soon", body: "Information Security is due on 15 Jan.", time: "Yesterday", read: false, link: "#/chat/learning" },
  { role: "manager", title: "New approval request", body: "Interview Scheduling is waiting for your review.", time: "Today", read: false, link: "#/approvals/REQ-1001" },
  { role: "manager", title: "Exit clearance pending", body: "Rahul Mehta's clearance needs sign-off.", time: "Yesterday", read: false, link: "#/approvals/REQ-1003" }
];
const notify = (role, title, body, link) => notifications.unshift({ role, title, body, link, time: "Just now", read: false });

const DOCS = [
  ["Leave Policy", "Policy", "Casual, sick and earned leave rules.", "Casual leave: 12 days a year. Sick leave: 10 days. Earned leave: 18 days. Planned leave needs 7 days' notice."],
  ["Work From Home Policy", "Policy", "Remote work eligibility and core hours.", "Up to 2 days a week with manager agreement. Core hours 11 AM – 4 PM."],
  ["Code of Conduct", "Compliance", "Expected behaviour at work.", "Act with respect, protect company data, declare conflicts of interest and report concerns."],
  ["Information Security Policy", "Compliance", "Devices, passwords and data handling.", "Lock devices when away, use multi-factor sign-in and never share passwords."],
  ["Benefits Guide", "Benefits", "Insurance and wellness benefits.", "Health cover up to ₹5,00,000 for family, accident cover and an annual health check."],
  ["Offer Letter", "My Document", "Signed offer letter, Mar 2024.", "Sample document: offer for the role of Python Developer, Engineering, Chennai."],
  ["Payslip – Nov 2026", "My Document", "Monthly payslip.", "Sample document: earnings and deductions summary for November 2026."],
  ["Employee Handbook", "Handbook", "Company overview and HR processes.", "Working hours, holidays, performance cycle, grievance process and exit process."]
];

/* ---------- CONVERSATIONS ---------- */
const convos = {};
AGENTS.forEach((a) => {
  const intro = { from: "bot", text: `Hello! I'm your ${a.name}. I can help with ${a.desc.toLowerCase()}. How can I help you?` };
  const mk = (title, date, pair) => ({ title, date, msgs: [intro, { from: "user", text: pair[0] }, { from: "bot", text: pair[1] }] });
  convos[a.id] = { active: 0, list: [mk(a.q[0][0], "Today", a.q[0]), mk(a.q[1][0], "22 Dec", a.q[1])] };
});

/* ---------- STATE ---------- */
const state = { role: "employee", filter: "All", selected: "REQ-1001", reqFilter: "All", docFilter: "All", openDoc: null, query: "", settings: { "Email notifications": true, "Daily approval digest": true, "Highlight high priority requests": true } };

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const badgeClass = { Pending: "pending", Approved: "approved", Rejected: "rejected", "Changes Requested": "progress", Completed: "approved", "In Progress": "progress" };
const badge = (s) => `<em class="${badgeClass[s] || "progress"}">${s}</em>`;
const count = (s) => requests.filter((r) => r.status === s).length;
const mine = () => requests.filter((r) => r.person === EMPLOYEE.name || r.byMe);
const unread = () => notifications.filter((n) => n.role === state.role && !n.read).length;
const empty = (t) => `<div class="empty">${icon("inbox")}<p>${t}</p></div>`;

/* ---------- NAVIGATION ---------- */
const NAV = {
  employee: [["dashboard", "home", "Dashboard"], ["agents", "grid", "HR Agents"], ["history", "history", "Conversations"], ["requests", "list", "My Requests"], ["notifications", "bell", "Notifications"], ["documents", "doc", "Documents & Policies"], ["profile", "user", "My Profile"]],
  manager: [["manager", "home", "Dashboard"], ["approvals", "inbox", "Approval Queue"], ["approved", "check", "Approved"], ["rejected", "x", "Rejected"], ["log", "history", "Request History"], ["m-notifications", "bell", "Notifications"], ["team", "users", "Team Overview"], ["reports", "chart", "Reports"], ["settings", "gear", "Settings"]]
};
const HOME = { employee: "#/dashboard", manager: "#/manager" };
const roleOfPage = (p) => (NAV.manager.some((n) => n[0] === p) ? "manager" : "employee");
const route = () => { const [page, param] = location.hash.replace(/^#\//, "").split("/"); return { page: page || "dashboard", param }; };
const go = (h) => { if (location.hash === h) render(); else location.hash = h; };

/* ---------- SHARED PIECES ---------- */
const card = (title, sub, body, extra = "", cls = "") => `<section class="card ${cls}"><div class="section-heading"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div>${extra}</div>${body}</section>`;
const stat = (ic, label, value, href) => `<a class="stat-card" href="${href}"><span>${icon(ic)}</span><small>${label}</small><strong>${value}</strong></a>`;
const agentCard = (a) => `<a class="agent-card" href="#/chat/${a.id}"><span class="agent-icon">${icon(a.icon)}</span><b>${a.name}</b><small>${a.desc}</small></a>`;
const notifList = (list) => list.length ? list.map((n) => `<button class="notif ${n.read ? "" : "unread"}" data-notif="${notifications.indexOf(n)}"><span class="agent-icon">${icon("bell")}</span><div><b>${esc(n.title)}</b><small>${esc(n.body)}</small></div><time>${n.time}</time></button>`).join("") : empty("No notifications");
const table = (list, base) => list.length ? `<div class="table-wrap"><table><thead><tr><th>REQUEST ID</th><th>REQUEST TYPE</th><th>EMPLOYEE / CANDIDATE</th><th>PRIORITY</th><th>STATUS</th></tr></thead><tbody>${list.map((r) => `<tr tabindex="0" data-href="#/${base}/${r.id}" class="${r.id === state.selected ? "selected" : ""}"><td>${r.id}</td><td><b>${r.type}</b><small>${agentById(r.agentId).name}</small></td><td>${esc(r.person)}<small>${r.date}</small></td><td><span class="prio ${r.priority.toLowerCase()}">${r.priority}</span></td><td>${badge(r.status)}</td></tr>`).join("")}</tbody></table></div>` : empty("No requests here yet");

function stages(r) {
  const s = [["HR Agent", "Workflow executed", "done"], ["Mock Queue", "Request queued", "done"]];
  if (r.status === "Pending") s.push(["Manager", "Waiting for review", "now"], ["Agent Workflow", "Paused", ""]);
  else if (r.status === "Approved") s.push(["Manager", "Approved", "done"], ["Agent Workflow", "Resumed and completed", "done"]);
  else if (r.status === "Rejected") s.push(["Manager", "Rejected", "stop"], ["Agent Workflow", "Stopped", "stop"]);
  else s.push(["Manager", "Changes requested", "now"], ["Agent Workflow", "Waiting for update", ""]);
  return `<ol class="stages">${s.map(([a, b, c]) => `<li class="${c}"><b>${a}</b><small>${b}</small></li>`).join("")}</ol>`;
}

function details(r, forManager) {
  if (!r) return card("Request Details", "", empty("Select a request to view its details"), "", "request-details");
  const a = agentById(r.agentId);
  const emp = TEAM.find((t) => t.name === r.person);
  const actions = forManager
    ? (r.status === "Pending"
      ? `<div class="approval-notice">${icon("shield")} Manager approval is required before the agent continues the workflow.</div>
         <textarea id="note" placeholder="Comment (required when requesting changes)"></textarea>
         <div class="decision-buttons"><button class="approve" data-decide="Approved">✓ Approve Request</button><button class="reject" data-decide="Rejected">✕ Reject Request</button><button class="changes" data-decide="Changes Requested">Request Changes</button></div>`
      : "")
    : (r.status === "Changes Requested" ? `<textarea id="note" placeholder="Describe what you updated"></textarea><button class="btn primary" data-resubmit>Resubmit for approval</button>` : "");
  return card("Request Details", "", `
    <div class="detail-title"><span>${icon(a.icon)}</span><div><b>${r.type}</b><small>Submitted by ${a.name} · ${r.date}</small></div>${badge(r.status)}</div>
    <p class="description">${r.text}</p>
    <h4>Employee information</h4>
    <div class="detail-info">
      <div><small>Name</small><b>${esc(r.person)}</b></div><div><small>Department</small><b>${r.dept}</b></div>
      <div><small>Employee ID</small><b>${emp ? emp.id : "External candidate"}</b></div><div><small>Designation</small><b>${emp ? emp.title : (r.info.Position || "—")}</b></div>
    </div>
    <h4>Request information</h4>
    <div class="detail-info">${Object.entries(r.info).map(([k, v]) => `<div><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>
    ${r.slots ? `<h4>Proposed interview slots</h4><div class="slots">${r.slots.map((s) => `<span>${s}</span>`).join("")}</div>` : ""}
    <h4>Agent information</h4>
    <div class="detail-info"><div><small>Agent</small><b>${a.name}</b></div><div><small>Domain</small><b>${DOMAINS[a.domain]}</b></div></div>
    <h4>Workflow status</h4>${stages(r)}
    ${r.note ? `<div class="approval-notice"><b>Comment:</b> ${esc(r.note)}</div>` : ""}
    <h4>Request history</h4><ul class="timeline">${r.history.map((h) => `<li><time>${h.t}</time>${esc(h.e)}</li>`).join("")}</ul>
    ${actions}`, `<span class="request-number">${r.id}</span>`, "request-details");
}

/* ---------- PAGES ---------- */
const PAGES = {
  dashboard() {
    const my = mine();
    return {
      eyebrow: "EMPLOYEE WORKSPACE", title: `Hello, ${EMPLOYEE.first}! 👋`, sub: "Your AI HR assistant is ready. What would you like to do today?",
      html: `<div class="featured">${AGENTS.slice(0, 5).map((a) => `<a class="feature-card" href="#/chat/${a.id}"><span class="agent-icon">${icon(a.icon)}</span><div><b>${a.name}</b><small>${a.desc}</small></div></a>`).join("")}</div>
      <div class="stats">${stat("list", "My Requests", my.length, "#/requests")}${stat("clock", "Pending", my.filter((r) => r.status === "Pending").length, "#/requests")}${stat("check", "Approved", my.filter((r) => r.status === "Approved").length, "#/requests")}${stat("bell", "Unread Notifications", unread(), "#/notifications")}</div>
      <div class="workspace-grid">
        ${card("Recent conversations", "Pick up where you left off", AGENTS.slice(0, 5).map((a) => { const c = convos[a.id].list[convos[a.id].active]; return `<a class="request" href="#/chat/${a.id}"><span class="agent-icon">${icon(a.icon)}</span><div><b>${a.name}</b><small>${esc(c.title)}</small></div><small>${c.date}</small></a>`; }).join(""), `<a href="#/history">View all →</a>`)}
        <div class="right-column">
          ${card("My Requests", "", my.slice(0, 3).map((r) => `<a class="request" href="#/requests/${r.id}"><span class="agent-icon">${icon(agentById(r.agentId).icon)}</span><div><b>${r.type}</b><small>${agentById(r.agentId).name}</small></div>${badge(r.status)}</a>`).join("") || empty("No requests yet"), `<a href="#/requests">View all →</a>`)}
          ${card("Quick Links", "", `<div class="quick-links"><a href="#/profile">${icon("user")}<small>Profile</small></a><a href="#/chat/leave">${icon("calendar")}<small>Leave</small></a><a href="#/documents">${icon("heart")}<small>Benefits</small></a><a href="#/documents">${icon("doc")}<small>Policies</small></a></div>`)}
        </div>
      </div>
      <section class="agents-section"><div class="section-heading"><div><h2>Explore HR Agents</h2><p>Choose a specialized agent to start a conversation.</p></div><span class="count">16 SPECIALIZED AGENTS</span></div>${agentGroups(AGENTS)}</section>`
    };
  },
  agents() {
    return { eyebrow: "EMPLOYEE WORKSPACE", title: "HR Agents", sub: "16 specialized agents across 5 HR domains.", search: "Search agents...",
      html: `<section class="agents-section flush">${agentGroups(AGENTS.filter((a) => match(a.name + a.desc + DOMAINS[a.domain]))) || empty("No agents match your search")}</section>` };
  },
  chat(id) {
    const a = agentById(id) || AGENTS[0];
    const c = convos[a.id], cur = c.list[c.active];
    const related = requests.filter((r) => r.agentId === a.id);
    const chips = [...a.q.map((q) => q[0]), ...(a.act ? [a.act.q] : [])];
    const latest = cur.reqId && requests.find((r) => r.id === cur.reqId);
    const steps = a.steps.map((s) => `<li class="done">${s}</li>`);
    if (a.act) steps.push(!latest ? `<li>Manager approval (only if required)</li>` : latest.status === "Approved" ? `<li class="done">Approved – workflow resumed</li>` : latest.status === "Rejected" ? `<li class="stop">Rejected – workflow stopped</li>` : `<li class="now">${latest.status === "Pending" ? "Waiting for manager approval" : "Changes requested"}</li>`);
    return { eyebrow: DOMAINS[a.domain].toUpperCase(), title: a.name, sub: a.desc,
      html: `<div class="chat-layout">
        <aside class="card history-pane"><button class="btn primary" data-newchat="${a.id}">${icon("plus")} New chat</button>
          <h4>Conversation history</h4>${c.list.map((h, i) => `<button class="history-item ${i === c.active ? "active" : ""}" data-convo="${i}" data-agent="${a.id}"><b>${esc(h.title)}</b><small>${h.date}</small></button>`).join("")}
          <h4>Switch agent</h4><select id="agentSwitch">${AGENTS.map((x) => `<option value="${x.id}" ${x.id === a.id ? "selected" : ""}>${x.name}</option>`).join("")}</select></aside>
        <section class="card chat">
          <div class="card-heading"><div class="chat-id"><span class="agent-icon">${icon(a.icon)}</span><div><h2>${a.name}</h2><small>${DOMAINS[a.domain]} · AI Assistant</small></div></div><span class="online">● Online</span></div>
          <div class="messages" id="messages">${cur.msgs.map((m) => `<div class="${m.from === "bot" ? "bot-message" : "user-message"}">${esc(m.text)}${m.link ? `<br><a href="#/requests/${m.link}">Track ${m.link} →</a>` : ""}</div>`).join("")}${cur.typing ? '<div class="bot-message typing"><i></i><i></i><i></i></div>' : ""}</div>
          <div class="chips">${chips.map((q) => `<button data-ask="${esc(q)}">${esc(q)}</button>`).join("")}</div>
          <form class="chat-input" id="chatForm" data-agent="${a.id}"><input id="chatText" type="text" autocomplete="off" placeholder="Message ${a.name}..." aria-label="Message"><button type="submit" aria-label="Send">${icon("send")}</button></form>
          <p class="demo-note">Demo mode: responses are sample data.</p>
        </section>
        <aside class="right-column side-pane">
          ${card("Workflow status", "", `<ul class="steps">${steps.join("")}</ul>`)}
          ${card("Request status", "", related.length ? related.slice(-4).reverse().map((r) => `<a class="request" href="#/requests/${r.id}"><div><b>${r.type}</b><small>${r.id} · ${esc(r.person)}</small></div>${badge(r.status)}</a>`).join("") : `<p class="description pad">This agent has no approval requests.</p>`)}
        </aside></div>` };
  },
  history() {
    const rows = AGENTS.flatMap((a) => convos[a.id].list.map((c, i) => ({ a, c, i }))).filter((x) => match(x.a.name + x.c.title));
    rows.sort((x, y) => (x.c.date === "Today" ? 0 : 1) - (y.c.date === "Today" ? 0 : 1));
    return { eyebrow: "EMPLOYEE WORKSPACE", title: "Conversation History", sub: "All your conversations with HR agents in this session.", search: "Search conversations...",
      html: card("Conversations", `${rows.length} shown`, rows.map(({ a, c, i }) => `<button class="request" data-convo="${i}" data-agent="${a.id}"><span class="agent-icon">${icon(a.icon)}</span><div><b>${esc(c.title)}</b><small>${a.name}</small></div><small>${c.date}</small></button>`).join("") || empty("No conversations match")) };
  },
  requests(id) {
    const all = mine();
    const list = all.filter((r) => (state.reqFilter === "All" || r.status === state.reqFilter) && match(r.id + r.type + agentById(r.agentId).name));
    const sel = requests.find((r) => r.id === id) || list[0];
    state.selected = sel && sel.id;
    return { eyebrow: "EMPLOYEE WORKSPACE", title: "My Requests", sub: "Track the status of requests your agents raised.", search: "Search requests...",
      html: `<div class="approval-layout">${card("Requests", `${list.length} shown`, table(list, "requests"), filterSelect("reqFilter"), "approval-queue")}${details(sel, false)}</div>` };
  },
  notifications() { return notifPage("employee", "EMPLOYEE WORKSPACE"); },
  "m-notifications"() { return notifPage("manager", "MANAGER / HR ADMIN WORKSPACE"); },
  documents() {
    const cats = ["All", ...new Set(DOCS.map((d) => d[1]))];
    const list = DOCS.map((d, i) => ({ d, i })).filter(({ d }) => (state.docFilter === "All" || d[1] === state.docFilter) && match(d[0] + d[2]));
    const open = DOCS[state.openDoc];
    return { eyebrow: "EMPLOYEE WORKSPACE", title: "Documents & Policies", sub: "HR policies, handbooks and your own documents.", search: "Search documents...",
      html: `<div class="tabs">${cats.map((c) => `<button class="${c === state.docFilter ? "active" : ""}" data-doccat="${c}">${c}</button>`).join("")}</div>
      ${open ? card(open[0], open[1], `<p class="description pad">${open[3]}</p><button class="btn primary" data-download="${state.openDoc}">Download sample</button>`, `<button class="btn" data-doc="">Close</button>`, "doc-view") : ""}
      <div class="agent-grid">${list.map(({ d, i }) => `<button class="agent-card" data-doc="${i}"><span class="agent-icon">${icon("doc")}</span><b>${d[0]}</b><small>${d[2]}</small><span class="tag">${d[1]}</span></button>`).join("")}</div>${list.length ? "" : empty("No documents match")}` };
  },
  profile() {
    const e = EMPLOYEE;
    const info = (o) => `<div class="detail-info">${Object.entries(o).map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join("")}</div>`;
    return { eyebrow: "EMPLOYEE WORKSPACE", title: "My Profile", sub: "Your employment details.",
      html: `<section class="card profile-hero"><div class="avatar big">${e.initials}</div><div><h2>${e.name}</h2><p>${e.title} · ${e.dept}</p></div>${badge("Approved").replace("Approved", "Active")}</section>
      <div class="two-col">${card("Employment", "", info({ "Employee ID": e.id, Department: e.dept, "Reporting manager": e.manager, "Date of joining": e.joined }))}${card("Contact", "", info({ Email: e.email, Phone: e.phone, Location: e.location, "Work mode": "Hybrid" }))}
      ${card("Leave balance", "", info({ Casual: "4 days", Sick: "7 days", Earned: "12 days", "Next holiday": "1 Jan 2027" }))}${card("Skills", "", `<div class="slots pad">${["Python", "Django", "REST APIs", "SQL", "Git"].map((s) => `<span>${s}</span>`).join("")}</div>`)}</div>` };
  },
  manager() {
    const pend = requests.filter((r) => r.status === "Pending");
    return { eyebrow: "MANAGER / HR ADMIN WORKSPACE", title: "Approval Dashboard", sub: "Review and process approval requests submitted by HR agents.",
      html: `<div class="stats">${stat("clock", "Pending Approvals", pend.length, "#/approvals")}${stat("check", "Approved", count("Approved"), "#/approved")}${stat("x", "Rejected", count("Rejected"), "#/rejected")}${stat("move", "Changes Requested", count("Changes Requested"), "#/log")}</div>
      ${card("Pending approvals", "Select a request to review it", table(pend, "approvals"), `<a href="#/approvals">Open queue →</a>`)}
      <section class="queue-info card"><h3>Approval Workflow</h3><div class="flow">${[["bot", "HR Agent", "Creates request"], ["send", "Message Queue", "Mock in-memory array"], ["list", "Approval Queue", "Manager receives it"], ["user", "Manager", "Reviews and decides"], ["gear", "Agent Workflow", "Resumes or stops"]].map(([i, a, b]) => `<div>${icon(i)}<b>${a}</b><small>${b}</small></div>`).join("<span>→</span>")}</div></section>` };
  },
  approvals(id) {
    if (id) { const r = requests.find((x) => x.id === id); if (r) state.selected = id; }
    const list = requests.filter((r) => (state.filter === "All" || r.status === state.filter) && match(r.id + r.type + r.person + agentById(r.agentId).name));
    const sel = requests.find((r) => r.id === (id || state.selected)) || list[0];
    state.selected = sel && sel.id;
    return { eyebrow: "MANAGER / HR ADMIN WORKSPACE", title: "Approval Queue", sub: "Requests received from agent workflows.", search: "Search requests...",
      html: `<div class="approval-layout">${card("Approval Queue", `${list.length} requests`, table(list, "approvals"), filterSelect("filter"), "approval-queue")}${details(sel, true)}</div>` };
  },
  approved(id) { return decided("Approved", "approved", id); },
  rejected(id) { return decided("Rejected", "rejected", id); },
  log(id) {
    const list = requests.filter((r) => match(r.id + r.type + r.person));
    const sel = requests.find((r) => r.id === id) || list[0];
    state.selected = sel && sel.id;
    return { eyebrow: "MANAGER / HR ADMIN WORKSPACE", title: "Request History", sub: "Every request and what happened to it.", search: "Search history...",
      html: `<div class="approval-layout">${card("All requests", `${list.length} shown`, table(list, "log"), "", "approval-queue")}${details(sel, true)}</div>` };
  },
  team() {
    const list = TEAM.filter((t) => match(t.name + t.title + t.dept));
    return { eyebrow: "MANAGER / HR ADMIN WORKSPACE", title: "Team Overview", sub: "People in your organisation (sample).", search: "Search team...",
      html: card("Team members", `${list.length} people`, `<div class="table-wrap"><table><thead><tr><th>ID</th><th>NAME</th><th>DESIGNATION</th><th>DEPARTMENT</th><th>LOCATION</th><th>STATUS</th><th>OPEN REQUESTS</th></tr></thead><tbody>${list.map((t) => `<tr><td>${t.id}</td><td>${t.name}</td><td>${t.title}</td><td>${t.dept}</td><td>${t.location}</td><td><em class="${t.status === "Active" ? "approved" : "pending"}">${t.status}</em></td><td>${requests.filter((r) => r.person === t.name && r.status === "Pending").length}</td></tr>`).join("")}</tbody></table></div>`) };
  },
  reports() {
    const bars = (rows) => { const max = Math.max(1, ...rows.map((r) => r[1])); return `<div class="bars">${rows.map(([l, v]) => `<div><span>${l}</span><i><b style="width:${(v / max) * 100}%"></b></i><strong>${v}</strong></div>`).join("")}</div>`; };
    return { eyebrow: "MANAGER / HR ADMIN WORKSPACE", title: "Reports", sub: "Live summary of this demo session.",
      html: `<div class="two-col">${card("Requests by status", "", bars(["Pending", "Approved", "Rejected", "Changes Requested"].map((s) => [s, count(s)])))}${card("Requests by domain", "", bars(DOMAINS.map((d, i) => [d, requests.filter((r) => agentById(r.agentId).domain === i).length])))}${card("Requests by agent", "", bars(AGENTS.filter((a) => a.act).map((a) => [a.name, requests.filter((r) => r.agentId === a.id).length])))}</div><button class="btn primary" data-export>Export requests (CSV)</button>` };
  },
  settings() {
    return { eyebrow: "MANAGER / HR ADMIN WORKSPACE", title: "Settings", sub: "Demo preferences. They reset when the page reloads.",
      html: card("Preferences", "", Object.entries(state.settings).map(([k, v]) => `<label class="setting"><span>${k}</span><input type="checkbox" data-setting="${k}" ${v ? "checked" : ""}></label>`).join("")) };
  }
};

const match = (text) => text.toLowerCase().includes(state.query.toLowerCase());
const agentGroups = (list) => DOMAINS.map((d, i) => { const g = list.filter((a) => a.domain === i); return g.length ? `<h3>0${i + 1} · ${d}</h3><div class="agent-grid">${g.map(agentCard).join("")}</div>` : ""; }).join("");
const filterSelect = (key) => `<select data-filter="${key}" aria-label="Filter by status">${["All", "Pending", "Approved", "Rejected", "Changes Requested"].map((s) => `<option value="${s}" ${state[key] === s ? "selected" : ""}>${s === "All" ? "All Requests" : s}</option>`).join("")}</select>`;
function notifPage(role, eyebrow) {
  return { eyebrow, title: "Notifications", sub: "Updates from agents and approvals.", html: card("Notifications", `${unread()} unread`, notifList(notifications.filter((n) => n.role === role)), `<button class="btn" data-readall>Mark all as read</button>`) };
}
function decided(status, base, id) {
  const list = requests.filter((r) => r.status === status && match(r.id + r.type + r.person));
  const sel = list.find((r) => r.id === id) || list[0];
  state.selected = sel && sel.id;
  return { eyebrow: "MANAGER / HR ADMIN WORKSPACE", title: `${status} Requests`, sub: status === "Approved" ? "These agent workflows resumed." : "These agent workflows were stopped.", search: "Search requests...",
    html: `<div class="approval-layout">${card(status, `${list.length} requests`, table(list, base), "", "approval-queue")}${details(sel, true)}</div>` };
}

/* ---------- RENDER ---------- */
let lastPage = "";
function render() {
  let { page, param } = route();
  if (!PAGES[page]) page = "dashboard";
  if (page !== "chat") state.role = roleOfPage(page); else state.role = "employee";
  const changed = page + (param || "") !== lastPage;
  if (changed) $("#screen").classList.remove("fade");
  const view = PAGES[page](param);

  $("#eyebrow").textContent = view.eyebrow;
  $("#pageTitle").textContent = view.title;
  $("#pageSubtitle").textContent = view.sub;
  $("#search").placeholder = view.search || "Search agents...";
  $("#screen").innerHTML = view.html;
  if (changed) { void $("#screen").offsetWidth; $("#screen").classList.add("fade"); window.scrollTo(0, 0); }
  lastPage = page + (param || "");

  const u = state.role === "manager" ? MANAGER : EMPLOYEE;
  $("#userAvatar").textContent = u.initials;
  $("#userName").textContent = u.name;
  $("#userRole").textContent = u.role;
  document.querySelectorAll("[data-role]").forEach((b) => b.classList.toggle("active", b.dataset.role === state.role));
  const current = page === "chat" ? "agents" : page;
  const badges = { approvals: count("Pending"), notifications: unread(), "m-notifications": unread() };
  $("#nav").innerHTML = NAV[state.role].map(([p, ic, label]) => `<a href="#/${p}" class="${p === current ? "active" : ""}">${icon(ic)}<span>${label}</span>${badges[p] ? `<i class="nav-badge">${badges[p]}</i>` : ""}</a>`).join("");
  $("#bellBtn").innerHTML = icon("bell") + (unread() ? `<i class="nav-badge">${unread()}</i>` : "");
  const box = $("#messages");
  if (box) box.scrollTop = box.scrollHeight;
}

function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  $("#toasts").appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

/* ---------- CHAT ---------- */
function send(agentId, raw) {
  const text = raw.trim();
  if (!text) return;
  const a = agentById(agentId);
  const c = convos[agentId], cur = c.list[c.active];
  if (cur.title === "New conversation") cur.title = text;
  cur.date = "Today";
  cur.msgs.push({ from: "user", text });
  cur.typing = true;
  render();
  setTimeout(() => {
    cur.typing = false;
    cur.msgs.push(reply(a, text, cur));
    if (route().page === "chat" && route().param === agentId) { render(); const i = $("#chatText"); if (i) i.focus(); }
  }, 700);
}

const STOP = new Set("the a an my for of to is are what how show me i do on and this can you please".split(" "));
const words = (s) => s.toLowerCase().match(/[a-z]+/g)?.filter((w) => !STOP.has(w)) || [];

function reply(a, text, convo) {
  const t = text.toLowerCase();
  const exact = a.q.find((q) => q[0].toLowerCase() === t);
  if (exact) return { from: "bot", text: exact[1] };
  const wantsAct = a.act && (t === a.act.q.toLowerCase() || (/\b(apply|raise|send|schedule|start|request|verify|submit)\b/.test(t) && words(a.act.q + " " + a.act.type).some((w) => w.length > 3 && !["send", "apply", "raise", "start", "request"].includes(w) && t.includes(w))));
  if (wantsAct) {
    const open = requests.find((r) => r.agentId === a.id && r.type === a.act.type && r.person === a.act.person && r.status === "Pending");
    if (open) { convo.reqId = open.id; open.byMe = true; return { from: "bot", text: `${open.id} is already waiting for manager approval.`, link: open.id }; }
    const r = makeRequest(a.id, a.act);
    r.byMe = true;
    requests.push(r);
    convo.reqId = r.id;
    notify("manager", "New approval request", `${r.type} (${r.id}) from ${a.name}.`, `#/approvals/${r.id}`);
    toast(`${r.id} added to the approval queue`);
    return { from: "bot", text: `I've prepared this request. It needs manager approval, so I've placed it in the queue as ${r.id}. The workflow is paused until a decision is made.`, link: r.id };
  }
  const w = words(t);
  const best = a.q.map((q) => ({ q, n: words(q[0]).filter((x) => w.includes(x)).length })).sort((x, y) => y.n - x.n)[0];
  if (best.n >= 2) return { from: "bot", text: best.q[1] };
  const other = AGENTS.find((x) => x.id !== a.id && x.keys.split(" ").some((k) => w.includes(k)) && !a.keys.split(" ").some((k) => w.includes(k)));
  if (other) return { from: "bot", text: `That sounds like a question for the ${other.name}. You can open it from HR Agents.` };
  return { from: "bot", text: `Thanks. As the ${a.name}, I've noted: "${text}". This demo has sample answers only, so try one of the suggested questions below.` };
}

/* ---------- DECISIONS ---------- */
function decide(status) {
  const r = requests.find((x) => x.id === state.selected);
  if (!r || r.status !== "Pending") return;
  const note = $("#note").value.trim();
  if (status === "Changes Requested" && !note) { toast("Add a comment to say what needs to change"); $("#note").focus(); return; }
  r.status = status;
  r.note = note;
  r.history.push({ t: "30 Dec", e: `${status} by ${MANAGER.name}` });
  const outcome = { Approved: "The workflow has resumed and completed.", Rejected: "The workflow has stopped.", "Changes Requested": "The workflow is waiting for your update." }[status];
  if (status !== "Changes Requested") r.history.push({ t: "30 Dec", e: status === "Approved" ? "Agent workflow resumed" : "Agent workflow stopped" });
  agentMessage(r, `${r.id} (${r.type}): ${status}. ${outcome}${note ? "\nManager comment: " + note : ""}`);
  notify("employee", `${r.type}: ${status}`, `${r.id}. ${outcome}`, `#/requests/${r.id}`);
  toast(`${r.id} ${status.toLowerCase()}`);
  render();
}

function agentMessage(r, text) {
  const c = convos[r.agentId];
  const target = c.list.find((x) => x.reqId === r.id) || c.list[c.active];
  target.reqId = r.id;
  target.msgs.push({ from: "bot", text, link: r.id });
}

function resubmit() {
  const r = requests.find((x) => x.id === state.selected);
  const note = $("#note").value.trim();
  r.status = "Pending";
  r.note = note;
  r.history.push({ t: "30 Dec", e: "Updated and resubmitted to the queue" });
  notify("manager", "Request resubmitted", `${r.type} (${r.id}) is ready for review again.`, `#/approvals/${r.id}`);
  toast(`${r.id} resubmitted`);
  render();
}

function download(name, content, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- EVENTS ---------- */
const closeMenu = () => document.body.classList.remove("menu-open");

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrap")) $("#searchResults").hidden = true;
  const t = e.target.closest("button, tr[data-href], #scrim, #nav a");
  if (!t) return;
  const d = t.dataset;
  if (t.id === "menuBtn") return document.body.classList.toggle("menu-open");
  if (t.id === "scrim" || t.closest("#nav")) return closeMenu();
  if (t.id === "bellBtn") return go(state.role === "manager" ? "#/m-notifications" : "#/notifications");
  if (d.role) { closeMenu(); return go(HOME[d.role]); }
  if (d.href) return go(d.href);
  if (d.ask) return send($("#chatForm").dataset.agent, d.ask);
  if (d.convo !== undefined) { convos[d.agent].active = +d.convo; return go(`#/chat/${d.agent}`); }
  if (d.newchat) {
    const c = convos[d.newchat];
    if (c.list[0].title !== "New conversation") c.list.unshift({ title: "New conversation", date: "Today", msgs: [{ from: "bot", text: "Hi! How can I help you?" }] });
    c.active = 0;
    return render();
  }
  if (d.decide) return decide(d.decide);
  if (d.resubmit !== undefined) return resubmit();
  if (d.notif !== undefined) { const n = notifications[+d.notif]; n.read = true; return go(n.link); }
  if (d.readall !== undefined) { notifications.filter((n) => n.role === state.role).forEach((n) => (n.read = true)); return render(); }
  if (d.doccat) { state.docFilter = d.doccat; state.openDoc = null; return render(); }
  if (d.doc !== undefined) { state.openDoc = d.doc === "" ? null : +d.doc; return render(); }
  if (d.download !== undefined) { const doc = DOCS[+d.download]; return download(doc[0].replace(/[^\w]+/g, "_") + ".txt", `${doc[0]}\n\n${doc[3]}\n`, "text/plain"); }
  if (d.export !== undefined) {
    const rows = [["ID", "Type", "Person", "Agent", "Status"], ...requests.map((r) => [r.id, r.type, r.person, agentById(r.agentId).name, r.status])];
    return download("requests.csv", rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n"), "text/csv");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.dataset.href) go(e.target.dataset.href);
  if (e.key === "Escape") { closeMenu(); $("#searchResults").hidden = true; }
});

document.addEventListener("submit", (e) => {
  if (e.target.id !== "chatForm") return;
  e.preventDefault();
  send(e.target.dataset.agent, $("#chatText").value);
});

document.addEventListener("change", (e) => {
  const d = e.target.dataset;
  if (e.target.id === "agentSwitch") return go(`#/chat/${e.target.value}`);
  if (d.filter) { state[d.filter] = e.target.value; state.selected = null; const p = route().page; if (route().param) return go(`#/${p}`); render(); }
  if (d.setting) { state.settings[d.setting] = e.target.checked; toast("Preference saved"); }
});

// Pages with their own list filter as you type; other pages show a quick agent finder.
$("#search").addEventListener("input", (e) => {
  const q = e.target.value;
  const pages = ["agents", "history", "requests", "documents", "approvals", "approved", "rejected", "log", "team"];
  const box = $("#searchResults");
  if (pages.includes(route().page)) { state.query = q; box.hidden = true; return render(); }
  const hits = q.trim() ? AGENTS.filter((a) => (a.name + a.desc).toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6) : [];
  box.hidden = !q.trim();
  box.innerHTML = hits.map((a) => `<a href="#/chat/${a.id}">${icon(a.icon)} ${a.name}</a>`).join("") || "<p>No matching agent</p>";
});

window.addEventListener("hashchange", () => {
  state.query = "";
  $("#search").value = "";
  $("#searchResults").hidden = true;
  closeMenu();
  render();
});

$("#menuBtn").innerHTML = icon("menu");
render();
