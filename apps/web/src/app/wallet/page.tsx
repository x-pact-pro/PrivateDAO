import type { Metadata } from "next";

const WALLET_URL = "https://pdaowallet.com/";

export const metadata: Metadata = {
  title: "PDAO Wallet has moved",
  description: "Continue to the standalone PDAO Wallet website.",
  alternates: { canonical: WALLET_URL },
  robots: { index: false, follow: true },
};

export default function WalletRedirectPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16 text-center">
      <meta httpEquiv="refresh" content="0;url=https://pdaowallet.com/" />
      <h1 className="text-3xl font-semibold">PDAO Wallet has moved</h1>
      <p className="mt-4 text-base text-slate-600">The wallet is now available on its own website.</p>
      <a className="mt-6 font-semibold text-blue-700 underline" href={WALLET_URL}>Open PDAO Wallet</a>
    </main>
  );
}
