import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>laoding-ui</h1>
        <p>The gallery will list loaders.</p>
      </main>
    </div>
  );
}
