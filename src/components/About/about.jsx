import { Link } from "react-router-dom";
import { projects } from "../../projectdata";
import styles from "./about.module.css";

const SKILLS = [
  {
    title: "Frontend",
    items: ["React", "JavaScript", "HTML & CSS", "CSS Modules"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "MongoDB"],
  },
  {
    title: "AR & 3D",
    items: ["Augmented Reality", "3D Modeling"],
  },
  {
    title: "Tools",
    items: ["Git & GitHub", "Vercel"],
  },
];

const About = () => {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        {/* ---------- left: intro ---------- */}
        <div className={styles.intro}>
          <span className={styles.label}>About Me</span>
          <h2 className={styles.heading}>
            Building websites that <em>work</em> as good as they look
          </h2>

          <p className={styles.text}>
            I'm Muhammad Zain Qureshi, a MERN Stack developer who builds fast,
            clean and modern websites for businesses like restaurants, stores
            and brands.
          </p>
          <p className={styles.text}>
            I'm also passionate about Augmented Reality and 3D modeling, which
            lets me go beyond a normal website, for example with an AR menu
            where guests preview dishes before they order.
          </p>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>{projects.length}</strong>
              <span>Projects built</span>
            </div>
            <div className={styles.stat}>
              <strong>MERN</strong>
              <span>Full-stack</span>
            </div>
            <div className={styles.stat}>
              <strong>AR + 3D</strong>
              <span>Specialty</span>
            </div>
          </div>

          <Link to="/contact" className={styles.btn}>
            Let's work together <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* ---------- right: skills ---------- */}
        <div className={styles.skills}>
          {SKILLS.map((group) => (
            <div className={styles.group} key={group.title}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <ul className={styles.chips}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;