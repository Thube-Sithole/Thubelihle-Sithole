
import styles from "../Brain.module.css";

function Structure() {
  return (
    <svg
      className={`${styles.layer} ${styles.structure}`}
      viewBox="0 0 600 600"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      {/* Primary computational pathways */}
      <g
        fill="none"
        stroke="#aeb8d0"
        strokeWidth="1.1"
        strokeLinecap="round"
      >
        <path d="M190 250 C220 220 255 218 280 245 C295 261 305 282 325 300" />

        <path d="M280 245 C300 220 312 190 315 165" />

        <path d="M325 300 C345 275 365 250 395 235" />

        <path d="M325 300 C310 325 285 340 260 350" />

        <path d="M325 300 C345 315 365 325 390 325" />
      </g>

      {/* Secondary relationships */}
      <g
        fill="none"
        stroke="#d1d6e0"
        strokeWidth="0.9"
        strokeDasharray="3 5"
      >
        <path d="M190 250 C205 285 210 315 210 340" />

        <path d="M315 165 C340 190 365 205 395 235" />

        <path d="M260 350 C285 375 310 382 335 375" />
      </g>

      {/* Computational reference nodes */}
      <g fill="#6d86e8">
        <circle cx="190" cy="250" r="3" />
        <circle cx="280" cy="245" r="2.5" />
        <circle cx="315" cy="165" r="3" />
        <circle cx="325" cy="300" r="4" />
        <circle cx="395" cy="235" r="3" />
        <circle cx="260" cy="350" r="2.5" />
        <circle cx="390" cy="325" r="2.5" />
      </g>

      {/* Central computational reference */}
      <g
        fill="none"
        stroke="#6d86e8"
        strokeWidth="0.9"
      >
        <circle cx="325" cy="300" r="8" opacity="0.5" />
        <circle cx="325" cy="300" r="13" opacity="0.2" />
      </g>
    </svg>
  );
}

export default Structure;
