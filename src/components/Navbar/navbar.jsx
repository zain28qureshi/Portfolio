import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./navbar.module.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // closes the mobile menu, and scrolls to top if you click the page you're already on
  const handleClick = (to) => {
    setOpen(false);
    if (to === pathname) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`${styles.navbar} ${scrolled || open ? styles.solid : ""}`}
    >
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} onClick={() => handleClick("/")}>
          Muhammad Zain Qureshi
        </Link>

        <nav className={`${styles.links} ${open ? styles.open : ""}`}>
          <ul className={styles.list}>
            <li>
              <Link
                to="/"
                className={styles.link}
                onClick={() => handleClick("/")}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/#about"
                className={styles.link}
                onClick={() => handleClick("/#about")}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/projects"
                className={styles.link}
                onClick={() => handleClick("/projects")}
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={styles.link}
                onClick={() => handleClick("/contact")}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <button
          className={styles.burger}
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;