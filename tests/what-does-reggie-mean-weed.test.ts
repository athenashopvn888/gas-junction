import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { articleLinks, inlinePlainText, parseArticleMarkdown } from "../app/resources/articleMarkdown.ts";
import {
  REGGIE_DESCRIPTION,
  REGGIE_MARKDOWN,
  REGGIE_TITLE,
  getResourcePage,
} from "../app/resources/resourceData.ts";

const metadata = readFileSync("app/resources/[...slug]/page.tsx", "utf8");
const view = readFileSync("app/resources/ResourceView.tsx", "utf8");
const sitemap = readFileSync("app/sitemap.ts", "utf8");
const redirects = readFileSync("next.config.ts", "utf8");

function visibleText(markdown: string): string {
  const parts: string[] = [];
  for (const block of parseArticleMarkdown(markdown)) {
    if (block.kind === "h1" || block.kind === "h2" || block.kind === "h3") parts.push(block.text);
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

test("Reggie article keeps the approved title, description, and verbatim body", () => {
  const page = getResourcePage("what-does-reggie-mean-weed");
  assert.ok(page);
  assert.equal(page.title, REGGIE_TITLE);
  assert.equal(page.seoTitle, REGGIE_TITLE);
  assert.equal(page.title, "Reggie Weed Meaning: The Slang Word Nobody Wants Attached to Their Bud");
  assert.equal(page.description, REGGIE_DESCRIPTION);
  assert.ok(page.description.length <= 155);
  assert.equal(
    page.description,
    '"Reggie," short for "regular," is slang for ordinary, lower-grade flower.',
  );
  assert.equal(page.markdown, REGGIE_MARKDOWN);
  assert.equal(page.dateModified, "2026-12-21");
  assert.equal(visibleText(page.markdown || ""), strippedSource(page.markdown || ""));

  const blocks = parseArticleMarkdown(page.markdown || "");
  assert.equal(blocks[0].kind, "h1");
  if (blocks[0].kind === "h1") assert.equal(blocks[0].text, page.title);
  assert.deepEqual(
    blocks.filter((block) => block.kind === "h2").map((block) => (block.kind === "h2" ? block.text : "")),
    [
      `What does "reggie" mean?`,
      "What is reggie weed, and where did the word come from?",
      "Where reggie sits on the slang scale",
      "Reggie vs dank, what's the difference, and how do you tell?",
      "What does reggie mean in a sentence?",
      "How reggie is different from other words we've covered",
      "Quick answers on the reggie weed meaning",
      "Talk it over at Keele and Dundas",
    ],
  );
  const tables = blocks.filter((block) => block.kind === "table");
  assert.equal(tables.length, 2);
  const words = tables[0];
  assert.ok(words && words.kind === "table");
  if (words && words.kind === "table") {
    assert.deepEqual(words.headers.map((cell) => inlinePlainText(cell)), ["Word", "What people mean by it"]);
    assert.equal(words.rows.length, 4);
    assert.equal(inlinePlainText(words.rows[0][0]), "Reggie");
  }
  const comparison = tables[1];
  assert.ok(comparison && comparison.kind === "table");
  if (comparison && comparison.kind === "table") {
    assert.deepEqual(comparison.headers.map((cell) => inlinePlainText(cell)), ["", "Reggie", "Dank"]);
    assert.equal(comparison.rows.length, 4);
    assert.equal(inlinePlainText(comparison.rows[0][0]), "What the speaker means");
  }
  const lists = blocks.filter((block) => block.kind === "ul" || block.kind === "ol");
  assert.equal(lists.length, 5);
  assert.equal(lists[0].kind, "ul");
  assert.equal(lists[1].kind, "ul");
  assert.equal(lists[2].kind, "ol");
  assert.equal(lists[3].kind, "ul");
  assert.equal(lists[4].kind, "ul");
  assert.match(visibleText(page.markdown || ""), /Last checked: 2026-12-16/);
  assert.equal(
    articleLinks(page.markdown || "").join(","),
    "/resources/what-does-gas-mean-weed,/resources/weed-flower-guide,/resources/what-does-reefer-mean",
  );
  assert.doesNotMatch(`${page.title}\n${page.description}\n${page.markdown}`, /3\.5|Farmers Link|tel:|\bhours\b|\bdelivery\b|coupon|promo|\$\d/);
  assert.doesNotMatch(page.markdown || "", /https?:\/\//);
  assert.doesNotMatch(page.markdown || "", /\/flower\/|\/items\//);
});

test("Reggie page is self-canonical and does not rewrite other resource routes", () => {
  assert.match(metadata, /canonical: "https:\/\/www\.gasjunctioncannabis\.com\/resources\/what-does-reggie-mean-weed"/);
  assert.match(metadata, /robots: \{ index: true, follow: true \}/);
  assert.match(metadata, /title: \{ absolute: page\.seoTitle \}/);
  assert.match(view, /"@type": "Article"/);
  assert.match(view, /datePublished: page\.dateModified/);
  assert.match(view, /headline: page\.title/);
  assert.match(view, /mainEntityOfPage/);
  assert.doesNotMatch(view, /aggregateRating|Review|ratingValue|Offer|Product/);
  assert.match(sitemap, /RESOURCE_PAGES\.map/);
  assert.match(redirects, /source: "\/resources\/flower-guide"/);
  assert.doesNotMatch(redirects, /what-does-reggie-mean-weed/);
  const home = getResourcePage("");
  assert.ok(home);
  assert.equal(home.cards.some((card) => card.href === "/resources/what-does-reggie-mean-weed"), false);
});
