"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import styles from "../docs.module.css";

const REPO_URL = "https://github.com/owaish3301/just-loaders";

type NavItem = {
  href: string;
  title: string;
  count?: string;
};

const NAV_GROUPS: { group: string; items: NavItem[] }[] = [
  {
    group: "Start",
    items: [{ href: "/docs", title: "Overview & Quick Start" }],
  },
  {
    group: "Guides",
    items: [
      { href: "/docs/styling", title: "Styling & CSS Variables" },
      { href: "/docs/ai-patterns", title: "AI & Agent Patterns" },
      { href: "/docs/accessibility", title: "Accessibility & Contrast" },
    ],
  },
  {
    group: "Reference",
    items: [
      { href: "/docs/api", title: "Shared Props & API" },
      { href: "/docs/loaders", title: "All Loaders", count: "32" },
    ],
  },
];

const FLAT_PAGES = NAV_GROUPS.flatMap((g) => g.items);

export function DocsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const currentIndex = FLAT_PAGES.findIndex((item) => item.href === pathname);
  const prev = currentIndex > 0 ? FLAT_PAGES[currentIndex - 1] : undefined;
  const next =
    currentIndex >= 0 && currentIndex < FLAT_PAGES.length - 1
      ? FLAT_PAGES[currentIndex + 1]
      : undefined;

  return (
    <div>
      <header className={styles.header}>
        <div className={`${styles.shell} ${styles.nav}`}>
          <div className={styles.brandGroup}>
            <Link className={styles.wordmark} href="/">
              Just Loaders
            </Link>
            <Link className={styles.badge} href="/docs">
              Docs
            </Link>
          </div>

          <div className={styles.headerActions}>
            <Link className={styles.headerLink} href="/">
              Gallery
            </Link>
            <a
              className={styles.headerLink}
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={menuOpen}
              aria-controls="docs-sidebar"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div className={`${styles.shell} ${styles.layout}`}>
        <aside
          id="docs-sidebar"
          className={styles.sidebar}
          data-open={menuOpen ? "true" : undefined}
          aria-label="Documentation navigation"
        >
          {NAV_GROUPS.map((group) => (
            <nav key={group.group} className={styles.navGroup}>
              <p className={styles.navGroupTitle}>{group.group}</p>
              {group.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={styles.sideLink}
                    data-active={active ? "true" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.title}</span>
                    {item.count ? (
                      <span className={styles.sideCount}>{item.count}</span>
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          ))}
        </aside>

        <main className={styles.content}>
          {children}

          {prev || next ? (
            <nav className={styles.pager} aria-label="Pagination">
              {prev ? (
                <Link href={prev.href} className={styles.pagerLink}>
                  <span className={styles.pagerDir}>Previous</span>
                  <span className={styles.pagerTitle}>{prev.title}</span>
                </Link>
              ) : (
                <div />
              )}
              {next ? (
                <Link href={next.href} className={styles.pagerLink}>
                  <span className={styles.pagerDir}>Next</span>
                  <span className={styles.pagerTitle}>{next.title}</span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </main>
      </div>
    </div>
  );
}
