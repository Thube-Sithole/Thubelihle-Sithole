import styles from "./Research.module.css";

function Research() {
  return (
    <section className={styles.research}>
      <p className={styles.label}>RESEARCH</p>

      <h2 className={styles.heading}>
        Questions I am exploring
        <br />
        through science and computation.
      </h2>

      <div className={styles.list}>

        {/* 01 */}
        <article className={styles.researchItem}>
          <p className={styles.number}>01</p>

          <div className={styles.info}>
            <h3 className={styles.title}>
              Medical Imaging & AI
            </h3>

            <p className={styles.description}>
              Exploring how machine learning can extract
              clinically meaningful information from medical
              imaging data.
            </p>
          </div>

          <p className={styles.meta}>
            Medical AI
          </p>
        </article>


        {/* 02 */}
        <article className={styles.researchItem}>
          <p className={styles.number}>02</p>

          <div className={styles.info}>
            <h3 className={styles.title}>
              Computational Anatomy
            </h3>

            <p className={styles.description}>
              Investigating the relationship between anatomical
              structure, imaging, geometry, and digital models.
            </p>
          </div>

          <p className={styles.meta}>
            Anatomy
          </p>
        </article>


        {/* 03 */}
        <article className={styles.researchItem}>
          <p className={styles.number}>03</p>

          <div className={styles.info}>
            <h3 className={styles.title}>
              Intelligent Systems
            </h3>

            <p className={styles.description}>
              Exploring how data, algorithms, and software can
              be combined to build useful technical systems.
            </p>
          </div>

          <p className={styles.meta}>
            AI / Systems
          </p>
        </article>


        {/* 04 */}
        <article className={styles.researchItem}>
          <p className={styles.number}>04</p>

          <div className={styles.info}>
            <h3 className={styles.title}>
              Scientific Computing
            </h3>

            <p className={styles.description}>
              Applying computational thinking to problems
              across medicine, engineering, and science.
            </p>
          </div>

          <p className={styles.meta}>
            Computing
          </p>
        </article>

      </div>
    </section>
  );
}

export default Research;