"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { hidesMobileBottomBar } from "../lib/mobileBottomBarPath";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";
import styles from "./SixRedLeafTopBanner.module.css";

const NAV_CLEARANCE_MIN = 80;

function trimLeftoverNavClearance(slot: HTMLElement) {
  let next = slot.nextElementSibling as HTMLElement | null;
  while (next && (next.tagName === "SCRIPT" || next.tagName === "STYLE")) {
    next = next.nextElementSibling as HTMLElement | null;
  }
  if (!next) return;

  const style = window.getComputedStyle(next);
  const marginTop = Number.parseFloat(style.marginTop) || 0;
  const paddingTop = Number.parseFloat(style.paddingTop) || 0;
  if (marginTop >= NAV_CLEARANCE_MIN) next.style.marginTop = "16px";
  if (paddingTop >= NAV_CLEARANCE_MIN) next.style.paddingTop = "24px";
}

/**
 * Sponsored SixRedLeaf delivery creative. Rendered below the store header
 * and menu navigator as the first in-content banner on public pages.
 * In-store TV boards (/tv, /tv2, and nested routes) render nothing.
 */
export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const hidden = hidesMobileBottomBar(pathname);
  const slotRef = useRef<HTMLDivElement>(null);
  const srl = useSixRedLeafBannerConfig();

  useLayoutEffect(() => {
    if (hidden || !srl.visible) return;
    const slot = slotRef.current;
    if (!slot) return;
    trimLeftoverNavClearance(slot);
  }, [hidden, pathname, srl.visible]);

  if (hidden || !srl.visible) return null;

  return (
    <div ref={slotRef} className={styles.slot} data-sixredleaf-top-banner="">
      <a
        className={styles.banner}
        href={srl.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)"
      >
        <picture className={styles.picture}>
          <source
            media="(min-width: 768px)"
            srcSet={srl.desktopImage ?? "/images/sixredleaf-delivery-desktop.webp"}
            width={1440}
            height={480}
          />
          {/* Native img keeps explicit dimensions and eager loading without Next Image layout wrappers. */}
          <img
            className={styles.image}
            src={srl.mobileImage ?? "/images/sixredleaf-delivery-mobile.webp"}
            alt="Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)"
            width={800}
            height={800}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </a>
    </div>
  );
}
