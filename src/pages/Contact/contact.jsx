import { useState } from "react";
import { FaWhatsapp, FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import {
  WHATSAPP_LINK,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
} from "../../contactdata.js";
import styles from "./contact.module.css";


const EMPTY = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY);
  const [honey, setHoney] = useState(""); // spam trap, real users never fill it
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === "success" || status === "error") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // a bot filled the hidden field: pretend it worked and send nothing
    if (honey) {
      setStatus("success");
      return;
    }

    const { name, email, subject, message } = formData;
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setErrorMsg("Please fill in every field.");
      setStatus("error");
      return;
    }

    const key = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!key) {
      setErrorMsg("The form isn't set up yet (missing access key).");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: key,
          from_name: "Portfolio Contact Form",
          name,
          email,
          subject,
          message,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setFormData(EMPTY);
        setStatus("success");
      } else {
        setErrorMsg(data.message || "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error.");
      setStatus("error");
    }
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.label}>Contact</span>
        <h1 className={styles.title}>
          Let's <em>talk</em>
        </h1>
        <p className={styles.subtitle}>
          Have a project, a question or an idea? Message me on WhatsApp, or send
          the form and I'll reply by email.
        </p>
      </header>

      <div className={styles.layout}>
        {/* ---------- left: direct contact ---------- */}
        <aside className={styles.info}>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className={styles.waCard}
          >
            <span className={styles.waIcon}>
              <FaWhatsapp />
            </span>
            <span className={styles.waText}>
              <strong>Chat on WhatsApp</strong>
              <small>The fastest way to reach me</small>
            </span>
            <span className={styles.waArrow} aria-hidden="true">
              →
            </span>
          </a>

          <div className={styles.card}>
            <a href={`mailto:${EMAIL}`} className={styles.emailRow}>
              <span className={styles.emailIcon}>
                <FaEnvelope />
              </span>
              <span className={styles.emailText}>
                <small>Email</small>
                <strong>{EMAIL}</strong>
              </span>
            </a>

            <div className={styles.socials}>
              <span className={styles.socialsLabel}>Find me on</span>
              <div className={styles.socialIcons}>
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
        </aside>

        {/* ---------- right: form ---------- */}
        <form className={styles.form} onSubmit={handleSubmit}>
          <h2 className={styles.formTitle}>Or send a message</h2>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          {/* hidden spam trap */}
          <input
            className={styles.hp}
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={honey}
            onChange={(e) => setHoney(e.target.value)}
          />

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className={`${styles.status} ${styles.ok}`} role="status">
              Thank you! Your message was sent.
            </p>
          )}
          {status === "error" && (
            <p className={`${styles.status} ${styles.bad}`} role="alert">
              {errorMsg} You can also reach me on WhatsApp.
            </p>
          )}
        </form>
      </div>
    </main>
  );
  
};

export default Contact;