import styles from "./Footer.module.css";


export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>
          © {year}{" "}
          <a
            href="https://www.linkedin.com/in/izudada"
            target="_blank"
            rel="noreferrer"
          >
            Anthony Udeagbala
          </a>
        </p>
      </div>
    </footer>
  );
}
