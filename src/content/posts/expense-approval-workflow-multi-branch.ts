import type { BlogPost } from "../blog-types";
import { AUTHOR } from "../blog-types";

export const expenseApprovalWorkflow: BlogPost = {
  slug: "expense-approval-workflow-multi-branch",
  title: "How to Design an Expense Approval Workflow for Multiple Branches",
  description:
    "A step-by-step method for designing expense approvals across branches: roles, limits, evidence, exceptions and the records an auditor will ask for.",
  date: "2027-01-02",
  author: AUTHOR,
  readingTime: 6,
  tags: ["Expense Management", "Finance Operations", "Multi-Branch"],
  links: [
    { href: "/products/paymint", label: "PayMint: expense requests, approvals and payment records" },
    { href: "/solutions/expense-approval-workflow-software", label: "Expense approval workflow software" },
    { href: "/solutions/multi-branch-petty-cash-management", label: "Petty cash across branches" },
    { href: "/case-studies/nibir-motors", label: "Project summary: Nibir Motors" },
  ],
  faqs: [
    {
      q: "How many approval levels should an expense workflow have?",
      a: "As few as the risk allows. Two levels, a branch approver and a finance or head-office approver above a set amount, cover most multi-branch businesses. Every extra level adds delay, so add a third only for amounts or categories where an error would be costly.",
    },
    {
      q: "What is separation of duties in expense approval?",
      a: "It means the person who requests a payment, the person who approves it and the person who releases the money are not the same person. It is the single most effective control against both mistakes and misuse, and a workflow should make it impossible to approve your own request.",
    },
    {
      q: "How should approval limits be set?",
      a: "Start from your own history. List the last three months of expenses by amount, and set the branch limit so that routine, low-value spending is approved locally while the smaller number of large payments goes to a second approver. Review the limits after the first quarter of use.",
    },
    {
      q: "What records should be kept for each expense?",
      a: "Who requested it, when, for which branch and category, the amount, the supporting bill or photo, who approved or rejected it and when, any comment, and the payment reference. Records should not be editable after approval; a correction should be a new entry that refers to the original.",
    },
    {
      q: "Can a spreadsheet handle multi-branch expense approvals?",
      a: "For one location and a handful of people, yes. Across branches it usually breaks down, because a spreadsheet cannot enforce who may approve, does not record who changed a figure, and leaves approvals scattered across messages. Those gaps are the reason to move to a system built for the workflow.",
    },
  ],
  body: [
    { type: "p", content: "An expense process that works in one office often fails quietly when the business opens a second or third branch. Requests arrive by message, bills are photographed and lost, the owner approves from memory, and at month end nobody can say with confidence what each branch spent or why. The fix is not more checking. It is a workflow that is designed once, written down, and then enforced by the tool you use." },
    { type: "p", content: "This guide walks through that design. It applies whether you end up using a ready-made product, a custom system or, for a very small team, a disciplined spreadsheet." },
    { type: "h2", content: "Step 1: Map what happens today" },
    { type: "p", content: "Take ten recent expenses from different branches and trace each one from the moment someone needed to spend money to the moment it appeared in the accounts. Write down who was involved, how long each step took, and where information was retyped. Do this with real cases, not with the process as it is supposed to work. The gaps you find here define the design." },
    { type: "h2", content: "Step 2: Define the roles" },
    { type: "p", content: "Most multi-branch workflows need four roles. One person can hold different roles for different branches, but nobody should hold two roles on the same expense." },
    { type: "ul", content: [
      "Requester: raises the expense with amount, category, branch and evidence.",
      "Approver: checks that the expense is justified and within policy, then approves or rejects with a reason.",
      "Payer: releases the money and records the payment reference.",
      "Reviewer: finance or the owner, who can see everything and reconcile it, without needing to approve each item.",
    ] },
    { type: "p", content: "This is separation of duties. If the workflow allows someone to approve their own request, it has no control at all, however many steps it has." },
    { type: "h2", content: "Step 3: Set limits from your own data" },
    { type: "p", content: "Approval limits should come from how your business actually spends. List three months of expenses by amount and look at the shape. There is usually a large number of small routine items and a small number of large ones. Set the branch approver's limit so the routine items are decided locally on the same day, and the large ones go to a second approver." },
    { type: "ul", content: [
      "Set limits by category as well as by amount where it helps, for example fuel, repairs and vendor advances.",
      "Decide what happens when one purchase is split into several smaller requests. The system should make that pattern visible.",
      "Write the limits down and review them after a quarter. The first version is an estimate.",
    ] },
    { type: "h2", content: "Step 4: Decide what counts as evidence" },
    { type: "p", content: "An approver can only judge what they can see. State, per category, what must be attached before a request can be submitted: a bill, a photo, a quotation, a vehicle or job number. Make the attachment mandatory at the point of request. Chasing evidence afterwards is where most month-end time is lost." },
    { type: "h2", content: "Step 5: Design the exceptions, not only the routine" },
    { type: "p", content: "The routine request is easy. The workflow is tested by the cases below, and each one needs a written answer before you choose a tool." },
    { type: "ul", content: [
      "The approver is on leave or unreachable. Who can approve instead, and is that recorded?",
      "The expense is urgent and already paid in cash. How is it recorded after the fact, and who sees that it skipped prior approval?",
      "A request is rejected. Can it be corrected and resubmitted, and does the history stay visible?",
      "The amount changes after approval. Does it need approval again?",
      "An advance is given. How is the unspent balance returned and matched?",
    ] },
    { type: "h2", content: "Step 6: Specify the record" },
    { type: "p", content: "Every expense should leave a record that answers an auditor's questions without anyone having to remember. At minimum: who requested it and when, branch, category, amount, attached evidence, who approved or rejected it and when, comments, and the payment reference. After approval the record should not be editable. A correction should be a new entry linked to the original, so the history is complete." },
    { type: "h2", content: "Step 7: Decide what you will measure" },
    { type: "p", content: "A workflow you cannot measure will drift. Four figures are enough to manage it." },
    { type: "ul", content: [
      "Time from request to decision, by branch and approver.",
      "Share of requests rejected or sent back, and the common reasons.",
      "Spend by branch and category against the previous month.",
      "Number of after-the-fact entries that skipped prior approval.",
    ] },
    { type: "h2", content: "Step 8: Roll out one branch first" },
    { type: "p", content: "Start with one branch and one or two categories for a few weeks. Collect the questions people ask and the cases the design did not foresee, adjust the limits and evidence rules, and then extend to the other branches. A rollout to every branch on the same day turns every small design gap into a company-wide argument." },
    { type: "h2", content: "When a spreadsheet stops being enough" },
    { type: "p", content: "A shared spreadsheet can hold the list of expenses. It cannot enforce who is allowed to approve, it does not reliably record who changed a figure, and it leaves the approvals themselves in messages and phone calls. Once you have more than one branch, or more than one approver, those gaps become the main source of disputes." },
    { type: "p", content: "AEGIBIT builds PayMint for this workflow: expense requests, approvals and payment records across branches, with separate roles for the person raising a request and the person approving it. The Nibir Motors project summary on this site describes how it is used for a dealership business in West Bengal. Whether you use PayMint, another product or a custom system, take the eight steps above into the evaluation and test each tool against your own exceptions from Step 5." },
    { type: "h2", content: "A one-page policy to finish with" },
    { type: "p", content: "Before configuring any tool, write one page: the four roles and who holds them at each branch, the limits, the evidence required per category, the answers to the five exceptions, and the four figures you will review each month. If the page is clear, the tool setup is straightforward. If the page cannot be agreed, no software will settle it." },
  ],
};
