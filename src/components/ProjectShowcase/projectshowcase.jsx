import { useState } from "react";
import styles from "./projectshowcase.module.css";

const ProjectShowcase = ({ project, index }) => {
  const [slide, setSlide] = useState(0);
  const [touchX, setTouchX] = useState(null);

  const images = project.images;
  const last = images.length - 1;
  const reversed = index % 2 === 1;

  const next = () => setSlide((s) => Math.min(s + 1, last));
  const prev = () => setSlide((s) => Math.max(s - 1, 0));

  // swipe support on phones
  const onTouchStart = (e) => setTouchX(e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX === null) return;
    const diff = touchX - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
    setTouchX(null);
  };

  return (
    <article className={`${styles.item} ${reversed ? styles.reverse : ""}`}>
      {/* ---------- image slider ---------- */}
      <div className={styles.media}>
        <div
          className={styles.slider}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className={styles.track}
            style={{ transform: `translateX(-${slide * 100}%)` }}
          >
            {images.map((img, i) => (
              <div className={styles.slide} key={i}>
                <img
                  src={img}
                  alt={`${project.title} screenshot ${i + 1}`}
                  className={styles.img}
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {slide > 0 && (
            <button
              className={`${styles.arrow} ${styles.prev}`}
              onClick={prev}
              aria-label="Previous image"
            >
              ←
            </button>
          )}
          {slide < last && (
            <button
              className={`${styles.arrow} ${styles.next}`}
              onClick={next}
              aria-label="Next image"
            >
              →
            </button>
          )}

          {images.length > 1 && (
            <div className={styles.dots}>
              {images.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === slide ? styles.dotActive : ""}`}
                  onClick={() => setSlide(i)}
                  aria-label={`Show image ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ---------- text ---------- */}
      <div className={styles.content}>
        <span className={styles.number}>
          {String(index + 1).padStart(2, "0")}
        </span>

        <ul className={styles.tags}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <h2 className={styles.title}>{project.title}</h2>

        <div className={styles.details}>
          {project.details.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>

        <ul className={styles.highlights}>
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className={styles.links}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.live}
            >
              Live Demo <span aria-hidden="true">↗</span>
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

export default ProjectShowcase;