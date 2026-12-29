export const SRL_CONFIG_URL =
  "https://xiunwctdcneminuiylip.supabase.co/rest/v1/fleet_banner_config?id=eq.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image";
export const SRL_CONFIG_KEY = "sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve";

export const SRL_STORE_IDS: string[] = ["GJC", "gas-junction"];

export const SRL_DEFAULT_HREF = "https://sixredleaf.com/delivery";

export type SixRedLeafBannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

export const SRL_HIDDEN_CONFIG: SixRedLeafBannerConfig = {
  visible: false,
  href: SRL_DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmpty(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v.trim() : null;
}

function storeIdSet(storeIds: string[]): Set<string> {
  return new Set(storeIds.map((s) => s.trim().toLowerCase()).filter(Boolean));
}

/**
 * Show the banner only when the remote row explicitly enables it for this store.
 * Missing, malformed, or disabled config stays hidden.
 */
export function resolveSixRedLeafBannerConfig(
  rows: unknown,
  storeIds: string[] = SRL_STORE_IDS,
): SixRedLeafBannerConfig {
  if (!Array.isArray(rows) || rows.length === 0) return SRL_HIDDEN_CONFIG;

  const row = rows[0];
  if (!row || typeof row !== "object") return SRL_HIDDEN_CONFIG;

  const record = row as Record<string, unknown>;
  if (record.enabled !== true) return SRL_HIDDEN_CONFIG;

  let disabled: string[] = [];
  if (record.disabled_stores != null) {
    if (!Array.isArray(record.disabled_stores)) return SRL_HIDDEN_CONFIG;
    disabled = record.disabled_stores.map((s) => String(s).trim().toLowerCase());
  }

  const mine = storeIdSet(storeIds);
  if (disabled.some((s) => mine.has(s))) return SRL_HIDDEN_CONFIG;

  return {
    visible: true,
    href: nonEmpty(record.href) ?? SRL_DEFAULT_HREF,
    desktopImage: nonEmpty(record.desktop_image),
    mobileImage: nonEmpty(record.mobile_image),
  };
}
