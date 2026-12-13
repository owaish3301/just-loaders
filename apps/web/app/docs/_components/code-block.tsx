import { CopyButton } from "./copy-button";
import styles from "../docs.module.css";

export function CodeBlock({
  title,
  code,
}: {
  title: string;
  code: string;
}) {
  return (
    <div className={styles.codeBox}>
      <div className={styles.codeHead}>
        <span className={styles.codeLabel}>{title}</span>
        <CopyButton code={code} label={title} />
      </div>
      <pre className={styles.codePre}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
