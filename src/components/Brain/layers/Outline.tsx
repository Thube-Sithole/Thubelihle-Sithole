import styles from "../Brain.module.css";

function Outline() {
  return (
<svg className={`${styles.layer} ${styles.outline}`}
    viewBox="0 0 600 600">

  <defs>

    <pattern
      id="grid"
      width="20"
      height="20"
      patternUnits="userSpaceOnUse"
    >
      <path
        d="M20 0 L0 0 0 20"
        fill="none"
        stroke="#efefef"
        strokeWidth="1"
      />
    </pattern>

  </defs>

  <rect
    width="600"
    height="600"
    fill="url(#grid)"
  />

</svg>
  );
}

export default Outline;