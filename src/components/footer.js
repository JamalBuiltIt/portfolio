import { useEffect, useRef } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./css/footer.css";

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          footerRef.current.classList.add("visible");  // fade in
        } else {
          footerRef.current.classList.remove("visible"); // fade out
        }
      },
      { threshold: 0.1 } // triggers when 10% of footer is visible
    );
    observer.observe(footerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="site-footer" style = {{backgroundImage: `url(${process.env.PUBLIC_URL}/galaxyBackground.jpg)`,}}>
      <p>© {new Date().getFullYear()} Jamal Parker. All Rights Reserved.</p>
      <div className="footer-links">
        <a href="https://github.com/JamalBuiltIt" target="_blank" rel="noreferrer">
          <FaGithub size={20} /> GitHub
        </a>
        <a href="https://www.linkedin.com/in/jamal-parker-45b1a3209/" target="_blank" rel="noreferrer">
          <FaLinkedin size={20} /> LinkedIn
        </a>
        <a href="mailto:Jamalparker70@gmail.com">
          <FaEnvelope size={20} /> Email
        </a>
      </div>
    </footer>
  );
}
