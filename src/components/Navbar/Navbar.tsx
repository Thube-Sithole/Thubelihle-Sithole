import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        <li>
          <a className={styles.navItem} href="#home">
            Home
          </a>
        </li>

        <li>
          <a className={styles.navItem} href="#projects">
            Projects
          </a>
        </li>

        <li>
          <a className={styles.navItem} href="#experience">
            Experience
          </a>
        </li>

        <li>
          <a className={styles.navItem} href="#research">
            Research
          </a>
        </li>

        <li>
          <a className={styles.navItem} href="#contact">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;