import {type ReactNode } from "react";
import styles from './Button.module.css'

interface ButtonProps {
  href: string;
  children: ReactNode;
}

export function Button({ href, children }: ButtonProps) {
  return (
      <a href={href} className={styles.button}>
        {children}
      </a>
  );
}
