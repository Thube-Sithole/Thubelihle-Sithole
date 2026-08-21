import styles from "./AboutVisual.module.css";

function AboutVisual() {
  return (
    <div className={styles.visual}>
      <svg
        viewBox="0 0 500 500"
        className={styles.svg}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="about-grid"
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M25 0 L0 0 0 25"
              fill="none"
              stroke="#eeeeee"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>

        {/* ========================================
            GRID
            ======================================== */}

        <rect
          width="500"
          height="500"
          fill="url(#about-grid)"
        />

        {/* ========================================
            ANATOMICAL SYSTEM
            ======================================== */}

        <path
          className={`${styles.anatomy} ${styles.layer}`}
          d="
            M180 105
            C130 125 105 185 120 245
            C130 300 165 345 220 370
            C275 395 340 380 370 330
            C400 280 390 220 370 175
            C345 120 235 80 180 105
          "
        />

        <path
          className={`${styles.structure} ${styles.layer}`}
          d="M145 190 C210 150 290 150 355 205"
        />

        <path
          className={`${styles.structure} ${styles.layer}`}
          d="M155 270 C220 235 290 250 350 300"
        />

        <path
          className={`${styles.structure} ${styles.layer}`}
          d="M210 125 C190 200 205 285 245 365"
        />

        {/* ========================================
            ENGINEERING NETWORK
            ======================================== */}

        <line
          className={`${styles.connection} ${styles.layer}`}
          x1="165"
          y1="185"
          x2="250"
          y2="225"
        />

        <line
          className={`${styles.connection} ${styles.layer}`}
          x1="250"
          y1="225"
          x2="330"
          y2="180"
        />

        <line
          className={`${styles.connection} ${styles.layer}`}
          x1="250"
          y1="225"
          x2="285"
          y2="315"
        />

        <line
          className={`${styles.connection} ${styles.layer}`}
          x1="285"
          y1="315"
          x2="345"
          y2="300"
        />

        {/* ========================================
            NODES
            ======================================== */}

        <circle
          className={`${styles.node} ${styles.layer}`}
          cx="165"
          cy="185"
          r="4"
        />

        <circle
          className={`${styles.node} ${styles.active} ${styles.layer}`}
          cx="250"
          cy="225"
          r="5"
        />

        <circle
          className={`${styles.node} ${styles.layer}`}
          cx="330"
          cy="180"
          r="4"
        />

        <circle
          className={`${styles.node} ${styles.layer}`}
          cx="285"
          cy="315"
          r="4"
        />

        <circle
          className={`${styles.node} ${styles.layer}`}
          cx="345"
          cy="300"
          r="3"
        />
      </svg>
    </div>
  );
}

export default AboutVisual;