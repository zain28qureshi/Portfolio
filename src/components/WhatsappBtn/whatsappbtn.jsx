import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_LINK } from "../../contactdata.js";
import styles from "./whatsappbtn.module.css";

const WhatsAppButton = () => {
  const [lift, setLift] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const footer = document.querySelector("footer");
      if (!footer) {
        setLift(0);
        return;
      }
      // how much of the footer is visible at the bottom of the screen
      const visible = window.innerHeight - footer.getBoundingClientRect().top;
      setLift(Math.max(0, Math.round(visible)));
    };

    const onChange = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);

    // page height changes after a route loads, so re-measure shortly after
    const timer = setTimeout(update, 150);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [pathname]);

  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      className={styles.fab}
      style={{ "--lift": `${lift}px` }}
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
};

export default WhatsAppButton;