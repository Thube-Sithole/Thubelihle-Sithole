
import styles from "./About.module.css";
import AboutVisual from "./AboutVisual";

function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.content}>
        <p className={styles.label}>ABOUT</p>

        <h2 className={styles.title}>
          Understand the system.
          <br />
          Then build the solution.
        </h2>

        <p className={styles.description}>
          I approach complex problems by first understanding
          the systems behind them: their structure, relationships,
          constraints, and behaviour.
        </p>

        <p className={styles.description}>
          My background spans medical science, engineering,
          and computational technologies. I bring these
          perspectives together to develop intelligent systems
          grounded in real-world problems.
        </p>

        <a href="#projects" className={styles.link}>
          Explore Selected Work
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
