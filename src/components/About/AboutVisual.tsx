
import styles from "./AboutVisual.module.css";

function AboutVisual() {
  return (
    <div className={styles.visual}>
      <svg
        viewBox="0 0 600 600"
        className={styles.svg}
        role="img"
        aria-label="Systems model connecting medicine, engineering, computation and scientific thinking"
      >
        <defs>
          <pattern
            id="aboutGrid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 0 L0 0 0 24"
              fill="none"
              stroke="#eeeeee"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>

        <rect width="600" height="600" fill="url(#aboutGrid)" />

        {/* SYSTEM BOUNDARIES */}

        <circle
          cx="300"
          cy="290"
          r="180"
          fill="none"
          stroke="#c9cdd1"
          strokeWidth="1.3"
        />

        <circle
          cx="300"
          cy="290"
          r="145"
          fill="none"
          stroke="#e1e1e1"
          strokeWidth="1"
          strokeDasharray="3 6"
        />

        {/* DOMAIN CONNECTIONS */}

        <g
          fill="none"
          stroke="#bfc3c8"
          strokeWidth="1.4"
        >
          <path d="M300 290 L175 185" />
          <path d="M300 290 L425 185" />
          <path d="M300 290 L175 395" />
          <path d="M300 290 L425 395" />

          <path d="M175 185 Q300 105 425 185" />
          <path d="M175 395 Q300 475 425 395" />
        </g>

        {/* CENTRAL SYSTEM */}

        <circle
          cx="300"
          cy="290"
          r="65"
          fill="#ffffff"
          stroke="#bfc3c8"
          strokeWidth="1.5"
        />

        <circle
          cx="300"
          cy="290"
          r="49"
          fill="none"
          stroke="#e1e1e1"
          strokeWidth="1"
        />

        <circle
          cx="300"
          cy="290"
          r="5"
          fill="#6d86e8"
        />

        <text
          x="300"
          y="370"
          textAnchor="middle"
          fill="#777777"
          fontSize="10"
          letterSpacing="2"
        >
          SYSTEMS
        </text>

        {/* DOMAIN NODES */}

        <g
          fill="#ffffff"
          stroke="#c9cdd1"
          strokeWidth="1.5"
        >
          <circle cx="175" cy="185" r="25" />
          <circle cx="425" cy="185" r="25" />
          <circle cx="175" cy="395" r="25" />
          <circle cx="425" cy="395" r="25" />
        </g>

        {/* DOMAIN POINTS */}

        <g fill="#6d86e8">
          <circle cx="175" cy="185" r="4" />
          <circle cx="425" cy="185" r="4" />
          <circle cx="175" cy="395" r="4" />
          <circle cx="425" cy="395" r="4" />
        </g>

        {/* DOMAIN LABELS */}

        <g
          fill="#777777"
          fontSize="10"
          fontWeight="500"
          letterSpacing="2"
          textAnchor="middle"
        >
          <text x="175" y="135">MEDICINE</text>
          <text x="425" y="135">ENGINEERING</text>
          <text x="175" y="455">SCIENCE</text>
          <text x="425" y="455">COMPUTATION</text>
        </g>

        {/* REFERENCE MARKERS */}

        <g fill="#c9cdd1">
          <circle cx="300" cy="85" r="2" />
          <circle cx="300" cy="495" r="2" />
          <circle cx="85" cy="290" r="2" />
          <circle cx="515" cy="290" r="2" />
        </g>

        <text
          x="30"
          y="560"
          fill="#999999"
          fontSize="9"
          letterSpacing="2"
        >
          UNDERSTANDING / RELATIONSHIPS / SYSTEMS
        </text>
      </svg>
    </div>
  );
}

export default AboutVisual;
