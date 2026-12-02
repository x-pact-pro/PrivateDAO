import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

import { OperationsShell } from "@/components/operations-shell";
import { buildRouteMetadata } from "@/lib/route-metadata";

export const metadata: Metadata = buildRouteMetadata({
  title: "PrivateDAO Investors",
  description: "PrivateDAO is enterprise privacy and coordination infrastructure for traditional and blockchain-native organizations across markets.",
  path: "/investors",
  keywords: ["PrivateDAO investors", "enterprise privacy", "confidential workflows", "verifiable outcomes"],
});

const market = [
  ["The customer", "Traditional businesses, blockchain-native organizations, public institutions and financial teams with sensitive workflows and external partners."],
  ["The problem", "Sensitive workflows are fragmented across incompatible systems, jurisdictions and operating models. Sharing trust often means exposing too much data."],
  ["The opportunity", "Sell one privacy and verification layer to both sides of the institutional relationship. Enable cooperation even where cryptocurrency use is restricted, through validated non-crypto deployment paths."],
] as const;

const portfolio = [
  ["Confidential Payroll", "Private payroll preparation, policy approval, settlement, and a shareable verified outcome."],
  ["Treasury and Governance", "Controlled spending and organizational decisions with clear authority and evidence."],
  ["Auctions and Verification", "Private bids, blind checks, and record receipts for commercial and operational workflows."],
  ["Enterprise expansion roadmap", "Dedicated deployments, private identity checks, contracts, hiring and policy-controlled AI automation expand the addressable enterprise workflow portfolio as capabilities are validated."],
] as const;

export default function InvestorsPage() {
  return (
    <OperationsShell eyebrow="Investors" title="The infrastructure for a more trusted, connected enterprise world." description="PrivateDAO addresses a universal business need: protect sensitive work while enabling trusted cooperation across organizations, technologies and regulatory environments." navigationMode="focused" badges={[{ label: "Enterprise-first", variant: "cyan" }, { label: "Product ecosystem", variant: "success" }, { label: "Evidence-led", variant: "violet" }]}>
      <section className="enterprise-dark-panel rounded-[24px] bg-[#10233f] p-6 text-white sm:p-9"><div className="max-w-4xl"><h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">One technology platform. A global enterprise opportunity.</h2><p className="mt-5 max-w-3xl text-base leading-8 text-[#d5e2f3]">A founder-led technology platform built around a shared coordination kernel. The next stage is to turn that engineering foundation into repeatable enterprise deployments, commercial distribution and international growth.</p><a href="mailto:business@privatedao.org?subject=PrivateDAO%20Investor%20Conversation" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#10233f]">Request an investor conversation <Mail className="h-4 w-4" /></a></div></section>
      <section className="grid gap-4 lg:grid-cols-3">{market.map(([title, body]) => <article key={title} className="enterprise-card rounded-[18px] p-5 sm:p-6"><div className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#175cd3]">{title}</div><p className="mt-4 text-sm leading-7 text-[#5d6d82]">{body}</p></article>)}</section>
      <section className="space-y-6"><div><div className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#175cd3]">Product portfolio</div><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#10233f]">One kernel. Multiple enterprise revenue opportunities.</h2></div><div className="grid gap-3 sm:grid-cols-2">{portfolio.map(([title, body]) => <article key={title} className="enterprise-card rounded-[18px] p-5"><div className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#175cd3]" /><div><h3 className="text-lg font-semibold text-[#10233f]">{title}</h3><p className="mt-2 text-sm leading-7 text-[#5d6d82]">{body}</p></div></div></article>)}</div></section>
      <section className="grid gap-8 border-y border-[#dce5f0] py-10 lg:grid-cols-[0.8fr_1.2fr]"><div><div className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#175cd3]">Why this compounds</div><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#10233f]">Recurring revenue and institutional network effects.</h2></div><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-[16px] bg-[#f7f9fc] p-5"><h3 className="font-semibold text-[#10233f]">Land and expand</h3><p className="mt-2 text-sm leading-7 text-[#5d6d82]">Start with a high-value workflow, then expand through subscriptions, annual enterprise licenses, integration and deployment services. Customers can introduce suppliers and other counterparties.</p></div><div className="rounded-[16px] bg-[#f7f9fc] p-5"><h3 className="font-semibold text-[#10233f]">Strategic growth</h3><p className="mt-2 text-sm leading-7 text-[#5d6d82]">A shared kernel reduces duplicated engineering across products. Strategic investors can accelerate enterprise sales, engineering, security, compliance, distribution and international expansion.</p></div></div></section>
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[#b9d8f2] bg-[#f1f8ff] p-6"><div><h2 className="text-xl font-semibold text-[#10233f]">Build the next stage with PrivateDAO.</h2><p className="mt-2 text-sm text-[#5d6d82]">Contact the founder for product evidence, commercial plans and a strategic equity investment discussion. Financial assumptions and current traction are available through due diligence.</p></div><Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#175cd3] px-5 py-3 text-sm font-semibold text-white">Contact PrivateDAO <ArrowRight className="h-4 w-4" /></Link></section>
    </OperationsShell>
  );
}
