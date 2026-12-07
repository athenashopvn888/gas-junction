import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { articleLinks, inlinePlainText, parseArticleMarkdown } from "../app/resources/articleMarkdown.ts";
import {
  REEFER_DESCRIPTION,
  REEFER_MARKDOWN,
  REEFER_TITLE,
  getResourcePage,
} from "../app/resources/resourceData.ts";

const metadata = readFileSync("app/resources/[...slug]/page.tsx", "utf8");
const view = readFileSync("app/resources/ResourceView.tsx", "utf8");
const sitemap = readFileSync("app/sitemap.ts", "utf8");
const redirects = readFileSync("next.config.ts", "utf8");

function visibleText(markdown: string): string {
  const parts: string[] = [];
  for (const block of parseArticleMarkdown(markdown)) {
    if (block.kind === "h1" || block.kind === "h2") parts.push(block.text);
    else if (block.kind === "p") parts.push(inlinePlainText(block.inlines));
    else if (block.kind === "ul" || block.kind === "ol") {
      for (const item of block.items) parts.push(inlinePlainText(item));
    } else if (block.kind === "table") {
      for (const cell of block.headers) parts.push(inlinePlainText(cell));
      for (const row of block.rows) for (const cell of row) parts.push(inlinePlainText(cell));
    }
  }
  return parts.map((part) => part.trim()).filter(Boolean).join("\n");
}

function strippedSource(markdown: string): string {
  return markdown
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/gm, "")
    .replace(/^\s*\|/gm, "")
    .replace(/\|\s*$/gm, "")
    .replace(/\|/g, "\n")
    .replace(/^-\s+/gm, "")
    .replace(/^\d+\.\s+/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n");
}

test("Reefer article keeps the approved title, description, and verbatim body", () => {
  const page = getResourcePage("what-does-reefer-mean");
  assert.ok(page);
  assert.equal(page.title, REEFER_TITLE);
  assert.equal(page.seoTitle, REEFER_TITLE);
  assert.equal(page.title, "Reefer Meaning: Three Words in One, and Only One Is About Weed");
  assert.equal(page.description, REEFER_DESCRIPTION);
  assert.ok(page.description.length <= 155);
  assert.equal(
    page.description,
    "Same spelling, three completely different things: a refrigerated trailer, a heavy jacket, and an old slang word for weed.",
  );
  assert.equal(page.markdown, REEFER_MARKDOWN);
  assert.equal(page.dateModified, "2026-12-07");
  assert.equal(visibleText(page.markdown || ""), strippedSource(page.markdown || ""));

  const blocks = parseArticleMarkdown(page.markdown || "");
  assert.equal(blocks[0].kind, "h1");
  if (blocks[0].kind === "h1") assert.equal(blocks[0].text, page.title);
  assert.deepEqual(
    blocks.filter((block) => block.kind === "h2").map((block) => (block.kind === "h2" ? block.text : "")),
    [
      "What does reefer mean?",
      "The three reefers, side by side",
      "Why is weed called reefer?",
      "Is reefer slang still used, or is it just old-school?",
      "How reefer sits next to newer slang",
      "Reefer meaning, slang edition: quick answers",
      "Ask the Keele & Dundas walk-in",
    ],
  );
  const tables = blocks.filter((block) => block.kind === "table");
  assert.equal(tables.length, 1);
  const reefers = tables[0];
  assert.ok(reefers && reefers.kind === "table");
  if (reefers && reefers.kind === "table") {
    assert.deepEqual(reefers.headers.map((cell) => inlinePlainText(cell)), [
      "Reefer",
      "What it is",
      "Where it comes from",
      "First known use (Merriam-Webster)",
    ]);
    assert.equal(reefers.rows.length, 3);
    assert.equal(inlinePlainText(reefers.rows[2][0]), "The weed word");
    assert.equal(inlinePlainText(reefers.rows[2][3]), "1933");
  }
  const lists = blocks.filter((block) => block.kind === "ul" || block.kind === "ol");
  assert.equal(lists.length, 4);
  assert.ok(lists.every((list) => list.kind === "ul"));
  assert.match(visibleText(page.markdown || ""), /Last checked: 2026-12-02/);
  assert.equal(articleLinks(page.markdown || "").join(","), "/resources/what-does-gas-mean-weed");
  assert.doesNotMatch(`${page.title}\n${page.description}\n${page.markdown}`, /3\.5|Farmers Link|tel:|\bhours\b|\bdelivery\b|coupon|promo|\$\d/);
  assert.doesNotMatch(page.markdown || "", /https?:\/\//);
  assert.doesNotMatch(page.markdown || "", /\/flower\/|\/items\//);
});

test("Reefer page is self-canonical and does not rewrite other resource routes", () => {
  assert.match(metadata, /canonical: "https:\/\/www\.gasjunctioncannabis\.com\/resources\/what-does-reefer-mean"/);
  assert.match(metadata, /robots: \{ index: true, follow: true \}/);
  assert.match(metadata, /title: \{ absolute: page\.seoTitle \}/);
  assert.match(view, /"@type": "Article"/);
  assert.match(view, /datePublished: page\.dateModified/);
  assert.match(view, /headline: page\.title/);
  assert.match(view, /mainEntityOfPage/);
  assert.doesNotMatch(view, /aggregateRating|Review|ratingValue|Offer|Product/);
  assert.match(sitemap, /RESOURCE_PAGES\.map/);
  assert.match(redirects, /source: "\/resources\/flower-guide"/);
  assert.doesNotMatch(redirects, /what-does-reefer-mean/);
  const home = getResourcePage("");
  assert.ok(home);
  assert.equal(home.cards.some((card) => card.href === "/resources/what-does-reefer-mean"), false);
});
