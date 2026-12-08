import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { resolveDeliveryCatalog, type PricedDeliveryProduct } from "../app/lib/deliveryCatalog.ts";

const STORE = "GJ";

function product(id: string): PricedDeliveryProduct {
  return { publicProductId: id, name: `Strain ${id}`, priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }] };
}

function catalog(count: number, extra: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: "2026-11-25T00:00:13.239Z",
    products: Array.from({ length: count }, (_, index) => product(String(index + 1))),
    ...extra,
  };
}

const snapshot = [product("snapshot")];

test("a 49-product catalog is the live menu", () => {
  const decided = resolveDeliveryCatalog({ status: 200, data: catalog(49), storeId: STORE, saved: null, snapshot });
  assert.equal(decided.source, "live");
  assert.equal(decided.products.length, 49);
  assert.equal(decided.saved?.length, 49);
  assert.equal(decided.products[0]?.publicProductId, "1");
});

test("a failed fetch serves the last good menu", () => {
  const first = resolveDeliveryCatalog({ status: 200, data: catalog(49), storeId: STORE, saved: null, snapshot });
  const failed = resolveDeliveryCatalog({ status: 500, data: { ok: false, storeId: STORE }, storeId: STORE, saved: first.saved, snapshot });
  assert.equal(failed.source, "last-good");
  assert.equal(failed.products.length, 49);
  assert.equal(failed.products[0]?.publicProductId, "1");
  assert.equal(failed.saved, first.saved);
  const dropped = resolveDeliveryCatalog({ status: 0, data: null, storeId: STORE, saved: first.saved, snapshot });
  assert.equal(dropped.source, "last-good");
  assert.equal(dropped.products.length, 49);
});

test("a failed fetch with no saved menu serves the shipped snapshot", () => {
  const failed = resolveDeliveryCatalog({ status: 0, data: null, storeId: STORE, saved: null, snapshot });
  assert.equal(failed.source, "snapshot");
  assert.equal(failed.products.length, 1);
  assert.equal(failed.products[0]?.publicProductId, "snapshot");
  const otherStore = resolveDeliveryCatalog({
    status: 200,
    data: { ok: true, storeId: "OTHER", products: [product("other-store")] },
    storeId: STORE,
    saved: null,
    snapshot,
  });
  assert.equal(otherStore.source, "snapshot");
  assert.equal(otherStore.products[0]?.publicProductId, "snapshot");
});

test("the delivery loader no longer rejects a catalog under 50 products", () => {
  const catalogSource = readFileSync(new URL("../app/delivery/DeliveryCatalog.tsx", import.meta.url), "utf8");
  const parser = readFileSync(new URL("../app/lib/deliveryCatalog.ts", import.meta.url), "utf8");
  const loader = readFileSync(new URL("../app/lib/deliveryCatalogLoad.ts", import.meta.url), "utf8");
  assert.doesNotMatch(catalogSource, /length >= 50|MIN_PRODUCTS/);
  assert.doesNotMatch(parser, /length >= 50|MIN_PRODUCTS/);
  assert.doesNotMatch(loader, /length >= 50|MIN_PRODUCTS/);
  assert.match(loader, /delivery-menu\.json/);
  assert.match(loader, /__gjDeliveryLastGood/);
  assert.match(catalogSource, /resolveDeliveryCatalog/);
});
