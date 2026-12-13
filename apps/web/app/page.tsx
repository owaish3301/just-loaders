import Link from "next/link";
import { ButtonDemo } from "./button-demo";
import { catalog } from "./catalog";
import { HeroSpecimen } from "./hero-specimen";
import { LoaderBrowser } from "./loader-browser";
import styles from "./page.module.css";
import { REPO_URL, SITE_NAME, SITE_URL } from "./site";
import { standaloneLoader } from "./standalone";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        "32 zero-dependency React + SVG/CSS loading spinners and AI agent indicators you copy as a single .tsx file.",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      softwareVersion: "1.0",
      isAccessibleForFree: true,
      url: SITE_URL,
      codeRepository: REPO_URL,
      license: "https://opensource.org/licenses/MIT",
      programmingLanguage: ["TypeScript", "React", "SVG", "CSS"],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "Copy-paste React loading components distributed as standalone .tsx files with zero runtime dependencies and automatic currentColor inheritance.",
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#loaders`,
      name: "Just Loaders Component Catalog",
      numberOfItems: catalog.length,
      itemListElement: catalog.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: `${SITE_URL}/loaders/${item.id}`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I install Just Loaders in React?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You do not install an npm package. Pick any loader, copy its standalone .tsx file (or download/curl it from /raw/<name>.tsx) into your React project, and import it directly.",
          },
        },
        {
          "@type": "Question",
          name: "Does Just Loaders work with React 18, React 19, and Tailwind CSS?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Every loader renders scoped CSS directly in JSX (deduplicated automatically in React 19 via href/precedence) and defaults color to currentColor so Tailwind text-* classes work out of the box.",
          },
        },
        {
          "@type": "Question",
          name: "Are Just Loaders components accessible?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Every loader wraps its SVG/CSS graphic in a role=\"status\" container with a visually hidden label prop, hides the decorative graphic with aria-hidden=\"true\", and respects prefers-reduced-motion: reduce.",
          },
        },
      ],
    },
  ],
};

const initialSource = {
  id: "spinner",
  code: standaloneLoader("spinner.tsx"),
};

const HERO_IDS = new Set(["spinner", "dollar", "comet", "synapse"]);

const heroPreviews = Object.fromEntries(
  catalog
    .filter((item) => HERO_IDS.has(item.id))
    .map((item) => {
      const Icon = item.Component;
      return [item.id, <Icon key={item.id} size={40} label={item.name} />];
    }),
);

const tilePreviews = Object.fromEntries(
  catalog.map((item) => {
    const Icon = item.Component;
    return [item.id, <Icon key={item.id} size={36} label={item.name} />];
  }),
);

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.475 2 2 6.475 2 12a9.99 9.99 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.013-.663.788-.012 1.35.725 1.538 1.025.9 1.512 2.337 1.087 2.912.825.088-.65.35-1.088.638-1.338-2.225-.25-4.55-1.112-4.55-4.937 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.3 9.3 0 0 1 2.5-.338c.85 0 1.7.113 2.5.338 1.912-1.3 2.75-1.026 2.75-1.026.55 1.375.2 2.4.1 2.65.637.7 1.025 1.588 1.025 2.688 0 3.837-2.338 4.687-4.563 4.937.363.313.675.913.675 1.85 0 1.338-.012 2.413-.012 2.75 0 .263.187.575.687.475A10.01 10.01 0 0 0 22 12c0-5.525-4.475-10-10-10Z" />
    </svg>
  );
}

function StarIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export default function Home() {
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
          <a className={styles.wordmark} href="#top">
            Just Loaders
          </a>
          <nav className={styles.navLinks} aria-label="Primary">
            <a className={styles.navLink} href="#catalog">
              Loaders
            </a>
            <a className={`${styles.navLink} ${styles.navHideMobile}`} href="#use">
              How to use
            </a>
            <Link className={styles.navLink} href="/docs">
              Docs
            </Link>
            <a
              className={styles.navStar}
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              title="GitHub repository"
            >
              <GitHubIcon size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.heroKicker}>
                {catalog.length} React + SVG loaders · Zero dependencies
              </p>
              <h1 id="hero-title" className={styles.headline}>
                Copy-paste React loaders.
                <br />
                <span className={styles.headlineMuted}>No npm install.</span>
              </h1>
              <p className={styles.subtext}>
                Pick any loader, copy its standalone <code>.tsx</code> file into
                your project, and import it.
              </p>
              <div className={styles.actions}>
                <a className={styles.cta} href="#catalog">
                  Browse all {catalog.length} loaders
                </a>
                <a
                  className={styles.starButton}
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitHubIcon size={16} />
                  <span>Star on GitHub</span>
                  <StarIcon size={14} />
                </a>
              </div>
            </div>
            <HeroSpecimen previews={heroPreviews} />
          </div>
        </section>

        <section
          id="catalog"
          className={styles.section}
          aria-labelledby="catalog-title"
        >
          <div className={styles.shell}>
            <h2 id="catalog-title" className={styles.sectionTitle}>
              Loaders
            </h2>
            <LoaderBrowser
              initialSource={initialSource}
              tilePreviews={tilePreviews}
            />
          </div>
        </section>

        <section className={styles.usage} id="use" aria-labelledby="usage-title">
          <div className={styles.shell}>
            <h2 id="usage-title" className={styles.sectionTitle}>
              How to use
            </h2>
            <ol className={styles.stepsGrid}>
              <li className={styles.stepCard}>
                <span className={styles.stepNum}>01</span>
                <h3 className={styles.stepTitle}>Pick &amp; preview</h3>
                <p className={styles.stepText}>
                  Choose a loader and test size, speed, color, and light or dark
                  backgrounds right in the inspector.
                </p>
              </li>
              <li className={styles.stepCard}>
                <span className={styles.stepNum}>02</span>
                <h3 className={styles.stepTitle}>Copy one file</h3>
                <p className={styles.stepText}>
                  Copy the standalone <code>.tsx</code> file into your project.
                  Animation CSS, props, and accessible markup come bundled.
                </p>
              </li>
              <li className={styles.stepCard}>
                <span className={styles.stepNum}>03</span>
                <h3 className={styles.stepTitle}>Import &amp; ship</h3>
                <p className={styles.stepText}>
                  Works with Tailwind (<code>className=&quot;text-blue-600&quot;</code>),
                  CSS modules, or plain CSS—color inherits automatically.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section
          id="props"
          className={`${styles.usage} ${styles.propsSection}`}
          aria-labelledby="props-title"
        >
          <div className={styles.shell}>
            <h2 id="props-title" className={styles.sectionTitle}>
              Shared props
            </h2>
            <p className={styles.lede}>
              Every loader shares the exact same API. Color defaults to
              currentColor, so it inherits automatically from surrounding text.
            </p>
            <div className={styles.props}>
              <div className={styles.propGroup}>
                <h3 className={styles.groupTitle}>Appearance</h3>
                <dl className={styles.defs}>
                  <div className={styles.defRow}>
                    <dt>
                      size <span className={styles.propType}>number | string</span>
                    </dt>
                    <dd>
                      A number is pixels. A string is any CSS length. Defaults
                      to <code>1em</code>.
                    </dd>
                  </div>
                  <div className={styles.defRow}>
                    <dt>
                      color <span className={styles.propType}>string</span>
                    </dt>
                    <dd>
                      Written to <code>--loader-color</code>. Defaults to{" "}
                      <code>currentColor</code>.
                    </dd>
                  </div>
                  <div className={styles.defRow}>
                    <dt>
                      speed <span className={styles.propType}>number | string</span>
                    </dt>
                    <dd>
                      Playback speed multiplier (e.g. <code>0.5</code> slower,{" "}
                      <code>1.5</code> faster).
                    </dd>
                  </div>
                </dl>
              </div>
              <div className={styles.propGroup}>
                <h3 className={styles.groupTitle}>State &amp; Accessibility</h3>
                <dl className={styles.defs}>
                  <div className={styles.defRow}>
                    <dt>
                      label <span className={styles.propType}>string</span>
                    </dt>
                    <dd>
                      Visually hidden status text. Defaults to{" "}
                      <code>&quot;Loading&quot;</code>.
                    </dd>
                  </div>
                  <div className={styles.defRow}>
                    <dt>
                      paused <span className={styles.propType}>boolean</span>
                    </dt>
                    <dd>Pauses animations when true.</dd>
                  </div>
                </dl>
              </div>
              <div className={styles.propGroup}>
                <h3 className={styles.groupTitle}>Pass-through</h3>
                <dl className={styles.defs}>
                  <div className={styles.defRow}>
                    <dt>
                      className <span className={styles.propType}>string</span>
                    </dt>
                    <dd>Forwarded onto the root status element.</dd>
                  </div>
                  <div className={styles.defRow}>
                    <dt>
                      style <span className={styles.propType}>CSSProperties</span>
                    </dt>
                    <dd>Applied on the root after the loader CSS variables.</dd>
                  </div>
                </dl>
              </div>
            </div>

            <ButtonDemo />
          </div>
        </section>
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
            <a className={styles.navLink} href="#catalog">
              Loaders
            </a>
            <a className={styles.navLink} href="#props">
              Shared props
            </a>
            <Link className={styles.navLink} href="/docs">
              Docs
            </Link>
            <a className={styles.navLink} href="/llms.txt">
              llms.txt
            </a>
            <a
              className={styles.navLink}
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a className={styles.navLink} href="#top">
              Back to top
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
