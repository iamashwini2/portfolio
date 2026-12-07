
import { FaGraduationCap } from "react-icons/fa";

const education = [
  {
    title: "Master of Computer Applications (MCA)",
    school: "St Philomena College (Autonomous), Puttur",
    date: "2025 – 2027",
    status: "Currently pursuing",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    school: "St Philomena College, Puttur",
    date: "2022 – 2025",
    status: "83% · Completed",
  },
];

export default function Education() {
  return (
    <section id="education" className="section-shell">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">
            <FaGraduationCap /> EDUCATION
          </span>

          <h2>Academic Journey</h2>

          <p>
            A foundation in computer applications
            and technology.
          </p>
        </div>

        <div className="education-grid">
          {education.map((item) => (
            <article
              className="education-card"
              key={item.title}
            >
              <span className="experience-icon">
                <FaGraduationCap />
              </span>

              <span className="education-date">
                {item.date}
              </span>

              <h3>{item.title}</h3>

              <p className="education-school">
                {item.school}
              </p>

              <p className="education-description">
                {item.status}
              </p>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
