import styles from "./Hero.module.css";

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <p className={styles.role}>AI Engineer</p>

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
          Building intelligent systems at the intersection of engineering,
          medicine, and artificial intelligence.
        </p>

        <button className={styles.button}>
          Explore Projects →
        </button>
      </div>

      <div className={styles.right}>
        <div className={styles.brainPlaceholder}>
          Brain
        </div>
      </div>
    </section>
  );
}

export default Hero;