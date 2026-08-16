import styles from "../Brain.module.css";

function Structure() {
  return (
    <svg
      className={`${styles.layer} ${styles.structure}`} 
      viewBox="0 0 600 600"
      width="100%"
      height="100%"
    >
      {/* Nodes */}

      <circle cx="235" cy="215" r="4" fill="#111111" />

      <circle cx="295" cy="305" r="4" fill="#111111" />

      <circle cx="355" cy="220" r="4" fill="#111111" />

      <circle cx="335" cy="395" r="4" fill="#111111" />

      {/* Connections */}

      <line
        x1="235"
        y1="215"
        x2="295"
        y2="305"
        stroke="#BBBBBB"
        strokeWidth="1"
      />

      <line
        x1="295"
        y1="305"
        x2="355"
        y2="220"
        stroke="#BBBBBB"
        strokeWidth="1"
      />

      <line
        x1="295"
        y1="305"
        x2="335"
        y2="395"
        stroke="#BBBBBB"
        strokeWidth="1"
      />
    </svg>
  );
}

export default Structure;