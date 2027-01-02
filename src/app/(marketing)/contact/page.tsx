import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MultiStepForm } from "@/components/conversion/MultiStepForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/structured-data";

const CONTACT_LD = graph(
  webPageSchema({ type: "ContactPage", name: "Contact AEGIBIT Global Consulting", description: "Share a software, website or workflow requirement with AEGIBIT Global Consulting in Kolkata, or email contact@aegibit.com.", path: "/contact" }),
  breadcrumbSchema([{ name: "Contact", path: "/contact" }]),
);

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <JsonLd data={CONTACT_LD} />
      <main id="main-content" className="pt-32 pb-16 px-6 lg:px-10">
        <div className="max-w-md mx-auto">
          <span className="mono-label text-[#F97316] block mb-4">Contact</span>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Tell us what needs to work better.</h1>
          <p className="text-[#A1A1AA] text-sm mb-10">Share the workflow, the people involved and what you want to change. We will review your enquiry to discuss product fit or a custom project.</p>
          <MultiStepForm source="contact" /><p className="text-zinc-300 text-sm mt-8">Prefer email? <a href="mailto:contact@aegibit.com" className="text-orange-400 underline underline-offset-4">contact@aegibit.com</a></p>
        </div>
        <section className="max-w-2xl mx-auto mt-16 space-y-6 text-zinc-300 leading-relaxed" aria-labelledby="enquiry-next">
          <h2 id="enquiry-next" className="text-2xl text-white">What happens after your enquiry?</h2>
          <p>AEGIBIT Global Consulting is based in Kolkata, India. We review your workflow, users, existing systems and target timeline, then discuss product fit or the scope of a custom project. International project enquiries are welcome; see <Link href="/international" className="text-orange-400 underline underline-offset-4">how we work with clients outside India</Link>.</p>
          <h2 className="text-xl text-white">What should you include?</h2>
          <p>Describe the process you want to improve, the roles and branches involved, and any integrations. Please leave out passwords, financial records and customer personal data.</p>
          <h2 className="text-xl text-white">How do we agree the work?</h2>
          <p>Scope, milestones, acceptance criteria, ownership, hosting and support are agreed before implementation. Submitting an enquiry does not commit you to a purchase.</p>
          <div className="flex flex-wrap gap-6 text-orange-400"><Link className="underline" href="/services/custom-business-software">Custom software</Link><Link className="underline" href="/services/dealership-workflow-software">Dealership workflows</Link><Link className="underline" href="/security">Trust and security</Link></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
