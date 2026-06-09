import { motion } from "framer-motion";

function Education() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "St Philomena College (A), Puttur",
      year: "2025 - Present",
      description:
        "Focused on Software Development, Database Management Systems, Web Technologies, Computer Networks, and Software Engineering.",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "St Philomena College (A), Puttur",
      year: "2022 - 2025",
      description:
        "Built a strong academic foundation in programming, information technology, and analytical problem solving.",
    },
    {
      degree: "Pre-University College",
      institution: "Govt PU College, Kombettu",
      year: "2020 - 2022",
      description:
        "Completed pre-university education with focus on academic and analytical skills.",
    },
  ];

  return (
    <section
      id="education"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20"
    >
      <div className="max-w-5xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Education
        </motion.h2>

        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute left-4 top-0 h-full w-1 bg-blue-400/30"></div>

          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="relative pl-16 mb-12"
            >
              {/* Timeline Dot */}
              <div
                className="
                  absolute
                  left-0
                  top-4
                  w-8
                  h-8
                  rounded-full
                  bg-blue-500
                  border-4
                  border-slate-900
                  shadow-lg
                "
              ></div>

              {/* Card */}
              <div
                className="
                  bg-white/5
                  backdrop-blur-lg
                  border
                  border-white/10
                  rounded-3xl
                  p-8
                  shadow-xl
                  hover:border-blue-500/40
                  hover:-translate-y-1
                  transition-all
                  duration-300
                "
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                  <div>
                    <h3 className="text-2xl font-bold">
                      {item.degree}
                    </h3>

                    <p className="text-blue-400 mt-2">
                      {item.institution}
                    </p>
                  </div>

                  <span
                    className="
                      mt-4 md:mt-0
                      inline-block
                      px-4 py-2
                      rounded-full
                      bg-blue-500/10
                      text-blue-400
                      text-sm
                      font-medium
                    "
                  >
                    {item.year}
                  </span>
                </div>

                <p className="text-slate-300 mt-5 leading-7">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Education;