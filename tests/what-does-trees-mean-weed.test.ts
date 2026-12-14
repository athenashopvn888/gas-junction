import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { articleLinks, inlinePlainText, parseArticleMarkdown } from "../app/resources/articleMarkdown.ts";
import {
  TREES_DESCRIPTION,
  TREES_MARKDOWN,
  TREES_TITLE,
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

test("Trees article keeps the approved title, description, and verbatim body", () => {
  const page = getResourcePage("what-does-trees-mean-weed");
  assert.ok(page);
  assert.equal(page.title, TREES_TITLE);
  assert.equal(page.seoTitle, TREES_TITLE);
  assert.equal(page.title, "Trees Meaning Weed: Why the Slang Went Botanical");
  assert.equal(page.description, TREES_DESCRIPTION);
  assert.ok(page.description.length <= 155);
  assert.equal(
    page.description,
    `"trees" is slang for cannabis flower, and a slang source traces it to how the plant looks like a small branching tree.`,
  );
  assert.equal(page.markdown, TREES_MARKDOWN);
  assert.equal(page.dateModified, "2026-12-14");
  assert.equal(visibleText(page.markdown || ""), strippedSource(page.markdown || ""));

  const blocks = parseArticleMarkdown(page.markdown || "");
  assert.equal(blocks[0].kind, "h1");
  if (blocks[0].kind === "h1") assert.equal(blocks[0].text, page.title);
  assert.deepEqual(
    blocks.filter((block) => block.kind === "h2").map((block) => (block.kind === "h2" ? block.text : "")),
    [
      `What does "trees" mean?`,
      "Why do people call weed trees, and is it the same as flower?",
      "Tree or trees: does the plural matter?",
      `Where does "trees" come from?`,
      `Is "trees" still used?`,
      `Trees slang next to "gas"`,
      `How "trees" shows up in a sentence`,
      `What "trees" doesn't tell you`,
      "Trees meaning weed: quick answers",
      "Junction talk at Keele and Dundas",
    ],
  );
  assert.deepEqual(
    blocks.filter((block) => block.kind === "h3").map((block) => (block.kind === "h3" ? block.text : "")),
    [
      "Trees, flower or bud?",
      "Does it mean the weed was grown outdoors, or that it's from a big plant?",
      `Is "trees" a strain or a product type?`,
      "Words that name the thing vs words that describe it",
    ],
  );
  const tables = blocks.filter((block) => block.kind === "table");
  assert.equal(tables.length, 2);
  const words = tables[0];
  assert.ok(words && words.kind === "table");
  if (words && words.kind === "table") {
    assert.deepEqual(words.headers.map((cell) => inlinePlainText(cell)), ["Word", "Tone", "What it points at"]);
    assert.equal(words.rows.length, 3);
    assert.equal(inlinePlainText(words.rows[2][0]), "Trees");
  }
  const lists = blocks.filter((block) => block.kind === "ul" || block.kind === "ol");
  assert.equal(lists.length, 4);
  assert.ok(lists.every((list) => list.kind === "ul"));
  assert.match(visibleText(page.markdown || ""), /Last checked: 2026-12-09/);
  assert.equal(
    articleLinks(page.markdown || "").join(","),
    "/resources/what-does-reefer-mean,/resources/what-does-gas-mean-weed",
  );
  assert.doesNotMatch(`${page.title}\n${page.description}\n${page.markdown}`, /3\.5|Farmers Link|tel:|\bhours\b|\bdelivery\b|coupon|promo|\$\d/);
  assert.doesNotMatch(page.markdown || "", /https?:\/\//);
  assert.doesNotMatch(page.markdown || "", /\/flower\/|\/items\//);
});

test("Trees page is self-canonical and does not rewrite other resource routes", () => {
  assert.match(metadata, /canonical: "https:\/\/www\.gasjunctioncannabis\.com\/resources\/what-does-trees-mean-weed"/);
  assert.match(metadata, /robots: \{ index: true, follow: true \}/);
  assert.match(metadata, /title: \{ absolute: page\.seoTitle \}/);
  assert.match(view, /"@type": "Article"/);
  assert.match(view, /datePublished: page\.dateModified/);
  assert.match(view, /headline: page\.title/);
  assert.match(view, /mainEntityOfPage/);
  assert.doesNotMatch(view, /aggregateRating|Review|ratingValue|Offer|Product/);
  assert.match(sitemap, /RESOURCE_PAGES\.map/);
  assert.match(redirects, /source: "\/resources\/flower-guide"/);
  assert.doesNotMatch(redirects, /what-does-trees-mean-weed/);
  const home = getResourcePage("");
  assert.ok(home);
  assert.equal(home.cards.some((card) => card.href === "/resources/what-does-trees-mean-weed"), false);
});
