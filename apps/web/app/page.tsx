import type { ReactNode } from "react";
import { Bars } from "@repo/ui/loaders/bars";
import { Dots } from "@repo/ui/loaders/dots";
import { Orbit } from "@repo/ui/loaders/orbit";
import { Pulse } from "@repo/ui/loaders/pulse";
import { Spinner } from "@repo/ui/loaders/spinner";
import styles from "./page.module.css";

const specimens: {
  id: string;
  plate?: string;
  index: string;
  name: string;
  use: string;
  snippet: string;
  graphic: ReactNode;
}[] = [
  {
    id: "spinner",
    plate: styles.spinner,
    index: "01",
    name: "Spinner",
    use: "For a button.",
    snippet: `import { Spinner } from "@repo/ui/loaders/spinner";

<Spinner size={20} />`,
    graphic: <Spinner size={120} label="Loading" />,
  },
  {
    id: "dots",
    plate: styles.dots,
    index: "02",
    name: "Dots",
    use: "For an inline status.",
    snippet: `import { Dots } from "@repo/ui/loaders/dots";

<Dots size={18} label="Saving" />`,
    graphic: <Dots size={64} label="Saving" />,
  },
  {
    id: "bars",
    plate: styles.bars,
    index: "03",
    name: "Bars",
    use: "For a page wait.",
    snippet: `import { Bars } from "@repo/ui/loaders/bars";

<Bars size={32} speed={0.9} />`,
    graphic: <Bars size={56} speed={0.9} label="Loading" />,
  },
  {
    id: "pulse",
    plate: styles.pulse,
    index: "04",
    name: "Pulse",
    use: "For a soft wait.",
    snippet: `import { Pulse } from "@repo/ui/loaders/pulse";

<Pulse size={36} />`,
    graphic: <Pulse size={96} label="Loading" />,
  },
  {
    id: "orbit",
    plate: styles.orbit,
    index: "05",
    name: "Orbit",
    use: "For a pending action.",
    snippet: `import { Orbit } from "@repo/ui/loaders/orbit";

<Orbit size={28} label="Working" />`,
    graphic: <Orbit size={112} label="Working" />,
  },
];

const exampleSnippet = `import { Spinner } from "@repo/ui/loaders/spinner";

export function SaveButton() {
  return (
    <button type="button">
      <Spinner size={16} label="Saving" />
      Saving
    </button>
  );
}`;

const importSnippet = `import { Spinner } from "@repo/ui/loaders/spinner";
import { Dots } from "@repo/ui/loaders/dots";
import { Bars } from "@repo/ui/loaders/bars";
import { Pulse } from "@repo/ui/loaders/pulse";
import { Orbit } from "@repo/ui/loaders/orbit";`;

export default function Home() {
  return (
    <div>
      <header className={styles.header}>
        <div className={`${styles.shell} ${styles.nav}`}>
          <a className={styles.wordmark} href="#top">
            Laoding
          </a>
          <nav aria-label="Primary">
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
                Five React loaders you copy as source. Color follows the text
                around them.
              </p>
              <a className={styles.cta} href="#catalog">
                View loaders
              </a>
            </div>
            <figure className={styles.heroFigure}>
              <Spinner size={200} label="Loading" />
            </figure>
          </div>
        </section>

        <section
          id="catalog"
          className={styles.section}
          aria-labelledby="catalog-title"
        >
          <div className={styles.shell}>
            <h2 id="catalog-title" className={styles.sectionTitle}>
              Five loaders
            </h2>
            <div className={styles.sheet}>
              {specimens.map((item) => (
                <article
                  key={item.id}
                  className={`${styles.specimen ?? ""} ${item.plate ?? ""}`}
                >
                  <p className={styles.index}>{item.index}</p>
                  <div className={styles.stage}>{item.graphic}</div>
                  <div className={styles.meta}>
                    <h3 className={styles.name}>{item.name}</h3>
                    <p className={styles.use}>{item.use}</p>
                  </div>
                  <pre className={styles.code}>
                    <code>{item.snippet}</code>
                  </pre>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.usage} aria-labelledby="usage-title">
          <div className={styles.shell}>
            <h2 id="usage-title" className={styles.sectionTitle}>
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
                    <dd>A number is a unitless multiplier. A string is passed through.</dd>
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

            <p className={styles.note}>
              Copy the file into your app, or import it in this repo. Laoding
              is not an npm package.
            </p>
            <pre className={styles.imports}>
              <code>{importSnippet}</code>
            </pre>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.shell} ${styles.footerInner}`}>
          <p className={styles.wordmark}>Laoding</p>
          <p className={styles.footerLine}>A catalog of five React loaders.</p>
        </div>
      </footer>
    </div>
  );
}
