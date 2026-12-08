import "server-only";
import snapshotMenu from "../delivery/delivery-menu.json";
import { pricedDeliveryProducts, resolveDeliveryCatalog, type DeliveryCatalogProduct, type DeliveryMenuSource } from "./deliveryCatalog";

const STORE_ID = "GJ";
const CATALOG_URL = `https://milestone-1-demo.vercel.app/api/catalog?store=${STORE_ID}`;

const memory = globalThis as typeof globalThis & { __gjDeliveryLastGood?: DeliveryCatalogProduct[] };

export async function getDeliveryCatalog(): Promise<{ products: DeliveryCatalogProduct[]; source: DeliveryMenuSource }> {
  const snapshot = pricedDeliveryProducts<DeliveryCatalogProduct>(snapshotMenu.products);
  const saved = memory.__gjDeliveryLastGood ?? null;
  try {
    const response = await fetch(CATALOG_URL, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(15000),
    });
    const text = await response.text();
    let data: Record<string, unknown> | null = null;
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      data = null;
    }
    const decided = resolveDeliveryCatalog({ status: response.status, data, storeId: STORE_ID, saved, snapshot });
    if (decided.source === "live" && decided.saved) memory.__gjDeliveryLastGood = decided.saved;
    return { products: decided.products, source: decided.source };
  } catch {
    const decided = resolveDeliveryCatalog({ status: 0, data: null, storeId: STORE_ID, saved, snapshot });
    return { products: decided.products, source: decided.source };
  }
}
