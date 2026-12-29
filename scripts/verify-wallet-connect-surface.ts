import fs from "fs";
import path from "path";

import { chromium, type Browser } from "playwright-core";

const ROOT = process.cwd();
const WEB_OUT_DIR = path.resolve(ROOT, "apps/web/out");
const REMOTE_SURFACE_URL = process.env.PDAO_WALLET_SURFACE_URL?.trim() || "";
const SURFACE_DIR = process.env.PDAO_WALLET_SURFACE_DIR
  ? path.resolve(process.env.PDAO_WALLET_SURFACE_DIR)
  : fs.existsSync(WEB_OUT_DIR)
    ? WEB_OUT_DIR
    : path.resolve(ROOT);

const CONTENT_TYPES: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function findChrome(): string {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome-stable",
    "/usr/bin/google-chrome",
    "/usr/bin/chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/brave-browser",
  ].filter(Boolean) as string[];

  const chrome = candidates.find((candidate) => fs.existsSync(candidate));
  if (!chrome) {
    throw new Error(`No Chrome-compatible browser found. Checked: ${candidates.join(", ")}`);
  }
  return chrome;
}

async function main() {
  if (!REMOTE_SURFACE_URL) {
    const walletHandoffPage = path.join(SURFACE_DIR, "wallet", "index.html");
    if (!fs.existsSync(walletHandoffPage)) {
      throw new Error("Static wallet handoff page is missing.");
    }
    const html = fs.readFileSync(walletHandoffPage, "utf8");
    if (!html.includes("https://pdaowallet.com/") || !/http-equiv=["']?refresh/i.test(html)) {
      throw new Error("Static wallet route must redirect visitors to https://pdaowallet.com/.");
    }
    console.log("PDAO Wallet handoff verification: PASS");
    return;
  }

  const chrome = findChrome();
  const url = REMOTE_SURFACE_URL;
  let browser: Browser | undefined;

  try {
    browser = await chromium.launch({
      executablePath: chrome,
      headless: true,
    });
    for (const viewport of [{ name: "desktop", width: 1440, height: 1200 }, { name: "mobile", width: 390, height: 844 }]) {
      const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
      const failures: string[] = [];

      page.on("pageerror", (error) => failures.push(`[pageerror] ${error.message}`));
      page.on("requestfailed", (request) => {
        if (request.method() === "HEAD" || isAllowedExternalRequest(request.url())) return;
        const errorText = request.failure()?.errorText || "";
        if (!errorText.includes("net::ERR_ABORTED")) failures.push(`${request.method()} ${request.url()} :: ${errorText}`);
      });

      await page.goto(url, { waitUntil: "networkidle" });
      await page.waitForTimeout(8000);
      const button = page.locator("[data-wallet-connect-trigger='true']").first();
      const buttonText = (await button.textContent())?.trim();
      if (!buttonText || !/\b(connect|choose)\b/i.test(buttonText)) {
        throw new Error(`${viewport.name}: wallet trigger label is ${buttonText ?? "empty"}`);
      }
      if (await button.isDisabled()) throw new Error(`${viewport.name}: wallet trigger stayed disabled after hydration.`);
      await button.click();
      const picker = page.getByRole("heading", { name: /choose a supported wallet/i });
      await picker.waitFor({ state: "visible", timeout: 5000 });
      const pickerDialog = page.locator("div.fixed.inset-0").filter({ has: picker }).first();
      await pickerDialog.waitFor({ state: "visible", timeout: 5000 });
      for (const walletName of ["Solflare", "Phantom", "Glow", "Backpack"]) {
        const legacyOption = pickerDialog.locator(`[data-wallet-option="${walletName}"]`).first();
        const buttonOption = pickerDialog.getByRole("button", { name: new RegExp(walletName, "i") }).first();
        const logoOption = pickerDialog.locator(`img[alt="${walletName} icon"]`).first();
        const available = (await legacyOption.isVisible()) || (await buttonOption.isVisible()) || (await logoOption.isVisible());
        if (!available) throw new Error(`${viewport.name}: wallet picker is missing selectable ${walletName}.`);
      }
      await page.getByRole("button", { name: /open all wallet options/i }).evaluate((element) => (element as HTMLButtonElement).click());
      const walletModal = page.locator(".wallet-adapter-modal:visible").first();
      await walletModal.waitFor({ state: "visible", timeout: 5000 });
      const walletModalText = await walletModal.innerText();
      for (const walletName of ["Solflare", "Phantom", "Glow", "Backpack"]) {
        if (!walletModalText.includes(walletName)) throw new Error(`${viewport.name}: adapter modal is missing ${walletName}.`);
      }
      if (failures.length > 0) throw new Error(`${viewport.name}: wallet surface emitted failures:\n${failures.join("\n")}`);
      await page.close();
    }

    console.log("Wallet connect surface verification: PASS desktop+mobile");
  } finally {
    await browser?.close().catch(() => undefined);
    if (server) await close(server);
  }
}

function isAllowedExternalRequest(requestUrl: string): boolean {
  try {
    const url = new URL(requestUrl);
    if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") return true;
    if (url.hostname === "api.qrserver.com" && url.pathname === "/v1/create-qr-code/") return true;
    if (url.hostname !== "api.privatedao.org") return false;
    return url.pathname.startsWith("/api/v1/freshness/") || url.pathname.startsWith("/api/v1/visitors/");
  } catch {
    return false;
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
