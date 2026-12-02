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
    "One coordination layer for private work and trusted outcomes across Web2, Web3 and different regulatory environments.",
  path: "/thesis",
  keywords: ["PrivateDAO thesis", "coordination thesis", "enterprise interoperability", "confidential coordination infrastructure"],
});

const buyerGroups = [
  ["Traditional organizations", "Keep familiar business systems and protect payroll, procurement, approvals and records. Adopt verification without having to adopt cryptocurrency."],
  ["Blockchain-native organizations", "Add private coordination and clear policies to supported onchain workflows. Share evidence without exposing sensitive intent."],
  ["Connected organizations", "Enable cooperation between companies, public institutions, suppliers and auditors that operate under different systems and rules."],
] as const;

const outcomes = [
  ["Private by default", "Sensitive inputs stay with the people and policies that need them."],
  ["Clear responsibility", "Approvals and decisions follow an understandable operating path."],
  ["Trusted outcomes", "The organization can share the result without handing over every private detail."],
] as const;

const adoptionPaths = [
  ["Keep your systems", "Start with payroll, procurement, governance or verification. Keep local data and execution within approved systems."],
  ["Choose the right execution", "The kernel separates business rules from the execution provider. Use supported blockchain capabilities where permitted and private infrastructure where available."],
  ["Share trust across boundaries", "Imagine a buyer and a supplier using different systems: each keeps its own confidential records and payment arrangements, while both can verify the agreed outcome."],
] as const;

export default function ThesisPage() {
  return (
    <OperationsShell
      eyebrow="The Coordination Thesis"
      title="Different worlds. One standard of trust."
      description="PrivateDAO connects traditional and blockchain-native organizations through private workflows, controlled decisions and verifiable outcomes. Work across systems and borders without exposing sensitive information."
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
            <h2 className="mt-3 max-w-4xl text-2xl font-semibold tracking-[-0.03em] text-[#10233f] sm:text-4xl">Privacy is the foundation of trusted cooperation.</h2>
            <p className="mt-4 max-w-4xl text-base leading-8 text-[#5d6d82]">Every organization deserves to protect its people, decisions and commercial information while giving authorized partners the evidence they need to trust the result.</p>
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
        <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-[-0.03em] sm:text-4xl">One workflow. Different execution environments.</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {outcomes.map(([title, body]) => <div key={title} className="rounded-[16px] border border-white/15 bg-white/10 p-4"><div className="font-semibold">{title}</div><p className="mt-2 text-sm leading-6 text-[#d5e2f3]">{body}</p></div>)}
        </div>
      </section>

      <section className="enterprise-card rounded-[24px] p-6 sm:p-8">
        <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#175cd3]">Connecting Web2 and Web3</div>
        <h2 className="mt-3 max-w-4xl text-2xl font-semibold tracking-[-0.03em] text-[#10233f] sm:text-4xl">Technology should connect organizations, not divide them.</h2>
        <p className="mt-4 max-w-4xl text-base leading-8 text-[#5d6d82]">Our vision is one kernel for traditional systems, private infrastructure and supported public networks. In markets that restrict cryptocurrency, a dedicated non-crypto execution path is a roadmap priority. Share only permitted evidence across boundaries; never use the system to bypass local rules.</p>
        <div className="mt-7 grid gap-3 md:grid-cols-3">
          {adoptionPaths.map(([title, body], index) => <article key={title} className="rounded-[16px] border border-[#dce5f0] bg-[#f7f9fc] p-5"><div className="text-sm font-bold text-[#175cd3]">0{index + 1}</div><h3 className="mt-3 font-semibold text-[#10233f]">{title}</h3><p className="mt-2 text-sm leading-7 text-[#5d6d82]">{body}</p></article>)}
        </div>
      </section>

      <section className="enterprise-card rounded-[24px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#175cd3]">Start with one workflow</div><h2 className="mt-3 text-2xl font-semibold text-[#10233f]">One kernel. Different markets. Verifiable outcomes.</h2></div>
          <Link href="/contact" className={cn(buttonVariants({ size: "sm" }))}>Talk to PrivateDAO <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </OperationsShell>
  );
}
