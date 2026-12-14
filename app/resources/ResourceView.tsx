import { Fragment } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./resources.module.css";
import { inlinePlainText, parseArticleMarkdown, type ArticleBlock, type InlineNode } from "./articleMarkdown";
import type { ResourcePage, ResourceSection } from "./resourceData";
import { isCigaretteHref, scrubCigaretteCopy } from "../lib/cigaretteVisibility";
import { getCigaretteSnapshot } from "../lib/cigaretteFeed";

type ResourceViewProps = {
  page: ResourcePage;
};

function presentedResource(page: ResourcePage, showCigarettes: boolean): ResourcePage {
  if (showCigarettes) return page;
  const visibleCopy = (text: string) => scrubCigaretteCopy(text, false);
  const sections: ResourceSection[] = page.sections
    .map((section) => {
      const body = Array.isArray(section.body) ? section.body.map(visibleCopy).filter(Boolean) : visibleCopy(section.body);
      const bullets = section.bullets
        ?.filter((item) => !/^\s*cigarettes?\b/i.test(item) && !/\/items\/cigarettes|\/resources\/native-smokes|\/native-cigarettes/i.test(item))
        .map(visibleCopy)
        .filter((item) => item && !isCigaretteHref(item));
      const link = section.link && !isCigaretteHref(section.link.href)
        ? { ...section.link, title: visibleCopy(section.link.title), text: visibleCopy(section.link.text) }
        : undefined;
      return { ...section, heading: visibleCopy(section.heading), body, bullets, link };
    })
    .filter((section) => {
      const bodyText = Array.isArray(section.body) ? section.body.join("") : section.body;
      return Boolean(section.heading && (bodyText || section.bullets?.length || section.link));
    });
  return {
    ...page,
    title: visibleCopy(page.title),
    seoTitle: visibleCopy(page.seoTitle),
    description: visibleCopy(page.description),
    eyebrow: visibleCopy(page.eyebrow),
    intro: visibleCopy(page.intro),
    cards: page.cards
      .filter((card) => !isCigaretteHref(card.href))
      .map((card) => ({ ...card, title: visibleCopy(card.title), text: visibleCopy(card.text) }))
      .filter((card) => card.title && card.text),
    sections,
    faqs: page.faqs
      ?.map((faq) => ({ question: visibleCopy(faq.question), answer: visibleCopy(faq.answer) }))
      .filter((faq) => faq.question && faq.answer && !/\b(cigarette|tobacco)\b/i.test(`${faq.question} ${faq.answer}`)),
  };
}

const INTERNAL_LINK = /\[[^\]]+\]\(\/[^)\s]+\)/;

function ArticleParagraph({ text }: { text: string }) {
  if (!INTERNAL_LINK.test(text)) return <p>{text}</p>;
  const blocks = parseArticleMarkdown(text);
  return (
    <>
      {blocks.map((block, index) =>
        block.kind === "p" ? (
          <p key={`${index}-${inlinePlainText(block.inlines)}`}>
            <InlineText inlines={block.inlines} />
          </p>
        ) : block.kind === "h1" || block.kind === "h2" ? (
          <p key={`${index}-${block.text}`}>{block.text}</p>
        ) : (
          <ArticleFlow key={`${block.kind}-${index}`} blocks={[block]} />
        ),
      )}
    </>
  );
}

function InlineText({ inlines }: { inlines: InlineNode[] }) {
  return (
    <>
      {inlines.map((node, index) => {
        if (node.type === "break") return <br key={`br-${index}`} />;
        if (node.type === "bold") return <strong key={`b-${index}`}>{node.text}</strong>;
        if (node.type === "italic") return <em key={`i-${index}`}>{node.text}</em>;
        if (node.type === "link") {
          return (
            <Link key={`a-${index}`} href={node.href} className={styles.inlineLink}>
              {node.text}
            </Link>
          );
        }
        return <span key={`t-${index}`}>{node.text}</span>;
      })}
    </>
  );
}

function ArticleFlow({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.kind === "h1" || block.kind === "h2") return null;
        if (block.kind === "h3") return <h3 key={`h3-${index}`}>{block.text}</h3>;
        if (block.kind === "ul" || block.kind === "ol") {
          const items = block.items.map((item, itemIndex) => (
            <li key={itemIndex}>
              <InlineText inlines={item} />
            </li>
          ));
          if (block.kind === "ul") return <ul key={`ul-${index}`}>{items}</ul>;
          return <ol key={`ol-${index}`}>{items}</ol>;
        }
        if (block.kind === "table") {
          return (
            <div key={`table-${index}`} className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    {block.headers.map((cell, cellIndex) => (
                      <th key={cellIndex} scope="col">
                        <InlineText inlines={cell} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>
                          <InlineText inlines={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <p key={inlinePlainText(block.inlines)}>
            <InlineText inlines={block.inlines} />
          </p>
        );
      })}
    </>
  );
}

function MarkdownResource({ page }: ResourceViewProps) {
  const blocks = parseArticleMarkdown(page.markdown || "");
  const canonical = `https://www.gasjunctioncannabis.com/resources/${page.slug}`;
  const intro: ArticleBlock[] = [];
  const sections: { heading: string; blocks: ArticleBlock[] }[] = [];
  let current: (typeof sections)[number] | null = null;

  for (const block of blocks) {
    if (block.kind === "h2") {
      current = { heading: block.text, blocks: [] };
      sections.push(current);
    } else if (current) {
      current.blocks.push(block);
    } else {
      intro.push(block);
    }
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.description,
    dateModified: page.dateModified,
    datePublished: page.dateModified,
    inLanguage: "en-CA",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    url: canonical,
    author: {
      "@type": "Organization",
      name: "Gas Junction Cannabis",
      url: "https://www.gasjunctioncannabis.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Gas Junction Cannabis",
      url: "https://www.gasjunctioncannabis.com",
    },
  };

  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <h1>{page.title}</h1>
          {intro.map((block) => {
            if (block.kind !== "p") return null;
            const text = inlinePlainText(block.inlines);
            const breakAt = text.startsWith("Last checked:") ? block.inlines.findIndex((node) => node.type === "break") : -1;
            if (breakAt === -1) {
              return (
                <p key={text} className={text.startsWith("Last checked:") ? styles.lastChecked : styles.intro}>
                  <InlineText inlines={block.inlines} />
                </p>
              );
            }
            const checked = block.inlines.slice(0, breakAt);
            const rest = block.inlines.slice(breakAt + 1);
            return (
              <Fragment key={text}>
                <p className={styles.lastChecked}>
                  <InlineText inlines={checked} />
                </p>
                {rest.length > 0 && (
                  <p className={styles.intro}>
                    <InlineText inlines={rest} />
                  </p>
                )}
              </Fragment>
            );
          })}
        </div>
      </section>
      <section className={styles.body}>
        {sections.map((section) => (
          <article key={section.heading} className={styles.section}>
            <h2>{section.heading}</h2>
            <ArticleFlow blocks={section.blocks} />
          </article>
        ))}
      </section>
      <Footer />
    </main>
  );
}

export default async function ResourceView({ page }: ResourceViewProps) {
  const showCigarettes = (await getCigaretteSnapshot()).web.show;
  const view = presentedResource(page, showCigarettes);
  if (view.markdown) return <MarkdownResource page={view} />;
  return (
    <main className={styles.main}>
      <Navbar />
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>{view.eyebrow}</p>
          <h1>{view.title}</h1>
          <p className={styles.intro}>{view.intro}</p>
        </div>
      </section>

      {view.cards.length > 0 && (
        <section className={styles.cardsSection}>
          <div className={styles.grid}>
            {view.cards.map((card) => (
              <Link key={card.href} href={card.href} className={styles.card}>
                <span>{card.title}</span>
                <p>{card.text}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className={styles.body}>
        {view.sections.map((section) => (
          <article key={section.heading} className={styles.section}>
            <h2>{section.heading}</h2>
            {(Array.isArray(section.body) ? section.body : [section.body]).map((paragraph) => (
              <ArticleParagraph key={paragraph} text={paragraph} />
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.link && (
              <Link href={section.link.href} className={styles.sectionLink}>
                {section.link.title}
              </Link>
            )}
          </article>
        ))}
        {view.faqs && view.faqs.length > 0 && (
          <article className={styles.section}>
            <h2>{view.faqHeading || "Frequently Asked Questions"}</h2>
            <div className={styles.faqList}>
              {view.faqs.map((faq) => (
                <section key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </section>
              ))}
            </div>
          </article>
        )}
      </section>
      <Footer />
    </main>
  );
}
