import profile from "../assets/ashwini.jpeg";
import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20"
    >
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.01 }}
          className="
            relative
            overflow-hidden
            rounded-3xl
            bg-white/10
            backdrop-blur-xl
            border border-white/20
            shadow-2xl
            p-8 md:p-12
          "
        >
          {/* Glow Effects */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/20 blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">

            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-3xl"></div>

                <img
                  src={profile}
                  alt="Ashwini"
                  className="
                    relative
                    w-72
                    h-72
                    object-cover
                    rounded-3xl
                    border border-white/20
                    shadow-2xl
                  "
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-white mb-6">
                Hi, I'm Ashwini 👋
              </h3>

              <p className="text-slate-300 leading-8 mb-5">
                I am an MCA student at St. Philomena College (Autonomous),
                Puttur, passionate about technology, innovation, and
                problem-solving.
              </p>

              <p className="text-slate-300 leading-8 mb-5">
                My interests include Data Science, Data Analytics,
                Web Development, Business Analytics, and Full Stack
                Development.
              </p>

              <p className="text-slate-300 leading-8 mb-8">
                I enjoy learning new technologies, building real-world
                projects, and creating digital solutions that make an
                impact.
              </p>

            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;