import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="
        min-h-screen
        relative
        overflow-hidden
        bg-gradient-to-br
        from-slate-900
        via-slate-800
        to-slate-900
        text-white
        flex
        items-center
        justify-center
      "
    >

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">

        {/* Small Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="
            inline-block
            px-4
            py-2
            rounded-full
            border
            border-blue-500/30
            bg-white/5
            backdrop-blur-md
            text-blue-400
            mb-6
          "
        >
          Master of Computer Applications Student
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            text-5xl
            md:text-7xl
            font-extrabold
            leading-tight
            mb-6
          "
        >
          Hi, I'm{" "}
          <span
            className="
              bg-gradient-to-r
              from-blue-400
              to-cyan-400
              bg-clip-text
              text-transparent
            "
          >
            Ashwini
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="
            text-slate-400
            max-w-3xl
            mx-auto
            text-lg
            leading-8
          "
        >
          Passionate about building responsive web applications,
          analyzing data, and creating impactful digital solutions
          using modern technologies.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center gap-5 mt-10 flex-wrap"
        >
          <a
            href="#projects"
            className="
              px-7 py-3
              bg-blue-600
              rounded-xl
              hover:bg-blue-700
              hover:scale-105
              transition
              shadow-lg
              shadow-blue-500/30
            "
          >
            View Projects
          </a>

          <a
            href="/Resume_of_Ashwini.pdf"
            download="Ashwini_Resume.pdf"
            className="
              px-7 py-3
              border
              border-slate-600
              rounded-xl
              backdrop-blur-md
              bg-white/5
              hover:bg-slate-800
              hover:scale-105
              transition
            "
          >
            Download Resume
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex justify-center gap-8 mt-12 text-3xl"
        >
          <a
            href="https://github.com/iamashwini2"
            target="_blank"
            rel="noreferrer"
            className="
              p-3
              rounded-full
              bg-white/5
              hover:bg-blue-500/20
              hover:text-blue-400
              hover:scale-110
              transition
            "
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/ashwini-a3506437a"
            target="_blank"
            rel="noreferrer"
            className="
              p-3
              rounded-full
              bg-white/5
              hover:bg-blue-500/20
              hover:text-blue-400
              hover:scale-110
              transition
            "
          >
            <FaLinkedin />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;