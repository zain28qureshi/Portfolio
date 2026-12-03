import styles from "./hero.module.css";
import me5 from "../../assets/me5.jpeg";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
  <>
    <div className={styles.hero}>
        <div className={styles.herocontentarea}>
            <div className={styles.herocontent}>
        <p className={styles.herotext1}>Hello, My name</p>
        <p className={styles.herotext2}>is Muhammad Zain Qureshi</p>
        <p className={styles.description}>I am a Mern Stack Developer, Passionate about Augmented Reality & 3d modeling,</p>
        <div className={styles.buttons}>
  <Link to="/contact" className={styles.btn1}>
    Contact
  </Link>
  <Link to="/projects" className={styles.btn2}>
    Projects
  </Link>
</div>
        </div>
        </div>
   <div className={styles.heroimage}>
         <div className={styles.imagewrap}>
          <img
  src={me5}
  alt="Muhammad Zain Qureshi"
  className={styles.heroimg}
  width="1000"
  height="1000"
  loading="eager"
  fetchPriority="high"
/>
          <div className={`${styles.chip} ${styles.chip1}`}>
            <i className={styles.chipDot} />
           Augmented Reality
         </div>
           <div className={`${styles.chip} ${styles.chip2}`}>
             <i className={styles.chipDot} />
             3D Modeling
           </div>
           <div className={`${styles.chip} ${styles.chip3}`}>
             <i className={styles.chipDot} />
             MERN Stack
           </div>
         </div>
       </div>
    </div>
    </>
    );
};

export default Hero;