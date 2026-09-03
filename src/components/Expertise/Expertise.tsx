import { useState } from "react";
import styles from "./Expertise.module.css";
import ExpertiseVisual from "./ExpertiseVisual";

type Certification = {
  id: string;
  name: string;
  category: string;
  skills: string;
};

const certifications: Certification[] = [
  {
    id: "ai",
    name: "IBM AI Developer",
    category: "AI APPLICATIONS",
    skills: "Python · JavaScript · Artificial Intelligence · Generative AI",
  },
  {
    id: "governance",
    name: "Strategic AI Governance",
    category: "GOVERNANCE",
    skills: "Responsible AI · Risk · Compliance · Security",
  },
  {
    id: "rag",
    name: "IBM RAG & Agentic AI",
    category: "AGENTIC SYSTEMS",
    skills: "RAG · LangChain · Vector Stores · Agents",
  },
  {
    id: "fullstack",
    name: "IBM Full Stack Software Developer",
    category: "FULL STACK",
    skills: "React · APIs · Databases · Cloud · Web Applications",
  },
  {
    id: "ml",
    name: "IBM Machine Learning",
    category: "MACHINE LEARNING",
    skills: "Machine Learning · Model Development · Evaluation · Data",
  },
  {
    id: "devops",
    name: "IBM DevOps & Software Engineering",
    category: "DEVOPS",
    skills: "Git · CI/CD · Docker · Testing · Software Engineering",
  },
];

function Expertise() {
  const [activeCertification, setActiveCertification] =
    useState<string | null>(null);

  return (
    <section className={styles.expertise} id="expertise">
      <p className={styles.label}>EXPERTISE</p>

      <div className={styles.introduction}>
        <div>
          <h2 className={styles.heading}>
            Software engineering,
            <br />
            applied to intelligent systems.
          </h2>

          <p className={styles.description}>
            A growing software engineering practice built across artificial
            intelligence, machine learning, full-stack development, and
            modern software systems.
          </p>
        </div>

        <ExpertiseVisual activeCertification={activeCertification} />
      </div>

      <div className={styles.list}>
        {certifications.map((certification, index) => (
          <article
            key={certification.id}
            className={`${styles.item} ${
              activeCertification === certification.id
                ? styles.activeItem
                : ""
            }`}
            onMouseEnter={() =>
              setActiveCertification(certification.id)
            }
            onMouseLeave={() => setActiveCertification(null)}
          >
            <p className={styles.number}>
              {String(index + 1).padStart(2, "0")}
            </p>

            <div className={styles.main}>
              <h3 className={styles.title}>{certification.name}</h3>

              <p className={styles.skills}>{certification.skills}</p>
            </div>

            <p className={styles.category}>
              {certification.category}
            </p>

            <span className={styles.arrow}>↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Expertise;