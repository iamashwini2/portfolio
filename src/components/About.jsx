import { motion } from "framer-motion";
import profile from "../assets/ashwini.jpeg";

function About() {
  return (
    <section id="about" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">A LITTLE ABOUT ME</span>
          <h2>About Me</h2>
        </div>
        <motion.div
          className="about-layout"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <img
            className="about-photo"
            src={profile}
            alt="Ashwini, MCA student and aspiring developer"
            loading="lazy"
          />
          <div className="about-copy">
            <h3>Curious by nature. Building with purpose.</h3>
            <p>
              I am a Master of Computer Applications student with a strong
              foundation in programming, computer applications, and modern
              technologies. My interests include full-stack development,
              artificial intelligence, machine learning, cybersecurity, data
              analytics, and WordPress development.
            </p>
            <p>
              I enjoy transforming ideas into practical applications, solving
              technical problems, exploring emerging technologies, and
              continuously improving my professional skills.
            </p>
            <p>
              My goal is to contribute to real-world projects while growing as
              a technology professional.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
