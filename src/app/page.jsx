import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Aula Página de Detalhes</h1>
      <Link href="/lista" className={styles.button}>
        Ir para a Página de Lista
      </Link>
    </div>
  );
}
