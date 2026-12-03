import { Link } from "react-router-dom";
import Hero from "../../components/Hero/hero";
import ProjectCard from "../../components/ProjectCard/projectcard";
import { projects } from "../../projectdata";
import styles from "./home.module.css";
import About from "../../components/About/about.jsx";


const Home = () => {
  return (
    <div className={styles.home}>
      <Hero />

      <section className={styles.projects} id="projects">
        <div className={styles.container}>
          <div className={styles.head}>
            <span className={styles.label}>Selected Work</span>
            <h2 className={styles.heading}>
              Featured <em>Projects</em>
            </h2>
            <p className={styles.subtitle}>
              A few things I've built recently, from restaurant websites to AR
              experiences.
            </p>
          </div>

          <div className={styles.grid}>
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className={styles.more}>
            <Link to="/projects" className={styles.moreBtn}>
              View All Projects <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <About />
    </div>
  );
};

export default Home;