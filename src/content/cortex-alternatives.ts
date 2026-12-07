/** Buyer evaluation criteria, not an independently verified vendor feature ranking. */
export interface CortexFeature {
  feature: string;
  review: string;
}

export interface CortexAlternative {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  targetKeywords: string[];
  intro: string;
  faqs: { q: string; a: string }[];
  features: CortexFeature[];
}

const WORKFLOW_REVIEW: CortexFeature[] = [
  { feature: "Attendance and approvals", review: "Demonstrate your shifts, leave rules, approval roles and exception handling using a sample workflow." },
  { feature: "Payroll requirements", review: "Validate calculations, statutory outputs and exports against your organisation’s rules with your payroll adviser. Agree responsibility for updates and filing." },
  { feature: "Privacy and access", review: "Request deployment-specific evidence for role permissions, data separation, retention and deletion. A feature list alone does not establish legal compliance." },
  { feature: "Mobile and offline behaviour", review: "Test a lost connection, a repeated submission and recovery after reconnecting. Confirm which actions need connectivity and how failures are shown." },
  { feature: "Sales and finance workflows", review: "Identify which CRM, invoicing and payment processes are included, require integration or need custom development. Review them in the proposed deployment." },
  { feature: "AI assistance", review: "Confirm the supported tasks, human review steps, model providers and data handling before enabling AI features." },
  { feature: "Migration and handover", review: "Agree import formats, reconciliation checks, access handover, data export and support responsibilities." },
  { feature: "Price and support", review: "Obtain a written quote covering setup, users, modules, hosting, integrations, support and third-party charges. Confirm any trial terms explicitly." },
];

function hrFaqs(name: string): { q: string; a: string }[] {
  return [
    {
      q: `How should I compare Cortex with ${name}?`,
      a: `Use the same sample workflow and acceptance criteria for both providers. Check the modules included in the proposed deployment, user permissions, integrations, migration and support. This page is a buyer checklist, not an independent assessment of ${name} or a claim that either product supports every requirement.`,
    },
    {
      q: "Can this comparison confirm payroll or privacy compliance?",
      a: "No. Compliance depends on your requirements, configuration, operating practices and applicable obligations. Request current evidence and have your payroll or privacy adviser validate the proposed setup before relying on it.",
    },
    {
      q: "Will mobile attendance always work offline?",
      a: "Confirm the supported app version and offline actions during a walkthrough. Test interrupted connections, duplicate submissions and synchronisation recovery. Do not assume that every action is available offline or that data loss is impossible.",
    },
    {
      q: `Is Cortex free or cheaper than ${name}?`,
      a: `This page does not establish a free plan or a price advantage. Ask AEGIBIT and ${name} for current written proposals covering the same scope, including onboarding, hosting, integrations, support and any trial restrictions.`,
    },
  ];
}

export const cortexAlternatives: CortexAlternative[] = [
  {
    slug: "keka",
    name: "Keka",
    title: "Cortex vs Keka: Compare Business Workflows",
    metaDescription: "Compare Cortex and Keka for workforce and business workflows. Review scope, deployment and support requirements before choosing software.",
    targetKeywords: ["keka alternative", "keka vs cortex", "best hrms for indian smbs", "affordable hrms india", "keka alternative for small business"],
    intro:
      "Compare the workflows your team needs before choosing a platform. Bring your attendance, approval, reporting and integration requirements to a Cortex walkthrough, and request the same evidence from the other provider. Available modules, support and pricing should be confirmed for each proposal.",
    features: WORKFLOW_REVIEW,
    faqs: hrFaqs("Keka"),
  },
  {
    slug: "greythr",
    name: "greytHR",
    title: "Cortex vs greytHR: Compare Business Workflows",
    metaDescription: "Compare Cortex and greytHR for workforce and business workflows. Review scope, deployment and support requirements before choosing software.",
    targetKeywords: ["greythr alternative", "greythr vs cortex", "hrms with payroll and crm", "affordable attendance app india", "greythr alternative small business"],
    intro:
      "Compare the workflows your team needs before choosing a platform. Bring your attendance, approval, reporting and integration requirements to a Cortex walkthrough, and request the same evidence from the other provider. Available modules, support and pricing should be confirmed for each proposal.",
    features: WORKFLOW_REVIEW,
    faqs: hrFaqs("greytHR"),
  },
  {
    slug: "darwinbox",
    name: "Darwinbox",
    title: "Cortex vs Darwinbox: Compare Business Workflows",
    metaDescription: "Compare Cortex and Darwinbox for workforce and business workflows. Review scope, deployment and support requirements before choosing software.",
    targetKeywords: ["darwinbox alternative", "darwinbox vs cortex", "affordable hrms for sme", "business management software india", "darwinbox alternative for smb"],
    intro:
      "Compare the workflows your team needs before choosing a platform. Bring your attendance, approval, reporting and integration requirements to a Cortex walkthrough, and request the same evidence from the other provider. Available modules, support and pricing should be confirmed for each proposal.",
    features: WORKFLOW_REVIEW,
    faqs: hrFaqs("Darwinbox"),
  },
  {
    slug: "pocket-hrms",
    name: "Pocket HRMS",
    title: "Cortex vs Pocket HRMS: Compare Business Workflows",
    metaDescription: "Compare Cortex and Pocket HRMS for workforce and business workflows. Review scope, deployment and support requirements before choosing software.",
    targetKeywords: ["pocket hrms alternative", "pocket hrms vs cortex", "all in one hrms india", "hrms and accounting software", "pocket hrms alternative smb"],
    intro:
      "Compare the workflows your team needs before choosing a platform. Bring your attendance, approval, reporting and integration requirements to a Cortex walkthrough, and request the same evidence from the other provider. Available modules, support and pricing should be confirmed for each proposal.",
    features: WORKFLOW_REVIEW,
    faqs: hrFaqs("Pocket HRMS"),
  },
  {
    slug: "razorpayx-payroll",
    name: "RazorpayX Payroll",
    title: "Cortex vs RazorpayX Payroll: Workflow Comparison",
    metaDescription: "Compare Cortex and RazorpayX Payroll for workforce and business workflows. Review scope, deployment and support requirements before choosing software.",
    targetKeywords: ["razorpayx payroll alternative", "razorpayx vs cortex", "payroll and hrms software india", "best payroll software for small business india", "razorpayx payroll alternative"],
    intro:
      "Compare the workflows your team needs before choosing a platform. Bring your attendance, approval, reporting and integration requirements to a Cortex walkthrough, and request the same evidence from the other provider. Available modules, support and pricing should be confirmed for each proposal.",
    features: WORKFLOW_REVIEW,
    faqs: hrFaqs("RazorpayX Payroll"),
  },
];

export function findCortexAlternative(slug: string) {
  return cortexAlternatives.find((a) => a.slug === slug);
}
