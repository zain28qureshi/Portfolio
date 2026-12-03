import Home from "./pages/Home/home.jsx";
import Contact from "./pages/Contact/contact.jsx";
import Projects from "./pages/Projects/projects.jsx";
import Navbar from "./components/Navbar/navbar.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Footer from "./components/Footer/footer.jsx";
import WhatsAppButton from "./components/WhatsappBtn/whatsappbtn.jsx";

import styles from "./App.module.css";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div className={styles.app}>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;