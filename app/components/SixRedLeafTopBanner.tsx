"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { hidesMobileBottomBar } from "../lib/mobileBottomBarPath";
import styles from "./SixRedLeafTopBanner.module.css";

const OFFSET_VAR = "--sixredleaf-banner-offset";

function isTvBoardPath(pathname: string | null | undefined): boolean {
  return hidesMobileBottomBar(pathname);
}

/**
 * Sponsored SixRedLeaf delivery creative at the top of public pages.
 * In-store TV boards (/tv, /tv2, and nested routes) render nothing.
 */
export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const hidden = isTvBoardPath(pathname);
  const bannerRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;

    const clearOffset = () => {
      root.style.setProperty(OFFSET_VAR, "0px");
    };

    if (hidden) {
      clearOffset();
      return clearOffset;
    }

    const banner = bannerRef.current;
    if (!banner) {
      clearOffset();
      return;
    }

    let frame = 0;
    const syncOffset = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const bottom = Math.max(0, Math.round(banner.getBoundingClientRect().bottom));
        root.style.setProperty(OFFSET_VAR, `${bottom}px`);
      });
    };

    syncOffset();
    const resizeObserver = new ResizeObserver(syncOffset);
    resizeObserver.observe(banner);
    window.addEventListener("scroll", syncOffset, { passive: true });
    window.addEventListener("resize", syncOffset);
    window.addEventListener("load", syncOffset);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", syncOffset);
      window.removeEventListener("resize", syncOffset);
      window.removeEventListener("load", syncOffset);
      root.style.removeProperty(OFFSET_VAR);
    };
  }, [hidden, pathname]);

  if (hidden) return null;

  return (
    <a
      ref={bannerRef}
      className={styles.banner}
      href="https://sixredleaf.com/delivery"
      target="_blank"
      rel="sponsored noopener noreferrer"
      aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)"
      data-sixredleaf-top-banner=""
    >
      <picture className={styles.picture}>
        <source
          media="(min-width: 768px)"
          srcSet="/images/sixredleaf-delivery-desktop.webp"
          width={1440}
          height={480}
        />
        {/* Native img keeps explicit dimensions and eager loading without Next Image layout wrappers. */}
        <img
          className={styles.image}
          src="/images/sixredleaf-delivery-mobile.webp"
          alt="Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)"
          width={800}
          height={800}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
    </a>
  );
}
