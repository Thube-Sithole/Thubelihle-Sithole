import styles from "../Brain.module.css";

function Knowledge() {
  return (
    <svg
      className={`${styles.layer} ${styles.knowledge}`}
      viewBox="0 0 600 600"
      width="100%"
      height="100%"
    >
      <circle cx="210" cy="175" r="2" fill="#777777" />

      <circle cx="390" cy="180" r="2" fill="#777777" />

      <circle cx="255" cy="435" r="2" fill="#777777" />

      <circle cx="360" cy="410" r="2" fill="#777777" />
    </svg>
  );
}

export default Knowledge;