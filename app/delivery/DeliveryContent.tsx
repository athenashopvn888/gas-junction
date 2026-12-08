"use client";

import type { DeliveryCatalogProduct } from "../lib/deliveryCatalog";
import DeliveryCatalog from "./DeliveryCatalog";
import IdVerificationChat from "./IdVerificationChat";
import "./delivery-experience.css";

export default function DeliveryContent({ initialProducts }: { initialProducts: DeliveryCatalogProduct[] }) {
  return (
    <div className="qlc-delivery-scope">
      <DeliveryCatalog initialProducts={initialProducts} />
      <IdVerificationChat />
    </div>
  );
}
