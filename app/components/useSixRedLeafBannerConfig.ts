"use client";

import { useEffect, useState } from "react";
import {
  SRL_CONFIG_KEY,
  SRL_CONFIG_URL,
  SRL_HIDDEN_CONFIG,
  SRL_STORE_IDS,
  resolveSixRedLeafBannerConfig,
  type SixRedLeafBannerConfig,
} from "../lib/sixRedLeafBannerConfig";

export { SRL_STORE_IDS };

export function useSixRedLeafBannerConfig(storeIds: string[] = SRL_STORE_IDS): SixRedLeafBannerConfig {
  const [config, setConfig] = useState<SixRedLeafBannerConfig>(SRL_HIDDEN_CONFIG);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);

    fetch(SRL_CONFIG_URL, {
      cache: "no-store",
      headers: { apikey: SRL_CONFIG_KEY },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((rows) => {
        setConfig(resolveSixRedLeafBannerConfig(rows, storeIds));
      })
      .catch(() => {
        setConfig(SRL_HIDDEN_CONFIG);
      })
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [storeIds]);

  return config;
}
