import { ButtonDemo } from "./button-demo";
import { catalog } from "./catalog";
import { HeroSpecimen } from "./hero-specimen";
import { LoaderBrowser } from "./loader-browser";
import styles from "./page.module.css";
import { standaloneLoader } from "./standalone";

const REPO_URL = "https://github.com/owaish3301/just-loaders";

const sources = Object.fromEntries(
  catalog.map((item) => [item.id, standaloneLoader(item.fileName)]),
);

export default function Home() {
  return (
    <div>
      <header className={styles.header}>
        <div className={`${styles.shell} ${styles.nav}`}>
          <a className={styles.wordmark} href="#top">
            Just Loaders
          </a>
          <nav className={styles.navLinks} aria-label="Primary">
            <a className={styles.navLink} href="#catalog">
              Loaders
            </a>
            <a className={styles.navLink} href="#use">
              How to use
            </a>
            <a className={styles.navLink} href="#props">
              Props
            </a>
            <a
              className={styles.navLink}
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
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
                Loaders.
                <br />
                Nothing else.
              </h1>
              <p className={styles.subtext}>
                Self-contained React components you copy as a single file.
                Color inherits automatically from surrounding text.
              </p>
              <div className={styles.actions}>
                <a className={styles.cta} href="#catalog">
                  Browse {catalog.length} loaders
                </a>
              </div>
            </div>
            <HeroSpecimen />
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
            <LoaderBrowser sources={sources} />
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
