import styles from "./ExpertiseVisual.module.css";

type ExpertiseVisualProps = {
  activeCertification: string | null;
};

function ExpertiseVisual({
  activeCertification,
}: ExpertiseVisualProps) {
  return (
    <div className={styles.visual}>
      <div className={styles.grid}></div>

      <div className={styles.system}>

        <div
          className={`${styles.node} ${
            activeCertification === "ai" ||
            activeCertification === "ml"
              ? styles.active
              : ""
          }`}
        >
          <span>AI</span>
        </div>

        <div
          className={`${styles.node} ${
            activeCertification === "rag"
              ? styles.active
              : ""
          }`}
        >
          <span>RAG</span>
        </div>

        <div
          className={`${styles.node} ${
            activeCertification === "fullstack"
              ? styles.active
              : ""
          }`}
        >
          <span>API</span>
        </div>

        <div
          className={`${styles.node} ${
            activeCertification === "governance"
              ? styles.active
              : ""
          }`}
        >
          <span>GOV</span>
        </div>

        <div
          className={`${styles.node} ${
            activeCertification === "devops"
              ? styles.active
              : ""
          }`}
        >
          <span>OPS</span>
        </div>

        <div className={styles.core}>
          <span>SYSTEM</span>
        </div>

        <span className={`${styles.line} ${styles.lineOne}`} />
        <span className={`${styles.line} ${styles.lineTwo}`} />
        <span className={`${styles.line} ${styles.lineThree}`} />
        <span className={`${styles.line} ${styles.lineFour}`} />
        <span className={`${styles.line} ${styles.lineFive}`} />

      </div>

      <div className={styles.caption}>
        <span>SOFTWARE</span>
        <span>SYSTEMS</span>
      </div>
    </div>
  );
}

export default ExpertiseVisual;