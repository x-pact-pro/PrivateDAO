import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { OperationsShell } from "@/components/operations-shell";
import { buttonVariants } from "@/components/ui/button";
import { buildRouteMetadata } from "@/lib/route-metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildRouteMetadata({
  title: "The Coordination Thesis",
  description:
    "A blockchain-agnostic path from Web2 to Web3 for payroll, procurement and approvals. Keep working data private and share a verifiable outcome.",
  path: "/thesis",
  keywords: ["PrivateDAO thesis", "coordination thesis", "DAO coordination", "confidential coordination infrastructure"],
});

const buyerGroups = [
  ["Growing teams", "Keep payroll, approvals, and sensitive records controlled as the organization moves beyond a handful of operators."],
  ["Organizations and markets", "Coordinate treasury decisions, bids, and governance without exposing sensitive intent too early."],
  ["Public institutions", "Preserve private working information while making the final outcome easier to review and trust."],
] as const;

const outcomes = [
  ["Private by default", "Sensitive inputs stay with the people and policies that need them."],
  ["Clear responsibility", "Approvals and decisions follow an understandable operating path."],
  ["Trusted outcomes", "The organization can share the result without handing over every private detail."],
] as const;

const adoptionPaths = [
  ["Stay with the workflow", "A company can use PrivateDAO for payroll, approvals, records, or procurement without becoming a Web3 or crypto company."],
  ["Add Web3 capability when useful", "A data custodian, service provider, or enterprise platform can add verifiable onchain outcomes without rebuilding its customer experience."],
  ["Choose the right product", "Payroll, treasury, governance, auctions, and verification each solve a business problem first; infrastructure stays behind the workflow."],
] as const;

export default function ThesisPage() {
  return (
    <OperationsShell
      eyebrow="The Coordination Thesis"
      title="Bring your existing workflows to Web3."
      description="PrivateDAO takes a blockchain-agnostic approach. Keep the approvals your team already uses, then add a verifiable record on a supported network when a customer, auditor or partner needs proof."
      navigationMode="focused"
      badges={[
        { label: "Enterprise privacy", variant: "cyan" },
        { label: "Operational control", variant: "success" },
        { label: "Verifiable outcomes", variant: "violet" },
      ]}
    >
      <section className="enterprise-card rounded-[24px] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#175cd3]" />
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#175cd3]">Why this matters</div>
            <h2 className="mt-3 max-w-4xl text-2xl font-semibold tracking-[-0.03em] text-[#10233f] sm:text-4xl">Prove an approval while keeping the underlying records private.</h2>
            <p className="mt-4 max-w-4xl text-base leading-8 text-[#5d6d82]">For example, a payroll team can keep individual salaries private while giving a reviewer a way to verify that the authorized payroll run was approved.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {buyerGroups.map(([title, body]) => (
          <article key={title} className="enterprise-card rounded-[20px] p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-[#10233f]">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-[#5d6d82]">{body}</p>
          </article>
        ))}
      </section>

      <section className="rounded-[24px] bg-[#10233f] p-6 text-white sm:p-8">
        <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#9fc7ff]">What changes</div>
        <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-[-0.03em] sm:text-4xl">The customer sees a workflow. The complexity stays behind it.</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {outcomes.map(([title, body]) => <div key={title} className="rounded-[16px] border border-white/15 bg-white/10 p-4"><div className="font-semibold">{title}</div><p className="mt-2 text-sm leading-6 text-[#d5e2f3]">{body}</p></div>)}
        </div>
      </section>

      <section className="enterprise-card rounded-[24px] p-6 sm:p-8">
        <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#175cd3]">A practical path into Web3</div>
        <h2 className="mt-3 max-w-4xl text-2xl font-semibold tracking-[-0.03em] text-[#10233f] sm:text-4xl">You do not have to become a Web3 company to use Web3 capability.</h2>
        <p className="mt-4 max-w-4xl text-base leading-8 text-[#5d6d82]">PrivateDAO lets an organization start with a familiar business workflow, then add wallet, network, or verifiable settlement capability only where it creates value.</p>
        <div className="mt-7 grid gap-3 md:grid-cols-3">
          {adoptionPaths.map(([title, body], index) => <article key={title} className="rounded-[16px] border border-[#dce5f0] bg-[#f7f9fc] p-5"><div className="text-sm font-bold text-[#175cd3]">0{index + 1}</div><h3 className="mt-3 font-semibold text-[#10233f]">{title}</h3><p className="mt-2 text-sm leading-7 text-[#5d6d82]">{body}</p></article>)}
        </div>
      </section>

      <section className="enterprise-card rounded-[24px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#175cd3]">Start with one workflow</div><h2 className="mt-3 text-2xl font-semibold text-[#10233f]">See where privacy creates the most value for your organization.</h2></div>
          <Link href="/contact" className={cn(buttonVariants({ size: "sm" }))}>Talk to PrivateDAO <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </OperationsShell>
  );
}
