import { modules } from "../../data/modules";
import { ModuleRow } from "./ModuleRow";
import styles from "./ModuleSection.module.css";

interface SectionProps {
  id: number;
  title: string;
}

export function ModuleSection({ id, title }: SectionProps) {
  const partModules = modules.filter((module) => module.part === id);

  return (
    <section className={styles.section}>
      <p className={styles.heading}>
        Part {id} · {title}
      </p>
      {partModules.map((module) => (
        <ModuleRow
          key={module.id}
          id={module.id}
          title={module.title}
          summary={module.summary}
          minute={module.minutes}
          slug={module.slug}
        />
      ))}
    </section>
  );
}
