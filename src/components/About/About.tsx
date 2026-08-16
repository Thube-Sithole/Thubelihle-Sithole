import styles from "./About.module.css";
import AboutVisual from "./AboutVisual";

function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.content}>
        <p className={styles.label}>ABOUT</p>

        <h2 className={styles.title}>
          I build at the intersection of medicine,
          <br />
          engineering, and artificial intelligence.
        </h2>

        <p className={styles.description}>
          My work combines a foundation in medical science with
          engineering, medical imaging, software development, and
          artificial intelligence.
        </p>

        <a href="#projects" className={styles.link}>
          Explore Projects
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