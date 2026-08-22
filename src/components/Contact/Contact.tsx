import styles from "./Contact.module.css";

function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <p className={styles.label}>CONTACT</p>

      <h2 className={styles.heading}>
        Let’s build something
        <br />
        meaningful.
      </h2>

      <p className={styles.description}>
        I’m interested in intelligent systems, medical technology,
        engineering, and opportunities where these disciplines intersect.
      </p>

      <div className={styles.links}>
        <a href="mailto:thubelihlensithole@gmail.com">
          Email
        </a>

        <a
          href="https://www.linkedin.com/in/thubelihlesithole"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/Thube-Sithole"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}

export default Contact;