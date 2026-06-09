import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import portfolio from "../assets/PROJECTS/portfolio.jpg";
import project2 from "../assets/PROJECTS/canteen.jpg";
import ashiglow from "../assets/PROJECTS/ashiglow.jpg";
import coffee from "../assets/PROJECTS/coffee shop sales_dashboard.mp4";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      image: portfolio,
      description: "Modern portfolio built with React and Tailwind CSS.",
      type: "image",
      github: "https://github.com/iamashwini2",
    },

    {
      title: "Philo Canteen",
      image: project2,
      description: "An Online Food Pre-Booking System.",
      type: "image",
      github: "https://github.com/iamashwini2",
    },

    {
      title: "AshiGlow",
      image: ashiglow,
      description: "Jewellery eCommerce Website.",
      type: "image",
      github: "https://github.com/iamashwini2",
    },

    {
      title: "Coffee Shop Sales Dashboard",
      video: coffee,
      description:
        "Interactive Excel dashboard for coffee shop sales analysis.",
      type: "video",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-8">
          {projects.map((project) => (
            <Tilt
              key={project.title}
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              transitionSpeed={1000}
              className="h-full"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.2 }}
                className="
                  backdrop-blur-md
                  bg-white/10
                  border border-white/20
                  rounded-3xl
                  overflow-hidden
                  shadow-xl
                  h-full
                "
              >

                {/* Media */}
                <div className="relative overflow-hidden group">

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
                      className="
                        w-full
                        h-56
                        object-cover
                      "
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="
                        w-full
                        h-56
                        object-cover
                        transition-transform
                        duration-500
                        group-hover:scale-110
                      "
                    />
                  )}

                  {/* Hover Overlay */}
                  <div
                    className="
                      absolute
                      inset-0
                      bg-black/70
                      opacity-0
                      group-hover:opacity-100
                      transition-all
                      duration-300
                      flex
                      items-center
                      justify-center
                      gap-4
                    "
                  >
                    {project.type === "video" ? (
                      <a
                        href={project.video}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          px-4 py-2
                          bg-blue-600
                          rounded-lg
                          hover:bg-blue-700
                          transition
                        "
                      >
                        Watch Demo
                      </a>
                    ) : (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          px-4 py-2
                          bg-slate-700
                          rounded-lg
                          hover:bg-slate-600
                          transition
                        "
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-3">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 leading-7">
                    {project.description}
                  </p>
                </div>

              </motion.div>
            </Tilt>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;