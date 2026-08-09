import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        <li className={styles.navItem}>Home</li>
        <li className={styles.navItem}>Projects</li>
        <li className={styles.navItem}>Experience</li>
        <li className={styles.navItem}>Research</li>
        <li className={styles.navItem}>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;