import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

import { OperationsShell } from "@/components/operations-shell";
import { buildRouteMetadata } from "@/lib/route-metadata";

export const metadata: Metadata = buildRouteMetadata({
  title: "PrivateDAO Roadmap",
  description: "The PrivateDAO enterprise roadmap: core solutions, private deployment, cross-system coordination and international expansion.",
  path: "/roadmap",
  keywords: ["PrivateDAO roadmap", "Enterprise interoperability", "commercial privacy products"],
});

const phases = [
  ["Phase 1 — Strengthen the core", "Strengthen payroll, treasury, governance, sealed procurement, settlement and verification. Prioritize security, usability, integration readiness and production evidence."],
  ["Phase 2 — Enterprise adoption", "Develop dedicated private deployments, non-crypto execution and enterprise integrations. Validate identity, data residency, audit and approved payment boundaries through real pilots."],
  ["Phase 3 — Connect organizations", "Validate cross-system proof and receipt exchange between traditional and blockchain-native organizations. Keep sensitive data and restricted assets within approved environments."],
  ["Phase 4 — International scale", "Expand confidential contracts, hiring and policy-controlled AI workflows. Grow through enterprise licensing, integrations, strategic distribution and regional deployment."],
] as const;

export default function RoadmapPage() {
  return (
    <OperationsShell eyebrow="Roadmap" title="From private workflows to connected institutions." description="Our roadmap is driven by customer outcomes: strengthen the existing product core, validate new execution environments and connect organizations across systems and markets." navigationMode="focused" badges={[{ label: "Product-led", variant: "cyan" }, { label: "Evidence-first", variant: "success" }, { label: "Expandable", variant: "violet" }] }>
      <section className="grid gap-4 lg:grid-cols-4">{phases.map(([title, body], index) => <article key={title} className="enterprise-card rounded-[18px] p-5 sm:p-6"><div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#edf4ff] text-sm font-bold text-[#175cd3]">0{index + 1}</span><h2 className="text-xl font-semibold text-[#10233f]">{title}</h2></div><p className="mt-5 text-sm leading-7 text-[#5d6d82]">{body}</p></article>)}</section>
      <section className="grid gap-4 sm:grid-cols-2"><Link href="/enterprise" className="enterprise-card group rounded-[20px] p-6 transition hover:-translate-y-0.5 hover:border-[#175cd3]"><ShieldCheck className="h-6 w-6 text-[#175cd3]" /><h2 className="mt-4 text-2xl font-semibold text-[#10233f]">Enterprise interoperability</h2><p className="mt-3 text-sm leading-7 text-[#5d6d82]">Explore deployment options for different systems and jurisdictions. New capabilities are released only after their production requirements are satisfied.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#175cd3]">Explore enterprise deployment <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></Link><Link href="/developers" className="enterprise-card group rounded-[20px] p-6 transition hover:-translate-y-0.5 hover:border-[#175cd3]"><CheckCircle2 className="h-6 w-6 text-[#175cd3]" /><h2 className="mt-4 text-2xl font-semibold text-[#10233f]">Build with evidence</h2><p className="mt-3 text-sm leading-7 text-[#5d6d82]">Connect verified integration surfaces and build workflows that preserve privacy and proof.</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#175cd3]">Open developer resources <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></Link></section>
      <section className="rounded-[20px] border border-[#dce5f0] bg-[#f7f9fc] p-6"><div className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#175cd3]" /><div><h2 className="text-xl font-semibold text-[#10233f]">The rule for every phase</h2><p className="mt-2 text-sm leading-7 text-[#5d6d82]">Each phase is gated by security, regulatory assessment, real end-to-end execution evidence and customer validation. Roadmap milestones are targets, not claims of completed delivery.</p></div></div></section>
    </OperationsShell>
  );
}
