import type { BlogPost } from "../blog-types";
import { AUTHOR } from "../blog-types";

export const customSoftwareVsSaas: BlogPost = {
  slug: "custom-software-vs-saas-decision-framework",
  title: "Custom Software or Off-the-Shelf SaaS? A Decision Framework",
  description:
    "Seven questions that tell a growing business whether to buy a ready-made SaaS product, build custom software, or combine the two, with the costs people forget.",
  date: "2027-01-02",
  author: AUTHOR,
  readingTime: 6,
  tags: ["Business Software", "Buying Guide", "Custom Software"],
  links: [
    { href: "/services/custom-business-software", label: "How AEGIBIT scopes custom business software" },
    { href: "/pricing", label: "Published prices for AEGIBIT products" },
    { href: "/case-studies/nibir-motors", label: "Project summary: branch expense workflows at Nibir Motors" },
    { href: "/contact", label: "Describe your workflow and ask which route fits" },
  ],
  faqs: [
    {
      q: "Is custom software always more expensive than SaaS?",
      a: "Not always. SaaS usually costs less in the first year because there is no build cost. Over several years the comparison depends on the number of users, the per-user price, the cost of workarounds and how often the process changes. Compare the total cost over three to five years, not the first invoice.",
    },
    {
      q: "When is off-the-shelf SaaS clearly the right choice?",
      a: "When the process is standard across most businesses, such as email, accounting ledgers, payroll filing or video calls. A mature product already handles the rules and the updates, and building your own version gives you no advantage.",
    },
    {
      q: "When does custom software make sense for a small or mid-sized business?",
      a: "When one workflow is central to how the business runs, it differs from the way standard products assume it works, and the team is already maintaining spreadsheets or manual steps to fill the gap. Start with that single workflow, not a full replacement of every tool.",
    },
    {
      q: "Can we combine SaaS and custom software?",
      a: "Yes, and most businesses do. Standard functions stay on ready-made products, and a focused custom application handles the workflow that is specific to the business. The two are connected where the ready-made product offers an interface for it.",
    },
    {
      q: "What should we prepare before asking a vendor for a quote?",
      a: "A short description of the workflow, who does each step, the exceptions that cause trouble today, the systems already in use, the number of users by role and a target date. With personal data removed, a sample spreadsheet or form is the most useful single document.",
    },
  ],
  body: [
    { type: "p", content: "Most growing businesses reach the same decision point. A process that used to live in one person's head, or one spreadsheet, now involves several people and several locations, and it has started to produce mistakes. The options look simple: subscribe to a ready-made product, or have something built. In practice the decision is rarely all one or all the other, and the wrong choice is expensive in either direction." },
    { type: "p", content: "This guide gives you seven questions to work through. None of them needs technical knowledge. They need an honest description of how the work is done today." },
    { type: "h2", content: "First, define the two options properly" },
    { type: "p", content: "Off-the-shelf SaaS is a finished product you rent. Many customers share the same version, the vendor decides what it does, and you adapt your process to it. You pay per user or per month, and you can usually start within days." },
    { type: "p", content: "Custom software is built around your process. You decide what it does, you pay for the build and then for hosting and support, and it takes weeks or months before people use it. The terms of ownership and support are whatever your agreement says, which is why that agreement deserves careful reading." },
    { type: "h2", content: "Seven questions that decide it" },
    { type: "h3", content: "1. Is this process standard, or is it how you compete?" },
    { type: "p", content: "Accounting ledgers, payroll filing and email work the same way in almost every business. Buy those. The process worth building for is the one that is specific to you: the way you approve spending across branches, allocate stock, price a job or follow up a customer. If a competitor could run the same process on the same product with no loss, it is standard." },
    { type: "h3", content: "2. How much of the product would you actually use, and what is missing?" },
    { type: "p", content: "Take a trial and run five real cases through it, including the awkward ones. Write down every step where someone has to leave the product to finish the job. A product that covers the routine case and fails on the exceptions moves the problem without solving it, because the exceptions are where errors and delays come from." },
    { type: "h3", content: "3. What are the workarounds costing today?" },
    { type: "p", content: "Count the hours spent each week copying figures between tools, chasing approvals by message and reconciling two versions of the same record. Multiply by a realistic hourly cost. This number is the budget that any solution, bought or built, has to beat. Many teams skip this step and then cannot say whether a quote is reasonable." },
    { type: "h3", content: "4. What does each route cost over three to five years?" },
    { type: "p", content: "For SaaS, add the subscription for every user you expect to have, plus add-ons, plus the cost of the workarounds that remain. For custom software, add the build, hosting, support and the changes you will certainly ask for in the first year. Per-user pricing grows with headcount. A custom build costs more at the start and then grows slowly. The crossover point depends on your numbers, so calculate it with your own figures instead of relying on a general rule." },
    { type: "h3", content: "5. Where does the data live, and can you get it out?" },
    { type: "p", content: "Ask any SaaS vendor how you export all of your records, in what format, and what happens to them if you cancel. Ask any development company where the application is hosted, who holds the administrator access, and whether you receive the source code. Get both answers in writing before you commit. A system you cannot leave is a cost you have not priced yet." },
    { type: "h3", content: "6. How often does the process change?" },
    { type: "p", content: "If your approval limits, branch structure or pricing rules change a few times a year, check how each route handles a change. With SaaS you depend on what the settings allow. With custom software you depend on how quickly your vendor responds and what each change costs. Ask for the change process and typical turnaround before signing, not after the first request." },
    { type: "h3", content: "7. Who will own the system inside your business?" },
    { type: "p", content: "Both routes fail without a named person who decides how the process should work, answers questions during setup and trains the team. If nobody has the time for that role, fix that first. Software does not settle a disagreement about who approves what." },
    { type: "h2", content: "Reading your answers" },
    { type: "ul", content: [
      "Standard process, few exceptions, stable rules: buy a ready-made product and adapt to it.",
      "Specific process, many exceptions, workarounds already costing real hours: scope a focused custom application for that one workflow.",
      "A mix of both, which is the usual result: keep standard functions on ready-made products and build only the part that is specific to you.",
      "Unclear answers to questions 1 and 7: do not buy or build yet. Map the process on paper first.",
    ] },
    { type: "h2", content: "The middle route most businesses end up on" },
    { type: "p", content: "The practical outcome for many mid-sized businesses is a small custom application sitting beside standard tools. Accounting stays in the accounting package. The custom part covers the workflow that the package was never designed for, and passes the final figures across in a format the accounting package can import." },
    { type: "p", content: "Sometimes a specialised product already exists for the workflow, which is cheaper than building. AEGIBIT builds PayMint for branch expense requests, approvals and payment records, and Cortex for business operations. If a product like that fits the way you work, using it is usually the better decision than commissioning a build, and we will say so. Where it does not fit, the gaps you found in question 2 become the scope of a custom project." },
    { type: "h2", content: "Mistakes that cost the most" },
    { type: "ul", content: [
      "Building a full replacement for everything at once instead of one workflow with a clear owner.",
      "Choosing on the first-year price and ignoring per-user growth or change costs.",
      "Skipping the trial with real, awkward cases.",
      "Signing without written answers on data export, hosting access and source code.",
      "Treating go-live as the end. Budget time for training and for the changes the first month of use will reveal.",
    ] },
    { type: "h2", content: "A sensible next step" },
    { type: "p", content: "Write one page: the workflow, the people in it, the three exceptions that cause the most trouble, and the hours the workarounds cost each week. That page is enough to run a meaningful product trial and enough for a development company to tell you honestly whether a build is justified. A fixed price or a delivery date needs a defined scope, so be cautious of anyone who offers either before they have read it." },
  ],
};
