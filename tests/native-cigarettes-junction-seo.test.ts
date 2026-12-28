import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync("app/native-cigarettes-junction/page.tsx", "utf8");
const verticals = readFileSync("app/lib/organicVerticalPages.ts", "utf8");
const layout = readFileSync("app/components/OrganicVerticalPage.tsx", "utf8");
const shelf = readFileSync("app/components/NativeCigaretteLiveShelf.tsx", "utf8");
const sitemap = readFileSync("app/sitemap.ts", "utf8");
const home = readFileSync("app/HomePageClient.tsx", "utf8");
const footer = readFileSync("app/components/Footer.tsx", "utf8");

test("native cigarettes Junction page keeps title, h1, and canonical", () => {
  assert.match(verticals, /title: "Native Cigarettes in The Junction \| Gas Junction Cannabis"/);
  assert.match(verticals, /h1: "Native Cigarettes in The Junction"/);
  assert.match(page, /canonical: `\$\{STORE\.origin\}\$\{NATIVE_CIGARETTES_JUNCTION\.path\}`/);
  assert.match(page, /title: \{ absolute: NATIVE_CIGARETTES_JUNCTION\.title \}/);
});

test("native cigarettes Junction page adds live cards, packs note, FAQs, and schema", () => {
  assert.match(page, /getWebMenuData/);
  assert.match(page, /CIGARETTES/);
  assert.match(page, /NativeCigaretteLiveShelf/);
  assert.match(shelf, /Packs &amp; Cartons Only/);
  assert.match(shelf, /\/items\/cigarettes/);
  assert.match(shelf, /\/item\/\$\{item\.slug\}/);
  assert.doesNotMatch(shelf, /loose cigarette/i);
  assert.match(verticals, /Where is Gas Junction Cannabis for Native cigarette packs near Keele & Dundas\?/);
  assert.match(verticals, /Is the Keele & Dundas cigarette counter open 24 hours\?/);
  assert.match(verticals, /How do I check live pack and carton prices in The Junction\?/);
  assert.match(verticals, /Can I walk in or use delivery for cigarette packs and cartons from The Junction\?/);
  assert.match(verticals, /Does the Junction cigarette shelf list grabba or smoke accessories\?/);
  assert.match(layout, /"@type": "FAQPage"/);
  assert.match(layout, /"@type": "BreadcrumbList"/);
  assert.match(sitemap, /native-cigarettes-junction[\s\S]*priority: 0\.9/);
  assert.match(home, /native-cigarettes-junction/);
  assert.match(footer, /native-cigarettes-junction/);
});
