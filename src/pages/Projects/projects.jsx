import { Link } from "react-router-dom";
import ProjectShowcase from "../../components/ProjectShowcase/projectshowcase";
import { projects } from "../../projectdata";
import styles from "./projects.module.css";

const Projects = () => {
  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <span className={styles.label}>Portfolio</span>
        <h1 className={styles.heading}>
          All <em>Projects</em>
        </h1>
        <p className={styles.subtitle}>
          A closer look at what I've built: the idea, the features and the
          tech behind each project.
        </p>
      </section>

      <section className={styles.list}>
        {projects.map((project, i) => (
          <ProjectShowcase key={project.id} project={project} index={i} />
        ))}
      </section>

      <section className={styles.cta}>
        <h2>Have a project in mind?</h2>
        <p>Let's build something great together.</p>
        <Link to="/contact" className={styles.ctaBtn}>
          Contact Me <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
};

export default Projects;