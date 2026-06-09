import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";

// Certificate Images
import  hackathon from "../assets/certificates/hackathhon.jpeg";
import  cyber from "../assets/certificates/cybersecurity.jpeg";
import  skill from "../assets/certificates/skill.png";
import wordpress from "../assets/certificates/wordpress.jpg";
import tcs from "../assets/certificates/TCS.jpg";
import ibm from "../assets/certificates/IBM.jpg";
import bpython from "../assets/certificates/BasicsOfPython.jpg";

function Achievements() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const certificates = [
     {
      title: "Hackathon 2K26",
      image: hackathon,
    },
     {
      title: "Talfor",
      image:cyber,
    },
    {
      title: "wordpress Certificate",
      image: wordpress,
    },
    {
      title: "Professional Readiness and Skill Enhancement",
      image: skill,
    },
    {
      title: "TCS iON",
      image: tcs,
    },
    {
      title: "IBM ",
      image: ibm,
    },
    {
      title: "Basics of python",
      image: bpython,
    },
   
  ];

  return (
    <section
      id="achievements"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-14"
        >
          🏆 Achievements & Certifications
        </motion.h2>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
            >
              <Tilt
                tiltMaxAngleX={15}
                tiltMaxAngleY={15}
                perspective={1200}
                scale={1.03}
                transitionSpeed={1500}
                glareEnable={true}
                glareMaxOpacity={0.25}
                className="rounded-3xl"
              >
                <motion.div
                  whileHover={{
                    y: -8,
                  }}
                  className="
                    group
                    overflow-hidden
                    rounded-3xl
                    bg-white/10
                    backdrop-blur-lg
                    border border-white/20
                    shadow-2xl
                    cursor-pointer
                  "
                  onClick={() =>
                    setSelectedCertificate({
                      image: cert.image,
                      title: cert.title,
                    })
                  }
                >
                  {/* Certificate Image */}
                  <div className="overflow-hidden">
                    <motion.img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-45 object-cover"
                      whileHover={{
                        scale: 1.1,
                      }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">
                      {cert.title}
                    </h3>

                    <p className="text-slate-300">
                      view certificate
                    </p>
                  </div>

                  {/* Hover Glow */}
                  <div
                    className="
                      absolute
                      inset-0
                      opacity-0
                      group-hover:opacity-100
                      transition-opacity
                      duration-500
                      bg-gradient-to-r
                      from-cyan-500/10
                      via-purple-500/10
                      to-pink-500/10
                    "
                  />
                </motion.div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="
              fixed inset-0 z-50
              bg-black/90
              flex items-center justify-center
              p-4
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
          >
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl w-full"
            >
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                className="
                  w-full
                  rounded-2xl
                  shadow-2xl
                  border border-white/20
                "
              />

              <h3 className="text-center text-xl mt-4">
                {selectedCertificate.title}
              </h3>

              <p className="text-center text-slate-400 mt-2">
                Click anywhere to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Achievements;