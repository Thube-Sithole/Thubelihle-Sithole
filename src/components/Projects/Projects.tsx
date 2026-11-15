
import styles from "./Projects.module.css";

type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  status?: string;
  visual: "medvision" | "research" | "insight" | "edgelink";
};

const projects: Project[] = [
  {
    number: "01",
    category: "MEDICAL AI",
    title: "MedVision AI",
    description:
      "A cloud-based medical imaging and surgical planning platform designed to transform radiological data into clinically useful insights. The system brings together DICOM workflows, 3D models and structured surgical planning.",
    tags: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "SQLAlchemy",
      "DICOM",
      "Medical Imaging",
    ],
    href: "https://github.com/Thube-Sithole/MedVision-AI",
    linkLabel: "View Project",
    visual: "medvision",
  },
  {
    number: "02",
    category: "AI RESEARCH SYSTEMS",
    title: "Research Intelligence Platform",
    description:
      "A modular AI research system designed to investigate complex questions through evidence retrieval, source analysis, critical evaluation and synthesis. Specialist research modules support different technical and scientific domains.",
    tags: [
      "Python",
      "LangGraph",
      "LangChain",
      "LLM Orchestration",
      "RAG",
      "Evidence Retrieval",
      "AI Agents",
    ],
    status: "IN DEVELOPMENT",
    visual: "research",
  },
  {
    number: "03",
    category: "SYSTEMIC RISK INTELLIGENCE",
    title: "InSight",
    description:
      "A research-driven platform concept exploring how interconnected systems behave under uncertainty. Its proposed architecture combines quantitative risk modelling, artificial intelligence, systems thinking, systems engineering and complexity science.",
    tags: [
      "Python",
      "Systems Modelling",
      "Risk Analytics",
      "Graph Theory",
      "Simulation",
      "Artificial Intelligence",
      "Complexity Science",
    ],
    status: "RESEARCH & DEVELOPMENT",
    visual: "insight",
  },
  {
    number: "04",
    category: "INDUSTRIAL IOT",
    title: "EdgeLink",
    description:
      "An industrial IoT prototype demonstrating communication between simulated equipment, MQTT messaging infrastructure and a FastAPI backend. The initial pipeline supports telemetry publishing, ingestion and retrieval.",
    tags: [
      "Python",
      "FastAPI",
      "MQTT",
      "Mosquitto",
      "Paho-MQTT",
      "Docker",
      "Pydantic",
    ],
    href: "https://github.com/Thube-Sithole/EdgeLink",
    linkLabel: "View Project",
    visual: "edgelink",
  },
];

function ProjectVisual({ type }: { type: Project["visual"] }) {
  return (
    <div className={styles.visual} aria-hidden="true">
      <div className={styles.visualGrid} />

      {type === "medvision" && (
        <div className={styles.scan}>
          <div className={styles.scanOuter} />
          <div className={styles.scanInner} />
          <div className={styles.scanAxisHorizontal} />
          <div className={styles.scanAxisVertical} />
          <div className={styles.scanLine} />
          <div className={styles.scanPoint} />
          <div className={styles.scanPulse} />
        </div>
      )}

      {type === "research" && (
        <div className={styles.networkVisual}>
          <div className={styles.networkConnections}>
            <span className={`${styles.connection} ${styles.c1}`} />
            <span className={`${styles.connection} ${styles.c2}`} />
            <span className={`${styles.connection} ${styles.c3}`} />
            <span className={`${styles.connection} ${styles.c4}`} />
            <span className={`${styles.connection} ${styles.c5}`} />
            <span className={`${styles.connection} ${styles.c6}`} />
          </div>

          <div className={`${styles.networkLayer} ${styles.layerInput}`}>
            <i /><i /><i />
          </div>
          <div className={`${styles.networkLayer} ${styles.layerHidden}`}>
            <i /><i /><i /><i />
          </div>
          <div className={`${styles.networkLayer} ${styles.layerOutput}`}>
            <i /><i />
          </div>
          <div className={styles.inferencePulse} />
        </div>
      )}

      {type === "insight" && (
        <div className={styles.meshVisual}>
          <div className={styles.meshShape} />
          <div className={styles.meshLines}>
            <span /><span /><span />
            <span /><span /><span />
          </div>
          <div className={styles.meshNodes}>
            <i /><i /><i /><i /><i />
          </div>
        </div>
      )}

      {type === "edgelink" && (
        <div className={styles.edgePipeline}>
          <div className={styles.edgeNode}>
            <i />
            <span>EQUIPMENT</span>
            <small>SENSOR DATA</small>
          </div>

          <div className={styles.edgeConnection}>
            <span />
          </div>

          <div className={styles.edgeNode}>
            <i />
            <span>MQTT</span>
            <small>BROKER</small>
          </div>

          <div className={styles.edgeConnection}>
            <span />
          </div>

          <div className={styles.edgeNode}>
            <i />
            <span>API</span>
            <small>TELEMETRY</small>
          </div>
        </div>
      )}

      <div className={styles.visualLabel}>
        {type === "medvision" && "DICOM / MEDICAL IMAGING"}
        {type === "research" && "RETRIEVAL / ANALYSIS / SYNTHESIS"}
        {type === "insight" && "SYSTEMS / RISK / COMPLEXITY"}
        {type === "edgelink" && "INDUSTRIAL DATA / COMMUNICATION"}
      </div>
    </div>
  );
}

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
            software engineering and computational systems.
          </p>
        </div>
      </div>

      <div className={styles.projectList}>
        {projects.map((project) => (
          <article className={styles.project} key={project.number}>
            <div className={styles.meta}>
              <span>{project.number}</span>
              <span>{project.category}</span>
            </div>

            <div className={styles.content}>
              <div>
                <h3 className={styles.title}>{project.title}</h3>

                <p className={styles.text}>{project.description}</p>

                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  {project.linkLabel} <span>↗</span>
                </a>
              ) : (
                <span className={styles.link}>
                  {project.status}
                </span>
              )}
            </div>

            <ProjectVisual type={project.visual} />
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
