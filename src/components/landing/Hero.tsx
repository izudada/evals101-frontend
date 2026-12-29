import { Button } from "../ui/Button";
import { ProgressCard } from "./ProgressCard";
import styles from "./Hero.module.css";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className={`container ${styles.hero}`}>
      <div>
        <p className={styles.eyebrow}>
          A course in 9 modules · About 64 minutes
        </p>
        <h1 className={styles.title}>
          Learn to tell whether an AI is <em>actually</em> any good.
        </h1>
        <p className={styles.description}>
          Evals are how people test AI systems. This course starts from zero and
          builds one idea at a time, in plain words, with a worked example, a
          short Python snippet you can run and a quiz in every module.
        </p>
        <Button href="/modules/what-is-an-eval">
          Start with module 1 <ArrowRight size={20} />
        </Button>
      </div>

      <ProgressCard completed={0} total={9}></ProgressCard>
    </section>
  );
}
