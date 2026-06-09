import { motion } from "framer-motion";
import {
  FaPython,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGithub,
} from "react-icons/fa";
import { SiPhp, SiMysql } from "react-icons/si";

function Skills() {
  const skills = [
    { name: "Python", icon: <FaPython /> },
    { name: "Java", icon: <FaJava /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "HTML5", icon: <FaHtml5 /> },
    { name: "CSS3", icon: <FaCss3Alt /> },
    { name: "PHP", icon: <SiPhp /> },
    { name: "MySQL", icon: <SiMysql /> },
    { name: "GitHub", icon: <FaGithub /> },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20"
    >
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-14"
        >
          Skills
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.05,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                bg-white/10
                backdrop-blur-lg
                border
                border-white/20
                p-8
                text-center
                shadow-xl
                cursor-pointer
              "
            >
              {/* Glow Effect */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-500
                  bg-gradient-to-r
                  from-blue-500/10
                  via-cyan-500/10
                  to-blue-500/10
                "
              />

              <div className="relative z-10">
                <div
                  className="
                    text-5xl
                    text-blue-400
                    mb-4
                    flex
                    justify-center
                  "
                >
                  {skill.icon}
                </div>

                <h3 className="text-lg font-semibold">
                  {skill.name}
                </h3>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;