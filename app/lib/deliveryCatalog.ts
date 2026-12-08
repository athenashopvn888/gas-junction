export type PricedDeliveryProduct = {
  publicProductId: string;
  name: string;
  priceOptions: readonly unknown[];
};

export type DeliveryCatalogProduct = PricedDeliveryProduct & {
  tier?: string;
  category?: string;
  strain?: string;
  thc?: string;
  effects?: string[];
  description?: string | null;
  images?: string[];
};

export type DeliveryMenuSource = "live" | "last-good" | "snapshot";

export type ResolvedDeliveryMenu<T extends PricedDeliveryProduct> = {
  products: T[];
  saved: T[] | null;
  source: DeliveryMenuSource;
};

/**
 * Same-store catalog. A version id or import time is not a store signal.
 * Any non-empty list of priced products for this store is the menu.
 * A floor of 50 was rejecting the live 49-product catalog.
 */
export function pricedDeliveryProducts<T extends PricedDeliveryProduct>(raw: unknown): T[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((entry): entry is T => {
    if (!entry || typeof entry !== "object") return false;
    const product = entry as T;
    return typeof product.publicProductId === "string"
      && product.publicProductId.length > 0
      && typeof product.name === "string"
      && product.name.trim().length > 0
      && Array.isArray(product.priceOptions)
      && product.priceOptions.length > 0;
  });
}

function fallbackMenu<T extends PricedDeliveryProduct>(
  saved: T[] | null,
  snapshot: T[],
): ResolvedDeliveryMenu<T> {
  if (saved && saved.length > 0) return { products: saved, saved, source: "last-good" };
  return { products: snapshot, saved, source: "snapshot" };
}

/** A bad status, another store, or an empty payload keeps the last good menu, then the shipped snapshot. */
export function resolveDeliveryCatalog<T extends PricedDeliveryProduct>(input: {
  status: number;
  data: Record<string, unknown> | null;
  storeId: string;
  saved: T[] | null;
  snapshot: T[];
}): ResolvedDeliveryMenu<T> {
  const { status, data, storeId, saved, snapshot } = input;
  if (!data) return fallbackMenu(saved, snapshot);
  if (data.code === "STORE_NOT_FOUND") return fallbackMenu(saved, snapshot);
  if (status < 200 || status >= 300 || data.ok === false) return fallbackMenu(saved, snapshot);
  if (data.storeId !== storeId) return fallbackMenu(saved, snapshot);
  const products = pricedDeliveryProducts<T>(data.products);
  if (products.length === 0) return fallbackMenu(saved, snapshot);
  return { products, saved: products, source: "live" };
}
