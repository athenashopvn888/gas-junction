import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ResourceView from "../ResourceView";
import { getResourcePage, RESOURCE_PAGES } from "../resourceData";
import { scrubCigaretteCopy } from "../../lib/cigaretteVisibility";
import { getCigaretteSnapshot } from "../../lib/cigaretteFeed";

type ResourceRouteProps = {
  params: Promise<{ slug?: string[] }>;
};

function routeSlug(slug?: string[]) {
  return (slug || []).join("/");
}

export function generateStaticParams() {
  return RESOURCE_PAGES.filter((page) => page.slug).map((page) => ({ slug: page.slug.split("/") }));
}

export async function generateMetadata({ params }: ResourceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getResourcePage(routeSlug(slug));
  if (!page) return {};
  const showCigarettes = (await getCigaretteSnapshot()).web.show;
  const visibleCopy = (text: string) => scrubCigaretteCopy(text, showCigarettes);
  if (page.slug === "cannabis-concentrates-glossary") {
    return {
      title: { absolute: page.seoTitle },
      description: page.description,
      alternates: { canonical: "https://www.gasjunctioncannabis.com/resources/cannabis-concentrates-glossary" },
      robots: { index: true, follow: true },
    };
  }
  if (page.slug === "what-does-gas-mean-weed") {
    return {
      title: { absolute: page.seoTitle },
      description: page.description,
      alternates: { canonical: "https://www.gasjunctioncannabis.com/resources/what-does-gas-mean-weed" },
      robots: { index: true, follow: true },
    };
  }
  if (page.slug === "what-are-thc-diamonds") {
    return {
      title: { absolute: page.seoTitle },
      description: page.description,
      alternates: { canonical: "https://www.gasjunctioncannabis.com/resources/what-are-thc-diamonds" },
      robots: { index: true, follow: true },
    };
  }
  if (page.slug === "death-valley-strain") {
    return {
      title: { absolute: page.seoTitle },
      description: page.description,
      alternates: { canonical: "https://www.gasjunctioncannabis.com/resources/death-valley-strain" },
      robots: { index: true, follow: true },
    };
  }
  if (page.slug === "what-does-reefer-mean") {
    return {
      title: { absolute: page.seoTitle },
      description: page.description,
      alternates: { canonical: "https://www.gasjunctioncannabis.com/resources/what-does-reefer-mean" },
      robots: { index: true, follow: true },
    };
  }
  if (page.slug === "what-does-trees-mean-weed") {
    return {
      title: { absolute: page.seoTitle },
      description: page.description,
      alternates: { canonical: "https://www.gasjunctioncannabis.com/resources/what-does-trees-mean-weed" },
      robots: { index: true, follow: true },
    };
  }
  if (page.slug === "what-does-reggie-mean-weed") {
    return {
      title: { absolute: page.seoTitle },
      description: page.description,
      alternates: { canonical: "https://www.gasjunctioncannabis.com/resources/what-does-reggie-mean-weed" },
      robots: { index: true, follow: true },
    };
  }
  return {
    title: page.slug === "weed-flower-guide" ? { absolute: visibleCopy(page.seoTitle) } : visibleCopy(page.seoTitle),
    description: visibleCopy(page.description),
    alternates: { canonical: "https://www.gasjunctioncannabis.com/resources/" + page.slug },
  };
}

export default async function ResourcePage({ params }: ResourceRouteProps) {
  const { slug } = await params;
  const page = getResourcePage(routeSlug(slug));
  if (!page) notFound();
  return <ResourceView page={page} />;
}
