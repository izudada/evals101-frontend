import styles from './Header.module.css'

export function Header() {
    return (
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <a href="/" className={styles.logo}>
            Evals<span> 101</span>
          </a>
          <nav className={styles.nav}>
            <a href="#path">The Path</a>
            <a href="/glossary">Glossary</a>
            <a href="/signin" className={styles.signIn}>
              Sign In
            </a>
          </nav>
        </div>
      </header>
    );
}
