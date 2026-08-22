import styles from "./Projects.module.css";

function Projects() {
  return (
    <section className={styles.projects} id="projects">
      <p className={styles.label}>PROJECTS</p>

      <div className={styles.introduction}>
        <div>
          <h2 className={styles.heading}>
            Systems built to
            <br />
            solve real problems.
          </h2>

          <p className={styles.description}>
            Selected work across medical imaging, artificial intelligence,
            software engineering, and computational systems.
          </p>
        </div>
      </div>

      <div className={styles.projectList}>

        {/* =====================================================
            PROJECT 01
            ===================================================== */}

        <article className={styles.project}>
          <div className={styles.meta}>
            <span>01</span>
            <span>MEDICAL AI</span>
          </div>

          <div className={styles.content}>
            <div>
              <h3 className={styles.title}>
                MedVision AI
              </h3>

              <p className={styles.text}>
                A surgical planning platform exploring how medical imaging,
                artificial intelligence, and software systems can work
                together to transform radiological data into clinically
                useful insights.
              </p>

              <div className={styles.tags}>
                <span>Python</span>
                <span>PyTorch</span>
                <span>Computer Vision</span>
                <span>Machine Learning</span>
                <span>DICOM</span>
                <span>FastAPI</span>
                <span>React</span>
                <span>Medical Imaging</span>
              </div>
            </div>

            <a
              href="https://github.com/Thube-Sithole/MedVision-AI"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              View Project <span>↗</span>
            </a>
          </div>

          <div className={styles.visual}>
            <div className={styles.visualGrid}></div>

            <div className={styles.scan}>
              <div className={styles.scanOuter}></div>
              <div className={styles.scanInner}></div>

              <div className={styles.scanAxisHorizontal}></div>
              <div className={styles.scanAxisVertical}></div>

              <div className={styles.scanLine}></div>

              <div className={styles.scanPoint}></div>
              <div className={styles.scanPulse}></div>
            </div>

            <div className={styles.scanLabel}>
              <span>CT / DICOM</span>
              <span>ANALYSIS</span>
            </div>

            <p>MEDICAL IMAGING / AI</p>
          </div>
        </article>


        {/* =====================================================
            PROJECT 02
            ===================================================== */}

        <article className={styles.project}>
          <div className={styles.meta}>
            <span>02</span>
            <span>COMPUTATIONAL SYSTEMS</span>
          </div>

          <div className={styles.content}>
            <div>
              <h3 className={styles.title}>
                Computational Anatomy
              </h3>

              <p className={styles.text}>
                Exploring anatomy through medical imaging, segmentation,
                geometry, mesh processing, and computational models to
                understand how biological structures can be represented
                and analyzed computationally.
              </p>

              <div className={styles.tags}>
                <span>Python</span>
                <span>3D Slicer</span>
                <span>DICOM</span>
                <span>Segmentation</span>
                <span>Mesh Processing</span>
                <span>FEA</span>
                <span>Numerical Methods</span>
                <span>Biomechanics</span>
              </div>
            </div>

            <a
              href="#"
              className={styles.link}
            >
              Explore <span>↗</span>
            </a>
          </div>

          <div className={styles.visual}>
            <div className={styles.visualGrid}></div>

            <div className={styles.meshVisual}>
              <div className={styles.meshShape}></div>

              <div className={styles.meshLines}>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className={styles.meshNodes}>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>
            </div>

            <div className={styles.meshLabel}>
              <span>SEGMENTATION</span>
              <span>GEOMETRY</span>
            </div>

            <p>ANATOMY / GEOMETRY</p>
          </div>
        </article>


        {/* =====================================================
            PROJECT 03
            ===================================================== */}

        <article className={styles.project}>
          <div className={styles.meta}>
            <span>03</span>
            <span>INTELLIGENT SYSTEMS</span>
          </div>

          <div className={styles.content}>
            <div>
              <h3 className={styles.title}>
                Machine Learning Systems
              </h3>

              <p className={styles.text}>
                Experiments and implementations exploring machine learning,
                computer vision, data pipelines, and the engineering required
                to turn models into usable systems.
              </p>

              <div className={styles.tags}>
                <span>Python</span>
                <span>PyTorch</span>
                <span>Computer Vision</span>
                <span>Machine Learning</span>
              </div>
            </div>

            <a
              href="#"
              className={styles.link}
            >
              Explore <span>↗</span>
            </a>
          </div>

          <div className={styles.visual}>
            <div className={styles.visualGrid}></div>

            <div className={styles.networkVisual}>

              {/* NETWORK CONNECTIONS */}
              <div className={styles.networkConnections}>
                <span
                  className={`${styles.connection} ${styles.c1}`}
                ></span>

                <span
                  className={`${styles.connection} ${styles.c2}`}
                ></span>

                <span
                  className={`${styles.connection} ${styles.c3}`}
                ></span>

                <span
                  className={`${styles.connection} ${styles.c4}`}
                ></span>

                <span
                  className={`${styles.connection} ${styles.c5}`}
                ></span>

                <span
                  className={`${styles.connection} ${styles.c6}`}
                ></span>
              </div>


              {/* INPUT LAYER */}
              <div
                className={`${styles.networkLayer} ${styles.layerInput}`}
              >
                <i></i>
                <i></i>
                <i></i>
              </div>


              {/* HIDDEN LAYER */}
              <div
                className={`${styles.networkLayer} ${styles.layerHidden}`}
              >
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>


              {/* OUTPUT LAYER */}
              <div
                className={`${styles.networkLayer} ${styles.layerOutput}`}
              >
                <i></i>
                <i></i>
              </div>


              {/* INFERENCE SIGNAL */}
              <div className={styles.inferencePulse}></div>

            </div>


            {/* NETWORK LABEL */}
            <div className={styles.networkLabel}>
              <span>MODEL</span>
              <span>INFERENCE</span>
            </div>

            <p>DATA / ALGORITHMS</p>
          </div>
        </article>

      </div>
    </section>
  );
}

export default Projects;