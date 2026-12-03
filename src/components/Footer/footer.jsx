import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import {
  WHATSAPP_LINK,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
} from "../../contactdata.js";
import styles from "./footer.module.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          {/* brand */}
          <div className={styles.brand}>
            <Link to="/" className={styles.name}>
              Muhammad Zain Qureshi
            </Link>
            <p className={styles.tagline}>
              MERN Stack Developer building fast, clean and modern websites,
              with a passion for AR and 3D.
            </p>
          </div>

          {/* quick links */}
          <nav className={styles.column} aria-label="Footer">
            <h4 className={styles.heading}>Quick Links</h4>
            <ul className={styles.list}>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/projects">Projects</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </nav>

          {/* contact */}
          <div className={styles.column}>
            <h4 className={styles.heading}>Get in touch</h4>
            <a href={`mailto:${EMAIL}`} className={styles.email}>
              {EMAIL}
            </a>

            <div className={styles.socials}>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <FaEnvelope />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {year} Muhammad Zain Qureshi. All rights reserved.</p>
          <p>Built with React</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;