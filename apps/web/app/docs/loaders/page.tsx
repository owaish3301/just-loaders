import type { Metadata } from "next";
import { DocsShell } from "../_components/docs-shell";
import { LoaderReference } from "../_components/loader-reference";
import { docsCatalog } from "../_lib/catalog";
import { standaloneLoader } from "../../standalone";
import styles from "../docs.module.css";

export const metadata: Metadata = {
  title: "All Loaders (32)",
  description:
    "Categorized directory of all 32 Just Loaders components with live previews and one-click standalone file copy.",
  alternates: { canonical: "/docs/loaders" },
};

const sources = Object.fromEntries(
  docsCatalog.map((item) => [item.id, standaloneLoader(item.fileName)]),
);

export default function LoadersPage() {
  return (
    <DocsShell>
      <p className={styles.kicker}>Reference · {docsCatalog.length} Components</p>
      <h1 className={styles.pageTitle}>All Loaders</h1>
      <p className={styles.lead}>
        Filter by category or search by name and use case. Click{" "}
        <strong>Copy .tsx</strong> on any card to copy the complete
        self-contained React component.
      </p>

      <LoaderReference sources={sources} />
    </DocsShell>
  );
}
