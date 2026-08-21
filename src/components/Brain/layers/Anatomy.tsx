import styles from "../Brain.module.css";

function Anatomy() {
  return (
    <svg
      className={`${styles.layer} ${styles.anatomy}`}
      viewBox="0 0 600 600"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      {/* Outer anatomical contour */}

      <path
        d="
          M205 175
          C170 190 145 225 142 270
          C138 315 155 365 190 405
          C225 445 280 465 335 455
          C390 445 430 410 448 365
          C465 320 458 270 438 230
          C415 185 370 155 320 145
          C275 136 235 150 205 175
        "
        fill="none"
        stroke="#cfcfcf"
        strokeWidth="1.4"
      />

      {/* Anatomical internal contour */}

      <path
        d="
          M205 175
          C235 205 245 235 238 270
          C230 305 210 330 218 365
          C225 395 250 420 280 438
        "
        fill="none"
        stroke="#d9d9d9"
        strokeWidth="1"
      />

      <path
        d="
          M320 145
          C300 185 305 215 325 245
          C345 275 350 300 335 330
          C320 360 325 395 350 430
        "
        fill="none"
        stroke="#d9d9d9"
        strokeWidth="1"
      />

      <path
        d="
          M438 230
          C400 215 365 220 345 245
          C325 270 320 300 335 330
        "
        fill="none"
        stroke="#d9d9d9"
        strokeWidth="1"
      />

      {/* Structural anatomical axis */}

      <path
        d="
          M170 290
          C220 270 275 270 325 285
          C370 298 405 320 448 365
        "
        fill="none"
        stroke="#e1e1e1"
        strokeWidth="0.8"
      />
    </svg>
  );
}

export default Anatomy;