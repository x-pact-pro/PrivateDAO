import fs from "fs";
import path from "path";

import { loadProofRegistry } from "./lib/proof-registry.js";

type PdaoMetadata = {
  name: string;
  symbol: string;
  description: string;
  image: string;
  external_url: string;
  attributes: Array<{ trait_type: string; value: string }>;
  properties?: {
    category?: string;
    files?: Array<{ uri: string; type?: string }>;
  };
};

function main() {
  const proof = loadProofRegistry();
  if (!proof.pdaoToken) {
    throw new Error("proof registry is missing the PDAO token surface");
  }

  const metadataPath = path.resolve("docs/archive/testnet-token/metadata.json");
  if (!fs.existsSync(metadataPath)) {
    throw new Error("missing docs/archive/testnet-token/metadata.json");
  }

  const metadata = JSON.parse(fs.readFileSync(metadataPath, "utf8")) as PdaoMetadata;
  const readme = fs.readFileSync(path.resolve("README.md"), "utf8");
  const tokenDoc = fs.readFileSync(path.resolve("docs/archive/testnet-token/design.md"), "utf8");
  const pdaoDoc = fs.readFileSync(path.resolve("docs/archive/testnet-token/issuance.md"), "utf8");

  assert(metadata.name === "PrivateDAO Governance Token", "PDAO metadata name mismatch");
  assert(metadata.symbol === "PDAO", "PDAO metadata symbol mismatch");
  assert(metadata.image === "https://privatedao.org/assets/logo.png", "PDAO metadata image mismatch");
  assert(metadata.external_url === "https://privatedao.org/security/", "PDAO metadata external URL mismatch");
  const privateDaoProgramId = proof.pdaoToken.privateDaoProgramId ?? proof.programId;
  const pdaoNetwork = proof.pdaoToken.network ?? "Devnet";

  assert(
    metadata.attributes.some((entry) => entry.trait_type === "Network" && entry.value === pdaoNetwork),
    "PDAO metadata is missing the expected network",
  );
  assert(
    metadata.attributes.some((entry) => entry.trait_type === "PrivateDAO Program ID" && entry.value === privateDaoProgramId),
    "PDAO metadata is missing the canonical PrivateDAO program id",
  );
  assert(
    metadata.attributes.some((entry) => entry.trait_type === "Mint" && entry.value === proof.pdaoToken?.mint),
    "PDAO metadata is missing the live mint",
  );
  assert(metadata.properties?.category === "image", "PDAO metadata category mismatch");
  assert(
    Boolean(metadata.properties?.files?.some((entry) => entry.uri === "https://privatedao.org/assets/logo.png")),
    "PDAO metadata files are missing the canonical logo",
  );

  assert(readme.includes("https://pdaowallet.com/pdao-wallet-whitepaper.html"), "README must point to the current wallet whitepaper");
  for (const fragment of [
    "Token Name: `PrivateDAO Governance Token`",
    "Symbol: `PDAO`",
    "Launch Platform: `DeAura`",
  ]) {
    assert(tokenDoc.includes(fragment), `docs/archive/testnet-token/design.md is missing token architecture fragment: ${fragment}`);
  }

  for (const fragment of [
    proof.pdaoToken.mint,
    proof.pdaoToken.programId,
    proof.pdaoToken.tokenAccount,
    proof.pdaoToken.metadataUri,
    proof.verificationWallet,
    "Name: `PrivateDAO Governance Token`",
    `PrivateDAO governance program: \`${privateDaoProgramId}\``,
    "Token-2022 program:",
    "Program Identity Boundary",
    "docs/archive/testnet-token/metadata.json",
    "Mint authority: `disabled`",
  ]) {
    assert(pdaoDoc.includes(fragment), `docs/archive/testnet-token/issuance.md is missing token surface fragment: ${fragment}`);
  }

  if (proof.pdaoToken.canonicalGovernanceDao) {
    assert(
      pdaoDoc.includes(proof.pdaoToken.canonicalGovernanceDao),
      "docs/archive/testnet-token/issuance.md is missing canonical governance DAO reference",
    );
  }

  if (proof.pdaoToken.mintAuthorityStatus) {
    assert(
      proof.pdaoToken.mintAuthorityStatus === "disabled",
      "proof registry must report disabled PDAO mint authority",
    );
  }

  console.log("PDAO token surface verification: PASS");
}

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

main();
