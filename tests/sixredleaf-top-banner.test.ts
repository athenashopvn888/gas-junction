import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { hidesMobileBottomBar } from "../app/lib/mobileBottomBarPath.ts";
import {
  SRL_DEFAULT_HREF,
  SRL_HIDDEN_CONFIG,
  SRL_STORE_IDS,
  resolveSixRedLeafBannerConfig,
} from "../app/lib/sixRedLeafBannerConfig.ts";

const layout = fs.readFileSync("app/layout.tsx", "utf8");
const navbar = fs.readFileSync("app/components/Navbar.tsx", "utf8");
const delivery = fs.readFileSync("app/delivery/DeliveryCatalog.tsx", "utf8");
const banner = fs.readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
const hook = fs.readFileSync("app/components/useSixRedLeafBannerConfig.ts", "utf8");
const css = fs.readFileSync("app/components/SixRedLeafTopBanner.module.css", "utf8");
const globals = fs.readFileSync("app/globals.css", "utf8");

test("SixRedLeaf banner sits below the store navigator, not above the announcement bar", () => {
  assert.doesNotMatch(layout, /SixRedLeafTopBanner/);
  assert.match(layout, /className="deliveryAnnouncement"/);
  assert.match(layout, /NEW DELIVERY MENU IS HERE/);
  const navClose = navbar.indexOf("</nav>");
  const bannerAt = navbar.indexOf("<SixRedLeafTopBanner />");
  assert.ok(navClose > -1 && bannerAt > navClose);
  const headerClose = delivery.indexOf("</header>");
  const deliveryBannerAt = delivery.indexOf("<SixRedLeafTopBanner />");
  assert.ok(headerClose > -1 && deliveryBannerAt > headerClose);
  assert.match(globals, /body\s*>\s*\.deliveryAnnouncement\s*~\s*\*\s*nav\s*\{[^}]*top:\s*var\(--delivery-announcement-height\)\s*!important;/s);
  assert.doesNotMatch(globals, /sixredleaf-banner-offset/);
});

test("TV boards omit the sponsored banner", () => {
  assert.match(banner, /usePathname\(\)/);
  assert.match(banner, /hidesMobileBottomBar\(pathname\)/);
  for (const path of ["/tv", "/tv/", "/tv/extra", "/tv2", "/tv2/", "/tv2/extra"]) {
    assert.equal(hidesMobileBottomBar(path), true, path);
  }
  for (const path of ["/", "/delivery", "/fltv", "/fltv2", "/television", "/tv20"]) {
    assert.equal(hidesMobileBottomBar(path), false, path);
  }
});

test("banner stays hidden until config explicitly enables it", () => {
  assert.equal(SRL_HIDDEN_CONFIG.visible, false);
  assert.match(hook, /useState<SixRedLeafBannerConfig>\(SRL_HIDDEN_CONFIG\)/);
  assert.match(hook, /setConfig\(SRL_HIDDEN_CONFIG\)/);
  assert.match(banner, /if \(hidden \|\| !srl\.visible\) return null;/);
  assert.doesNotMatch(hook, /visible:\s*true/);
  assert.doesNotMatch(hook, /enabled !== false/);
});

test("banner markup keeps sponsored link, alt text, contained width, and reserved image size", () => {
  assert.match(banner, /href=\{srl\.href\}/);
  assert.equal(SRL_DEFAULT_HREF, "https://sixredleaf.com/delivery");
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
  assert.match(css, /min\(1152px/);
  assert.match(css, /border-radius:\s*16px/);
  assert.doesNotMatch(css, /padding-top:\s*1[0-9]{2}px/);
  assert.equal(fs.existsSync("public/images/sixredleaf-delivery-desktop.webp"), true);
  assert.equal(fs.existsSync("public/images/sixredleaf-delivery-mobile.webp"), true);
});

test("config resolver fails closed and keeps store, href, and image overrides", () => {
  assert.deepEqual(SRL_STORE_IDS, ["GJC", "gas-junction"]);
  assert.equal(resolveSixRedLeafBannerConfig(null).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: "true" }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{}]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "GJC" }]).visible, false);
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["gjc"] }]).visible,
    false,
  );
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["gas-junction"] }]).visible,
    false,
  );

  const shown = resolveSixRedLeafBannerConfig([
    {
      enabled: true,
      disabled_stores: ["other-store"],
      href: " https://sixredleaf.com/custom ",
      desktop_image: " https://cdn.example/desktop.webp ",
      mobile_image: "https://cdn.example/mobile.webp",
    },
  ]);
  assert.equal(shown.visible, true);
  assert.equal(shown.href, "https://sixredleaf.com/custom");
  assert.equal(shown.desktopImage, "https://cdn.example/desktop.webp");
  assert.equal(shown.mobileImage, "https://cdn.example/mobile.webp");

  const fallback = resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: [] }]);
  assert.equal(fallback.visible, true);
  assert.equal(fallback.href, SRL_DEFAULT_HREF);
  assert.equal(fallback.desktopImage, null);
  assert.equal(fallback.mobileImage, null);
});
