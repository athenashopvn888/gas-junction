import Link from "next/link";
import SafeImage from "./SafeImage";
import { getItemPriceDisplay } from "../lib/itemPricing";
import { STORE } from "../lib/store";
import type { ItemProduct } from "../lib/products";
import styles from "./NativeCigaretteLiveShelf.module.css";

export default function NativeCigaretteLiveShelf({ items }: { items: ItemProduct[] }) {
  const grabbaListed = items.some((item) => /\bgrabba\b/i.test(`${item.name} ${item.slug}`));

  return (
    <>
      <section className={styles.packsNote} aria-labelledby="packs-cartons-heading">
        <h2 id="packs-cartons-heading">Packs &amp; Cartons Only</h2>
        <p>
          Gas Junction Cannabis sells cigarette packs and cartons only. Adults 19+ need valid photo ID.
          Live stock and pricing update from the store menu.
        </p>
        <p>
          Visit or order from {STORE.streetAddress}, The Junction / {STORE.intersection}. The walk-in is
          open 24 hours. Delivery and walk-in are both available. Call{" "}
          <a href={`tel:${STORE.phoneTel}`}>{STORE.phoneDisplay}</a>.
        </p>
      </section>

      <section className={styles.liveShelf} aria-labelledby="live-cigarette-grid-heading">
        <h2 id="live-cigarette-grid-heading">Live cigarette menu</h2>
        <p>
          These cards come from the current Gas Junction cigarette category at {STORE.streetAddress} in
          The Junction. Open a card for the listed name and price. Cigarette sales are packs and cartons
          only.
          {grabbaListed
            ? " Grabba and other smoke accessories appear here when the live menu lists them."
            : " Check the live category for grabba or other smoke accessories when they are carried."}
        </p>
        {items.length > 0 ? (
          <div className={styles.liveGrid}>
            {items.map((item) => {
              const itemPrice = getItemPriceDisplay(item.price, item.sku);
              return (
                <Link key={item.sku || item.slug} href={`/item/${item.slug}`} className={styles.liveCard}>
                  <span className={styles.liveCardMedia}>
                    {item.image ? (
                      <SafeImage src={item.image} alt={item.name} loading="lazy" className={styles.liveCardImg} />
                    ) : (
                      <span>{item.name.slice(0, 1)}</span>
                    )}
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    {itemPrice.display ? <small>{itemPrice.display}</small> : <small>See live menu</small>}
                  </span>
                </Link>
              );
            })}
          </div>
        ) : (
          <p>
            The live cigarette menu is empty right now.{" "}
            <Link href="/items/cigarettes" className={styles.liveFallback}>
              Check the cigarette category
            </Link>
          </p>
        )}
      </section>
    </>
  );
}
