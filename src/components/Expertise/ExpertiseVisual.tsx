import styles from "./ExpertiseVisual.module.css";

type Discipline =
  | "medicine"
  | "engineering"
  | "intelligence"
  | null;

interface ExpertiseVisualProps {
  activeDiscipline: Discipline;
  onActivate: (discipline: Discipline) => void;
}

function ExpertiseVisual({
  activeDiscipline,
  onActivate,
}: ExpertiseVisualProps) {
  return (
    <div
      className={`${styles.visual} ${
        activeDiscipline
          ? styles[`active-${activeDiscipline}`]
          : ""
      }`}
      onMouseLeave={() => onActivate(null)}
    >
      {/* Grid */}

      <div className={styles.grid} />

      {/* Connections */}

      <div className={styles.connectionOne} />
      <div className={styles.connectionTwo} />
      <div className={styles.connectionThree} />

      {/* Medicine */}

      <button
        type="button"
        className={`${styles.node} ${styles.medicine} ${
          activeDiscipline === "medicine"
            ? styles.activeNode
            : ""
        }`}
        onMouseEnter={() => onActivate("medicine")}
      >
        MED
      </button>

      {/* Engineering */}

      <button
        type="button"
        className={`${styles.node} ${styles.engineering} ${
          activeDiscipline === "engineering"
            ? styles.activeNode
            : ""
        }`}
        onMouseEnter={() => onActivate("engineering")}
      >
        ENG
      </button>

      {/* Intelligence */}

      <button
        type="button"
        className={`${styles.node} ${styles.intelligence} ${
          activeDiscipline === "intelligence"
            ? styles.activeNode
            : ""
        }`}
        onMouseEnter={() => onActivate("intelligence")}
      >
        AI
      </button>

      {/* Central system */}

      <div className={styles.core}>
        <div className={styles.coreDot} />
      </div>

      <p className={styles.coreLabel}>
        ONE SYSTEM
      </p>
    </div>
  );
}

export default ExpertiseVisual;