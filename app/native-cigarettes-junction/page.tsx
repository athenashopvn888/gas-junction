import type { Metadata } from "next";
import OrganicVerticalPage from "../components/OrganicVerticalPage";
import NativeCigaretteLiveShelf from "../components/NativeCigaretteLiveShelf";
import { NATIVE_CIGARETTES_JUNCTION } from "../lib/organicVerticalPages";
import { STORE } from "../lib/store";
import { getWebMenuData } from "../lib/webMenu";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: NATIVE_CIGARETTES_JUNCTION.title },
  description: NATIVE_CIGARETTES_JUNCTION.description,
  alternates: {
    canonical: `${STORE.origin}${NATIVE_CIGARETTES_JUNCTION.path}`,
  },
  openGraph: {
    title: NATIVE_CIGARETTES_JUNCTION.title,
    description: NATIVE_CIGARETTES_JUNCTION.ogDescription,
    url: `${STORE.origin}${NATIVE_CIGARETTES_JUNCTION.path}`,
  },
};

export default async function NativeCigarettesJunctionPage() {
  const { items: menuItems } = await getWebMenuData();
  const cigaretteItems = menuItems.filter((item) => {
    const category = item.category.toUpperCase();
    return category === "CIGARETTES" || category === "CIGARETTE";
  });

  return (
    <OrganicVerticalPage
      page={NATIVE_CIGARETTES_JUNCTION}
      extra={<NativeCigaretteLiveShelf items={cigaretteItems} />}
    />
  );
}
