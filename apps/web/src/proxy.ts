import { NextResponse, type NextRequest } from "next/server";

import { updateSupabaseSession } from "@/lib/supabase/middleware";

const legacyRedirects: Record<string, string> = {
  "/judge": "/whitepaper",
  "/judges": "/whitepaper",
  "/judge-ai": "/whitepaper",
  "/review": "/whitepaper",
  "/reviewer": "/whitepaper",
  "/awards": "/thesis",
  "/colosseum": "/thesis",
  "/frontier": "/products",
  "/submission": "/products",
  "/tracks": "/products",
  "/demo": "/payroll",
  "/dao-ui-template": "/govern",
  "/governance-template": "/govern",
  "/payment-template": "/treasury",
  "/runtime-template": "/whitepaper",
  "/wallet-template": "/developers",
  "/whiteprint": "/whitepaper",
  "/rpc-services": "/whitepaper",
  "/api-status": "/whitepaper",
  "/diagnostics": "/whitepaper",
  "/command-center": "/treasury",
  "/network": "/whitepaper",
  "/android": "/products",
  "/benefit": "/products",
  "/versus": "/products",
  "/revenue": "/thesis",
  "/services": "/products",
  "/engage": "/contact",
  "/analytics": "/govern",
  "/custody": "/treasury",
  "/live": "/govern",
  "/execute": "/treasury",
  "/txline-settlement": "/treasury",
  "/services/umbra-private-payments": "/treasury",
  "/services/devnet-billing-rehearsal": "/contact",
  "/business-model": "/thesis",
  "/community": "/contact",
  "/compliance": "/whitepaper",
  "/enterprise": "/contact",
  "/futardio": "/products",
  "/inteligence": "/govern",
  "/intelignce": "/govern",
  "/intelligence": "/govern",
  "/inttelignce": "/govern",
  "/matrix": "/products",
  "/onboard": "/contact",
  "/payment-gate": "/contact",
  "/pilots": "/contact",
  "/pricing": "/contact",
  "/start": "/products",
  "/story": "/thesis",
  "/trust": "/whitepaper",
  "/try": "/payroll",
  "/value": "/thesis",
};

const retiredPdaoTokenViewerSlugs = new Set([
  "arena-frontier-submission-2026-05-23",
  "audit-packet.generated",
  "canonical-custody-proof.generated",
  "colosseum-submission-answers",
  "consumer-readiness",
  "cryptographic-onchain-matrix-2026-05-25",
  "cryptographic-posture",
  "current-network-state-2026-05-24",
  "custody-ceremony-operator-checklist-2026-04-29",
  "devnet-canary.generated",
  "devnet-rehearsal-multisig",
  "devnet-release-manifest",
  "engineering-proof-ledger-2026-06-11",
  "final-closure-workplan-2026-04-19",
  "frontier-track-closure-matrix-2026-05-25",
  "futardio-launch-ip-details-2026-05-28",
  "integration-reports-index-2026-06-11",
  "investor-pitch-deck",
  "launch-trust-packet.generated",
  "mainnet-acceptance-matrix.generated",
  "mainnet-external-closure-packet",
  "mainnet-readiness.generated",
  "multisig-setup-intake",
  "operation-ledger.generated",
  "pdao-token",
  "reform-backlog-protocol-2026",
  "security-audit-remediation-2026-04-08",
  "security-review",
  "site-execution-route-inventory-2026-05-27",
  "squads-devnet-multisig-ceremony",
  "token",
  "treasury-asset-oracle-engineering-report-2026-06-11",
  "verification-gates",
]);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  if (pathname === "/wallet" || pathname.startsWith("/wallet/")) return NextResponse.redirect("https://pdaowallet.com/", 308);
  if (pathname === "/documents/browser-wallet-runtime" || pathname.startsWith("/documents/browser-wallet-runtime/")) return NextResponse.redirect("https://pdaowallet.com/", 308);
  if (pathname === "/viewer" || pathname.startsWith("/viewer/")) return new NextResponse(null, { status: 410 });
  if (pathname.startsWith("/judge/") || pathname.startsWith("/judges/")) return new NextResponse(null, { status: 410 });
  const historicalDocumentSlug = pathname.match(/^\/documents\/([^/]+)/)?.[1];
  if (historicalDocumentSlug && retiredPdaoTokenViewerSlugs.has(historicalDocumentSlug)) return new NextResponse(null, { status: 410 });
  if (pathname === "/token" || pathname.startsWith("/token/") || pathname === "/token.json" || pathname === "/assets/pdao-token.json" || pathname === "/documents/token-architecture" || pathname.startsWith("/documents/token-architecture/") || pathname === "/documents/pdao-token-surface" || pathname.startsWith("/documents/pdao-token-surface/")) return new NextResponse(null, { status: 410 });
  const destination = legacyRedirects[pathname];
  if (destination) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = destination;
    return NextResponse.redirect(redirectUrl, 308);
  }

  return updateSupabaseSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map)$).*)",
  ],
};
