import { Link } from "react-router-dom";           // added
import styles from "./projectcard.module.css";

const ProjectCard = ({ project }) => {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={project.image}
          alt={project.title}
          className={styles.image}
          loading="lazy"
        />
      </div>

      <div className={styles.body}>
        <ul className={styles.tags}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <h3 className={styles.title}>
          {/* this link covers the whole card */}
          <Link to="/projects" className={styles.cardLink}>
            {project.title}
          </Link>
        </h3>
        <p className={styles.description}>{project.description}</p>

        <div className={styles.links}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.live}
            >
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.code}
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;