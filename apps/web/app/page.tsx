import { Spinner } from "@repo/ui/loaders/spinner";
import { catalog } from "./catalog";
import { LoaderBrowser } from "./loader-browser";
import styles from "./page.module.css";
import { standaloneLoader } from "./standalone";

const sources = Object.fromEntries(
  catalog.map((item) => [item.id, standaloneLoader(item.fileName)]),
);

const exampleSnippet = `import { Spinner } from "./spinner";

export function SaveButton() {
  return (
    <button type="button">
      <Spinner size={16} label="Saving" />
      Saving
    </button>
  );
}`;

export default function Home() {
  return (
    <div>
      <header className={styles.header}>
        <div className={`${styles.shell} ${styles.nav}`}>
          <a className={styles.wordmark} href="#top">
            Just Loaders
          </a>
          <nav className={styles.navLinks} aria-label="Primary">
            <a className={styles.navLink} href="#use">
              How to use
            </a>
            <a className={styles.navLink} href="#catalog">
              View loaders
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <h1 id="hero-title" className={styles.headline}>
                Loaders.
                <br />
                Nothing else.
              </h1>
              <p className={styles.subtext}>
                Paste one component file into your app, then import it from
                that file.
              </p>
              <div className={styles.actions}>
                <a className={styles.cta} href="#catalog">
                  View loaders
                </a>
                <a className={styles.secondary} href="#use">
                  How to use
                </a>
              </div>
            </div>
            <figure className={styles.heroFigure}>
              <Spinner size={112} label="Loading" />
            </figure>
          </div>
        </section>

        <section className={styles.usage} id="use" aria-labelledby="usage-title">
          <div className={styles.shell}>
            <h2 id="usage-title" className={styles.sectionTitle}>
              How to use
            </h2>
            <p className={styles.lede}>
              Pick a loader, test its size, speed, and color in the preview,
              then copy the standalone file straight into your project. Zero
              packages to install.
            </p>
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

        <section className={styles.usage} aria-labelledby="props-title">
          <div className={styles.shell}>
            <h2 id="props-title" className={styles.sectionTitle}>
              Shared props
            </h2>
            <p className={styles.lede}>
              Every loader takes the same props. The default color is
              currentColor, so the graphic follows nearby text.
            </p>
            <div className={styles.props}>
              <div>
                <h3 className={styles.groupTitle}>Appearance</h3>
                <dl className={styles.defs}>
                  <div>
                    <dt>size</dt>
                    <dd>A number is pixels. A string is any CSS length.</dd>
                  </div>
                  <div>
                    <dt>color</dt>
                    <dd>Defaults to currentColor.</dd>
                  </div>
                  <div>
                    <dt>speed</dt>
                    <dd>
                      Playback speed multiplier (e.g. 0.5 for slower, 1.5 for
                      faster).
                    </dd>
                  </div>
                </dl>
              </div>
              <div>
                <h3 className={styles.groupTitle}>Name</h3>
                <dl className={styles.defs}>
                  <div>
                    <dt>label</dt>
                    <dd>Accessible name. Defaults to Loading.</dd>
                  </div>
                  <div>
                    <dt>paused</dt>
                    <dd>Stops the animation when true.</dd>
                  </div>
                </dl>
              </div>
              <div>
                <h3 className={styles.groupTitle}>Pass-through</h3>
                <dl className={styles.defs}>
                  <div>
                    <dt>className</dt>
                    <dd>Added on the root element.</dd>
                  </div>
                  <div>
                    <dt>style</dt>
                    <dd>Applied on the root, after the loader variables.</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className={styles.example}>
              <p className={styles.exampleCaption}>
                The same component, in a button.
              </p>
              <div className={styles.demoButton}>
                <Spinner size={16} label="Saving" />
                Saving
              </div>
              <pre className={styles.code}>
                <code>{exampleSnippet}</code>
              </pre>
            </div>

          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.shell} ${styles.footerInner}`}>
          <p className={styles.wordmark}>Just Loaders</p>
          <p className={styles.footerLine}>
            Paste the component file, then import it.
          </p>
        </div>
      </footer>
    </div>
  );
}
