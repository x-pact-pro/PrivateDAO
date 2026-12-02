import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowRight, CheckCircle2 } from "lucide-react";

import { OperationsShell } from "@/components/operations-shell";
import { buildRouteMetadata } from "@/lib/route-metadata";

export const metadata: Metadata = buildRouteMetadata({
  title: "PrivateDAO Whitepaper",
  description: "The PrivateDAO coordination kernel, enterprise privacy architecture and cross-system verification model.",
  path: "/whitepaper",
  keywords: ["PrivateDAO whitepaper", "confidential workflows", "verifiable outcomes", "privacy infrastructure"],
});

const principles = [
  ["Privacy first", "Sensitive operational details stay with the organization that owns them."],
  ["Clear responsibility", "Policies define who can prepare, review, approve, and execute each workflow."],
  ["Trusted outcomes", "Organizations can share the evidence needed to confirm a result without publishing the source."],
  ["Infrastructure independence", "The kernel separates policy and authorization from execution providers. Each deployment must respect local rules and supported capabilities."],
] as const;

const products = [
  ["Private operations", "Confidential payroll, treasury coordination and private governance keep sensitive financial and organizational decisions under defined policies."],
  ["Private transactions", "Confidential auctions, sealed procurement and private settlement workflows protect commercial intent and control execution."],
  ["Verification", "Blind verification, record verification and private identity verification support narrowly scoped claims without disclosing unnecessary data."],
  ["Enterprise AI and automation", "Roadmap: confidential contracts, hiring and policy-controlled AI workflows, with human approval for sensitive actions and reviewable records."],
] as const;

const workflow = ["Choose a solution", "Set policies and access", "Run the workflow", "Approve when ready", "Share the outcome"] as const;

const adoption = [
  ["Web2 organizations", "Keep familiar systems, approved local payment rails and private records. Introduce verification where it adds business value."],
  ["Web3 organizations", "Use supported blockchain workflows with private inputs, explicit authorization and evidence appropriate to the network."],
  ["Cross-system coordination", "Exchange authorized proofs, receipts and approvals across organizations without requiring them to use the same infrastructure or payment asset. Data transfers must follow applicable rules."],
] as const;

export default function WhitepaperPage() {
  return (
    <OperationsShell eyebrow="Whitepaper" title="One kernel. Different markets. Verifiable outcomes." description="PrivateDAO is enterprise privacy and coordination infrastructure for organizations across Web2, Web3 and different regulatory environments." navigationMode="focused" badges={[{ label: "Commercial thesis", variant: "cyan" }, { label: "Product-led", variant: "success" }, { label: "Evidence-oriented", variant: "violet" }]}>
      <section className="enterprise-card rounded-[24px] p-6 sm:p-8"><div className="flex flex-wrap gap-3"><a href="/assets/private-dao-founder-whiteprint.md" download className="inline-flex items-center gap-2 rounded-full bg-[#175cd3] px-5 py-3 text-sm font-semibold text-white"><ArrowDownToLine className="h-4 w-4" /> Download whitepaper</a><Link href="/products" className="inline-flex items-center gap-2 rounded-full border border-[#dce5f0] px-5 py-3 text-sm font-semibold text-[#10233f]">Explore solutions <ArrowRight className="h-4 w-4 text-[#175cd3]" /></Link></div><p className="mt-7 max-w-4xl text-lg leading-8 text-[#5d6d82]">Organizations should be able to work together without exposing their confidential information or replacing their existing systems. PrivateDAO separates business workflows from execution environments so privacy and verification can follow the work.</p></section>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{principles.map(([title, body]) => <article key={title} className="enterprise-card rounded-[18px] p-5"><CheckCircle2 className="h-5 w-5 text-[#175cd3]" /><h2 className="mt-4 text-lg font-semibold text-[#10233f]">{title}</h2><p className="mt-2 text-sm leading-7 text-[#5d6d82]">{body}</p></article>)}</section>
      <section className="grid gap-8 border-y border-[#dce5f0] py-10 lg:grid-cols-[0.75fr_1.25fr]"><div><div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#175cd3]">The product model</div><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#10233f]">One operating model for sensitive work.</h2></div><div className="grid gap-3 sm:grid-cols-2">{products.map(([title, body]) => <article key={title} className="rounded-[16px] border border-[#dce5f0] bg-[#f7f9fc] p-5"><h3 className="font-semibold text-[#10233f]">{title}</h3><p className="mt-2 text-sm leading-7 text-[#5d6d82]">{body}</p></article>)}</div></section>
      <section className="grid gap-8 lg:grid-cols-2"><div><div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#175cd3]">One operating flow</div><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#10233f]">From private input to a result others can rely on.</h2><p className="mt-4 text-base leading-8 text-[#5d6d82]">The customer chooses the work. The kernel coordinates organization identity, policies, approvals, execution, receipts and reconciliation. Providers are selected by capability and deployment rules, not by forcing every user onto a single network.</p></div><div className="grid gap-3 sm:grid-cols-2">{workflow.map((item, index) => <div key={item} className="flex gap-3 rounded-[16px] border border-[#dce5f0] bg-[#f7f9fc] p-4"><span className="text-sm font-bold text-[#175cd3]">0{index + 1}</span><span className="text-sm font-semibold text-[#10233f]">{item}</span></div>)}</div></section>
      <section className="enterprise-card rounded-[24px] p-6 sm:p-8"><div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#175cd3]">Adoption and market</div><h2 className="mt-3 max-w-4xl text-2xl font-semibold tracking-[-0.03em] text-[#10233f] sm:text-4xl">Connect different systems without moving restricted assets.</h2><p className="mt-4 max-w-4xl text-base leading-8 text-[#5d6d82]">The target architecture supports existing enterprise systems, dedicated private infrastructure and supported public networks where lawful. Non-crypto execution and cross-system interoperability are expansion priorities, not blanket claims of current availability.</p><div className="mt-7 grid gap-3 md:grid-cols-3">{adoption.map(([title, body]) => <article key={title} className="rounded-[16px] border border-[#dce5f0] bg-[#f7f9fc] p-5"><h3 className="font-semibold text-[#10233f]">{title}</h3><p className="mt-2 text-sm leading-7 text-[#5d6d82]">{body}</p></article>)}</div></section>
      <details className="enterprise-advanced-details rounded-[18px] border border-[#dce5f0] bg-[#f7f9fc] p-5"><summary className="cursor-pointer text-sm font-semibold text-[#10233f]">Architecture and delivery principles</summary><div className="mt-5 grid gap-3 text-sm leading-7 text-[#5d6d82] sm:grid-cols-2"><p>The coordination kernel defines identity, policy, authorization, replay protection, execution, receipts, reconciliation and verification boundaries.</p><p>Private data remains in approved storage; disclose only necessary evidence. Proofs attest to defined claims, not the truth of unverified inputs.</p><p>Execution adapters must enforce local restrictions; public anchoring is optional and must never expose protected data or enable prohibited asset transfers.</p><p>Production claims require real end-to-end evidence for each workflow and provider. Enterprise deployment, AI and cross-system features are validated separately.</p></div></details>
      <section className="enterprise-dark-panel rounded-[20px] bg-[#10233f] p-6 text-white sm:p-8"><h2 className="text-2xl font-semibold">Build trust around your organization.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-[#d5e2f3]">Start with the process that needs confidentiality and accountability most.</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#10233f]">Talk to PrivateDAO <ArrowRight className="h-4 w-4" /></Link></section>
    </OperationsShell>
  );
}
