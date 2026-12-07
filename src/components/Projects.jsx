import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import portfolio from "../assets/PROJECTS/portfolio.jpg";
import project2 from "../assets/PROJECTS/canteen.jpg";
import ashiglow from "../assets/PROJECTS/ashiglow.jpg";
import coffee from "../assets/PROJECTS/coffee shop sales_dashboard.mp4";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      image: portfolio,
      description: "Modern, animated portfolio built with React and Tailwind CSS. Features smooth transitions and glassmorphism design.",
      technologies: ["React", "Tailwind CSS", "Framer Motion"],
      type: "image",
      github: "https://github.com/iamashwini2",
      featured: true,
    },
    {
      title: "Philo Canteen",
      image: project2,
      description: "Online food pre-booking system with real-time order management and user authentication.",
      technologies: ["PHP", "MySQL", "JavaScript"],
      type: "image",
      github: "https://github.com/iamashwini2",
      featured: true,
    },
    {
      title: "AshiGlow",
      image: ashiglow,
      description: "E-commerce website for jewelry with product catalog, cart, and payment integration.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP"],
      type: "image",
      github: "https://github.com/iamashwini2",
      featured: true,
    },
    {
      title: "Coffee Shop Dashboard",
      video: coffee,
      description: "Interactive Excel dashboard analyzing sales trends, revenue patterns, and customer behavior.",
      technologies: ["Excel", "Data Analysis", "Visualization"],
      type: "video",
      featured: false,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="projects"
      className="min-h-screen bg-theme-page text-theme py-24 transition-theme"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-theme-muted text-lg max-w-2xl mx-auto">
            A collection of real-world applications and solutions that demonstrate technical expertise
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className={project.featured ? "md:col-span-1" : "md:col-span-1"}
            >
              <Tilt
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                perspective={1000}
                scale={1.02}
                transitionSpeed={800}
                className="h-full"
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative h-full overflow-hidden rounded-3xl bg-theme-card/50 backdrop-blur-md border border-theme-border/50 shadow-lg hover:shadow-2xl hover:border-accent/50 transition-all duration-300"
                >
                  {/* Media Container */}
                  <div className="relative overflow-hidden h-56 md:h-64 bg-theme-surface">
                    {project.type === "video" ? (
                      <video
                        src={project.video}
                        muted
                        loop
                        playsInline
                        onMouseEnter={(e) => e.target.play()}
                        onMouseLeave={(e) => {
                          e.target.pause();
                          e.target.currentTime = 0;
                        }}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-theme-surface via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Badge */}
                    {project.featured && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute top-4 right-4 px-3 py-1 rounded-full bg-accent text-theme text-xs font-semibold"
                      >
                        Featured
                      </motion.div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-theme-muted text-sm leading-7 mb-5">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, idx) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.05 }}
                          className="px-2 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20 font-medium"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="flex gap-3"
                    >
                      {project.github && (
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-theme-border/50 bg-theme-card/50 hover:bg-accent hover:text-theme hover:border-accent transition-all duration-300 font-medium text-sm"
                        >
                          <FaGithub className="w-4 h-4" />
                          GitHub
                        </motion.a>
                      )}
                      {project.type === "video" && (
                        <motion.a
                          href={project.video}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-accent text-theme hover:bg-accent-strong transition-all duration-300 font-medium text-sm"
                        >
                          <FaExternalLinkAlt className="w-4 h-4" />
                          Demo
                        </motion.a>
                      )}
                    </motion.div>
                  </div>

                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 bg-gradient-to-r from-accent/20 to-transparent -z-10"></div>
                </motion.div>
              </Tilt>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-theme-muted mb-6">Want to see more?</p>
          <motion.a
            href="https://github.com/iamashwini2"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl border border-accent text-accent hover:bg-accent hover:text-theme transition-all duration-300 font-semibold"
          >
            Explore More on GitHub
            <FaExternalLinkAlt className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;