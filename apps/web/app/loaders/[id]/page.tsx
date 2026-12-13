import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog } from "../../catalog";
import { catalogMeta } from "../../catalog-meta";
import styles from "../../page.module.css";
import { REPO_URL, SITE_NAME, SITE_URL } from "../../site";
import { standaloneLoader } from "../../standalone";
import { LoaderDetail } from "./loader-detail";
import pageStyles from "./loader-page.module.css";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return catalogMeta.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const entry = catalogMeta.find((item) => item.id === id);
  if (!entry) return {};

  const title = `${entry.name} — Copy-Paste React Loader`;
  const description = `${entry.name} (${entry.fileName}): ${entry.use} Zero-dependency React + SVG/CSS loader you copy as a single file.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/loaders/${entry.id}`,
    },
    openGraph: {
      title: `${title} — ${SITE_NAME}`,
      description,
      url: `${SITE_URL}/loaders/${entry.id}`,
      type: "article",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${title} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE_NAME}`,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function LoaderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = catalog.find((item) => item.id === id);
  if (!entry) notFound();

  const Icon = entry.Component;
  const sourceCode = standaloneLoader(entry.fileName);
  const rawUrl = `${SITE_URL}/raw/${entry.fileName}`;
  const curlCommand = `curl -fsSL ${rawUrl} -o ${entry.fileName}`;

  const related = catalog
    .filter((item) => item.category === entry.category && item.id !== entry.id)
    .slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: `${entry.name} React Loader (${entry.fileName})`,
    description: `${entry.use} Zero-dependency copy-paste React + SVG/CSS loader component.`,
    programmingLanguage: "TypeScript",
    runtimePlatform: "React",
    license: "https://opensource.org/licenses/MIT",
    codeRepository: REPO_URL,
    url: `${SITE_URL}/loaders/${entry.id}`,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className={styles.header}>
        <div className={`${styles.shell} ${styles.nav}`}>
          <Link className={styles.wordmark} href="/">
            Just Loaders
          </Link>
          <nav className={styles.navLinks} aria-label="Primary">
            <Link className={styles.navLink} href="/#catalog">
              Loaders
            </Link>
            <Link className={styles.navLink} href="/docs">
              Docs
            </Link>
            <a
              className={styles.navLink}
              href={`/raw/${entry.fileName}`}
            >
              Raw .tsx
            </a>
          </nav>
        </div>
      </header>

      <main className={pageStyles.main}>
        <div className={styles.shell}>
          <nav className={pageStyles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/docs/loaders">Loaders</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{entry.name}</span>
          </nav>

          <div className={pageStyles.intro}>
            <p className={pageStyles.kicker}>
              {entry.category} · Zero dependencies
            </p>
            <h1 className={pageStyles.title}>{entry.name} React Loader</h1>
            <p className={pageStyles.lede}>
              {entry.use} Copy <code>{entry.fileName}</code> straight into your
              React project—no npm install required, with{" "}
              <code>currentColor</code> inheritance and{" "}
              <code>role=&quot;status&quot;</code> accessibility built in.
            </p>
          </div>

          <LoaderDetail
            id={entry.id}
            name={entry.name}
            fileName={entry.fileName}
            sourceCode={sourceCode}
            curlCommand={curlCommand}
            fallbackPreview={<Icon size={64} label={entry.name} />}
          />

          <section
            className={pageStyles.relatedSection}
            aria-labelledby="related-title"
          >
            <h2 id="related-title" className={pageStyles.relatedTitle}>
              More {entry.category} loaders
            </h2>
            <ul className={pageStyles.relatedGrid}>
              {related.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/loaders/${item.id}`}
                    className={pageStyles.relatedCard}
                  >
                    <span className={pageStyles.relatedName}>{item.name}</span>
                    <span className={pageStyles.relatedUse}>{item.use}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.shell} ${styles.footerInner}`}>
          <div>
            <p className={styles.wordmark}>Just Loaders</p>
            <p className={styles.footerLine}>
              {catalog.length} copy-paste React loaders · Zero dependencies · MIT
            </p>
          </div>
          <nav className={styles.footerLinks} aria-label="Footer">
            <Link className={styles.navLink} href="/">
              Gallery
            </Link>
            <Link className={styles.navLink} href="/docs">
              Docs
            </Link>
            <Link className={styles.navLink} href="/docs/api">
              Shared props
            </Link>
            <a className={styles.navLink} href="/llms.txt">
              llms.txt
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
