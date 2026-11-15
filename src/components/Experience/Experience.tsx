import styles from "./Experience.module.css";
import ExperienceVisual from "./ExperienceVisual";


function Experience() {
  return (
    <section className={styles.experience} id="experience">
      <p className={styles.label}>EXPERIENCE</p>

      <div className={styles.introduction}>
        <h2 className={styles.heading}>
          Engineering across
          <br />
          medicine, industry,
          <br />
          and financial systems.
        </h2>
      </div>

      <div className={styles.timeline}>

        {/* =====================================================
            PRECISE BONE SMART TECHNOLOGY
            ===================================================== */}

        <article className={styles.role}>
          <div className={styles.meta}>
            <p className={styles.number}>01</p>

            <p className={styles.category}>
              MEDICAL DEVICES
            </p>
          </div>

          <div className={styles.details}>
            <h3>Precise BoneSmart Technology</h3>

            <p className={styles.roleTitle}>
              CAD Medical Designer · Product Specialist
            </p>

            <p className={styles.description}>
              Worked at the intersection of medical imaging, computational
              anatomy and patient-specific engineering. Translated radiological
              data into accurate anatomical models, considering spatial
              geometry, anatomical relationships and clinical requirements
              in the design of surgical solutions.
            </p>

            <div className={styles.tags}>
              <span>3D Slicer</span>
              <span>Mimics</span>
              <span>CAD</span>
              <span>VSP</span>
              <span>Medical Devices</span>
            </div>
          </div>

          <div className={styles.visual}>
            <ExperienceVisual type="precise" />
          </div>
        </article>


        {/* =====================================================
            NMS AFRICA
            ===================================================== */}

        <article className={styles.role}>
          <div className={styles.meta}>
            <p className={styles.number}>02</p>

            <p className={styles.category}>
              INDUSTRIAL ENGINEERING
            </p>
          </div>

          <div className={styles.details}>
            <h3>NMS Africa</h3>

            <p className={styles.roleTitle}>
              Sales &amp; Marketing Specialist
            </p>

            <p className={styles.description}>
              <p className={styles.description}>
                Developed an understanding of industrial crushing and screening
                systems, exploring how mechanical components, material
                characteristics and operating conditions interact to influence
                equipment performance. Connected engineering principles with
                industrial applications and technical product solutions.
</p>
            </p>

            <div className={styles.tags}>
              <span>Mining</span>
              <span>Engineering</span>
              <span>Product Development</span>
              <span>Technical Sales</span>
            </div>
          </div>

          <div className={styles.visual}>
            <ExperienceVisual type="nms" />
          </div>
        </article>


        {/* =====================================================
            LIBERTY
            ===================================================== */}

        <article className={styles.role}>
          <div className={styles.meta}>
            <p className={styles.number}>03</p>

            <p className={styles.category}>
              FINANCIAL SYSTEMS
            </p>
          </div>

          <div className={styles.details}>
            <h3>Liberty</h3>

            <p className={styles.roleTitle}>
              Financial Advisor
            </p>

            <p className={styles.description}>
              Engaged with financial protection, investment and insurance
              products, developing an understanding of how risk, uncertainty,
              financial objectives and individual circumstances interact
              in financial decision-making.
            </p>

            <div className={styles.tags}>
              <span>Investments</span>
              <span>Financial Planning</span>
              <span>Client Advisory</span>
              <span>Sales</span>
            </div>
          </div>

          <div className={styles.visual}>
            <ExperienceVisual type="liberty" />
          </div>
        </article>

      </div>
    </section>
  );
}

export default Experience;