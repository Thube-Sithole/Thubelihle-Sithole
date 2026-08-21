import styles from "./Hero.module.css";
import Brain from "../Brain/Brain";

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.left}>
        <p className={styles.role}>AI ENGINEER</p>

        <h1 className={styles.name}>
          THUBELIHLE
          <br />
          SITHOLE
        </h1>

        <h2 className={styles.tagline}>
          From Anatomy to Algorithms.
          <br />
          From Systems to Intelligence.
        </h2>

        <p className={styles.description}>
          Building intelligent systems at the intersection of
          engineering, medicine, and artificial intelligence.
        </p>

        <a href="#projects" className={styles.button}>
        <span>View Selected Work</span>
        <span>→</span>
        </a>

        <p className={styles.system}>
          MEDICINE <span>/</span> ENGINEERING <span>/</span> INTELLIGENCE
        </p>
      </div>

      <div className={styles.right}>
        <Brain />
      </div>
    </section>
  );
}

export default Hero;