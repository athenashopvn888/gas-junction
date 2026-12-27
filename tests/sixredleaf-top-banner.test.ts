import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { hidesMobileBottomBar } from "../app/lib/mobileBottomBarPath.ts";

const layout = fs.readFileSync("app/layout.tsx", "utf8");
const banner = fs.readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
const css = fs.readFileSync("app/components/SixRedLeafTopBanner.module.css", "utf8");
const globals = fs.readFileSync("app/globals.css", "utf8");

test("SixRedLeaf banners sit above the existing announcement bar", () => {
  const bannerAt = layout.indexOf("<SixRedLeafTopBanner />");
  const announcementAt = layout.indexOf('className="deliveryAnnouncement"');
  assert.ok(bannerAt > -1 && announcementAt > bannerAt);
  assert.match(layout, /import SixRedLeafTopBanner from "\.\/components\/SixRedLeafTopBanner"/);
  assert.match(layout, /className="deliveryAnnouncement"/);
  assert.match(layout, /NEW DELIVERY MENU IS HERE/);
});

test("TV boards omit the sponsored banner", () => {
  assert.match(banner, /usePathname\(\)/);
  assert.match(banner, /if \(hidden\) return null/);
  for (const path of ["/tv", "/tv/", "/tv/extra", "/tv2", "/tv2/", "/tv2/extra"]) {
    assert.equal(hidesMobileBottomBar(path), true, path);
  }
  for (const path of ["/", "/delivery", "/fltv", "/fltv2", "/television", "/tv20"]) {
    assert.equal(hidesMobileBottomBar(path), false, path);
  }
  assert.match(globals, /html:has\(meta\[name="store-tv-board"\]\)/);
});

test("banner markup keeps sponsored link, alt text, and reserved image size", () => {
  assert.match(banner, /href="https:\/\/sixredleaf.com\/delivery"/);
  assert.match(banner, /rel="sponsored noopener noreferrer"/);
  assert.match(banner, /aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery \(Sponsored\)"/);
  assert.match(banner, /alt="Native cigarette carton delivery Toronto - Six Red Leaf \(Sponsored\)"/);
  assert.match(banner, /sixredleaf-delivery-desktop\.webp/);
  assert.match(banner, /sixredleaf-delivery-mobile\.webp/);
  assert.match(banner, /width=\{1440\}/);
  assert.match(banner, /height=\{480\}/);
  assert.match(banner, /width=\{800\}/);
  assert.match(banner, /height=\{800\}/);
  assert.match(css, /background:\s*#1a0606/);
  assert.match(css, /max-width:\s*1440px/);
  assert.equal(fs.existsSync("public/images/sixredleaf-delivery-desktop.webp"), true);
  assert.equal(fs.existsSync("public/images/sixredleaf-delivery-mobile.webp"), true);
});
