import { useState } from "react";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";
import styles from "./Header.module.css";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          Evals<span> 101</span>
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>

        <nav className={`${styles.nav} ${isOpen ? styles.open : ""}`}>
          <a href="/#path" onClick={closeMenu}>
            The Path
          </a>
          <Link to="/glossary" onClick={closeMenu}>
            Glossary
          </Link>
          <Link to="/signin" className={styles.signIn} onClick={closeMenu}>
            Sign In
          </Link>
        </nav>
      </div>
    </header>
  );
}
