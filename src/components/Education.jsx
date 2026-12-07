import { motion, useReducedMotion } from 'framer-motion';
import { FaGraduationCap, FaUniversity, FaExternalLinkAlt } from 'react-icons/fa';
import './Journey.css';
const education = [
  { title: 'Master of Computer Applications (MCA)', school: 'St Philomena College (Autonomous), Puttur', date: '2025 – 2027', status: 'Currently pursuing' },
  { title: 'Bachelor of Computer Applications (BCA)', school: 'St Philomena College, Puttur', date: '2022 – 2025', status: '83% · Completed' },
];
export default function Education() {
  const reduce = useReducedMotion();
  return <section id="education" className="section-shell journey-section"><div className="section-container"><div className="section-heading"><span className="section-label"><FaGraduationCap aria-hidden="true" /> EDUCATION</span><h2>Academic Journey</h2><p>Building a strong foundation in computer applications and technology.</p></div><div className="journey-grid">{education.map((item, i) => <motion.article key={item.title} className="journey-card journey-intern" initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : .45, delay: reduce ? 0 : i * .12 }}><div className="journey-top"><span className="journey-icon"><FaGraduationCap aria-hidden="true" /></span><span className="journey-tag">{item.date}</span></div><h3>{item.title}</h3><p className="journey-org"><FaUniversity aria-hidden="true" /> {item.school}</p><p>{item.status}</p><div className="journey-actions"><a className="journey-link journey-primary" href="https://spcputtur.ac.in/" target="_blank" rel="noopener noreferrer">Visit college website <FaExternalLinkAlt aria-hidden="true" /></a></div></motion.article>)}</div></div></section>;
}
