import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

function Experience() {
  const experience = [
    {
      role: "AI/ML Intern",
      company: "Zephyr Technologies & Solutions Pvt. Ltd., Mangaluru",
      duration: "1 Month",
      description: "Gained practical exposure to artificial intelligence, machine learning concepts, and technical project development.",
    },
    {
      role: "Cyber Security Intern",
      company: "Thiranex",
      duration: "Project-based internship",
      description: "Completed a project-based internship involving cybersecurity concepts and security practices.",
    },
  ];

  return (
    <section id="experience" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">EXPERIENCE</span>
          <h2>Internship Experience</h2>
          <p>Practical exposure to emerging technology domains.</p>
        </div>
        <div className="experience-grid">
          {experience.map((item, index) => (
            <motion.article
              key={item.role}
              className="experience-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="experience-icon"><FaBriefcase /></div>
              <span className="experience-duration">{item.duration}</span>
              <h3>{item.role}</h3>
              <p className="experience-company">{item.company}</p>
              <p className="experience-description">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
