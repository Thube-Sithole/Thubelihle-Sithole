
import styles from "../Brain.module.css";

function Knowledge() {
  return (
    <svg
      className={`${styles.layer} ${styles.knowledge}`}
      viewBox="0 0 600 600"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      {/* Anatomical reference points */}
      <g fill="#777">
        <circle cx="190" cy="225" r="2" />
        <circle cx="385" cy="235" r="2" />
        <circle cx="315" cy="310" r="2" />
        <circle cx="340" cy="405" r="2" />
      </g>

      {/* Fine measurement guides */}
      <g
        fill="none"
        stroke="#d5d8de"
        strokeWidth="0.8"
      >
        <path d="M190 225 L155 190" />
        <path d="M385 235 L430 205" />
        <path d="M340 405 L380 435" />

        <path d="M155 190 L135 190" />
        <path d="M430 205 L450 205" />
        <path d="M380 435 L400 435" />
      </g>

      {/* Geometric reference markers */}
      <g
        fill="none"
        stroke="#6d86e8"
        strokeWidth="1"
      >
        <circle cx="190" cy="225" r="5" opacity="0.5" />
        <circle cx="385" cy="235" r="5" opacity="0.5" />
        <circle cx="315" cy="310" r="6" opacity="0.5" />
      </g>

      {/* Coordinate reference */}
      <g
        fill="none"
        stroke="#c8cbd1"
        strokeWidth="0.8"
      >
        <path d="M300 115 V130" />
        <path d="M292 122 H308" />

        <path d="M300 455 V470" />
        <path d="M292 462 H308" />
      </g>

      {/* Reference points outside the main structure */}
      <g fill="#999">
        <circle cx="210" cy="435" r="1.5" />
        <circle cx="405" cy="390" r="1.5" />
        <circle cx="245" cy="145" r="1.5" />
      </g>
    </svg>
  );
}

export default Knowledge;
