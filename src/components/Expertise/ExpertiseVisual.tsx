import styles from "./ExpertiseVisual.module.css";

function ExpertiseVisual() {
  return (
    <div className={styles.visual}>
      <div className={styles.grid} />

      <div className={`${styles.node} ${styles.medicine}`}>
        <span>MED</span>
      </div>

      <div className={`${styles.node} ${styles.engineering}`}>
        <span>ENG</span>
      </div>

      <div className={`${styles.node} ${styles.intelligence}`}>
        <span>AI</span>
      </div>

      <div className={styles.connectionOne} />
      <div className={styles.connectionTwo} />
      <div className={styles.connectionThree} />

      <div className={styles.core}>
        <div className={styles.coreDot} />
      </div>

      <div className={styles.coreLabel}>
        <span>ONE SYSTEM</span>
      </div>
    </div>
  );
}

export default ExpertiseVisual;