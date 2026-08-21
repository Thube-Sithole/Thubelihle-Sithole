import { useState } from "react";
import styles from "./Expertise.module.css";
import ExpertiseVisual from "./ExpertiseVisual";

function Expertise() {
  const [activeDiscipline, setActiveDiscipline] = useState<string | null>(null);

  return (
    <section className={styles.expertise}>
      <p className={styles.label}>EXPERTISE</p>

      <div className={styles.introduction}>
        <div>
          <h2 className={styles.heading}>
            Three disciplines.
            <br />
            One engineering approach.
          </h2>
        </div>

        <ExpertiseVisual activeDiscipline={activeDiscipline}
         onActivate={setActiveDiscipline}
         />
      </div>

      <div className={styles.grid}>
        <article
          className={`${styles.item} ${
            activeDiscipline === "medicine" ? styles.activeItem : ""
          }`}
          onMouseEnter={() => setActiveDiscipline("medicine")}
          onMouseLeave={() => setActiveDiscipline(null)}
        >
          <p className={styles.number}>01</p>

          <h3 className={styles.title}>Medicine</h3>

          <p className={styles.description}>
            Anatomy · Medical Imaging · Clinical Workflows
          </p>
        </article>

        <article
          className={`${styles.item} ${
            activeDiscipline === "engineering" ? styles.activeItem : ""
          }`}
          onMouseEnter={() => setActiveDiscipline("engineering")}
          onMouseLeave={() => setActiveDiscipline(null)}
        >
          <p className={styles.number}>02</p>

          <h3 className={styles.title}>Engineering</h3>

          <p className={styles.description}>
            Systems · CAD · Medical Devices · Software
          </p>
        </article>

        <article
          className={`${styles.item} ${
            activeDiscipline === "intelligence" ? styles.activeItem : ""
          }`}
          onMouseEnter={() => setActiveDiscipline("intelligence")}
          onMouseLeave={() => setActiveDiscipline(null)}
        >
          <p className={styles.number}>03</p>

          <h3 className={styles.title}>Intelligence</h3>

          <p className={styles.description}>
            Artificial Intelligence · Machine Learning · Data · Algorithms
          </p>
        </article>
      </div>
    </section>
  );
}

export default Expertise;