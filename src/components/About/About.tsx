import styles from "./About.module.css";
import AboutVisual from "./AboutVisual";

function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.content}>
        <p className={styles.label}>ABOUT</p>

        <h2 className={styles.title}>
          I build at the intersection of medicine,
          engineering, and artificial intelligence.
        </h2>

        <p className={styles.description}>
          My work combines a foundation in medical science,
          engineering, software development, and
          artificial intelligence.
        </p>

        <a href="#projects" className={styles.link}>
          View Selected Work
          <span>→</span>
        </a>
      </div>

      <div className={styles.visual}>
        <AboutVisual />
      </div>
    </section>
  );
}

export default About;