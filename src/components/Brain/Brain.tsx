import styles from "./Brain.module.css";

import Outline from "./layers/Outline";
import Anatomy from "./layers/Anatomy";
import Structure from "./layers/Structure";
import Knowledge from "./layers/Knowledge";

function Brain() {
  return (
    <div className={styles.brain}>
      <Outline />

      <Anatomy />

      <Structure />

      <Knowledge />
    </div>
  );
}

export default Brain;