import {
  FaCode,
  FaGlobe,
  FaBrain,
  FaDatabase,
  FaTools,
  FaGitAlt,
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: FaCode,
    description: "Core programming and problem solving",
    skills: [
      "Python",
      "Java",
      "C++",
      "PHP",
    ],
  },
  {
    title: "Web Development",
    icon: FaGlobe,
    description: "Responsive websites and applications",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Angular",
      "Flask",
      "WordPress",
    ],
  },
  {
    title: "AI & Data Analytics",
    icon: FaBrain,
    description: "Machine learning and data processing",
    skills: [
      "Machine Learning",
      "Data Preprocessing",
      "KNN",
      "OCR",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "Databases",
    icon: FaDatabase,
    description: "Database management and querying",
    skills: [
      "SQLite",
      "MySQL",
      "SQL",
    ],
  },
  {
    title: "Development Tools",
    icon: FaTools,
    description: "Development and experimentation",
    skills: [
      "VS Code",
      "Android Studio",
      "XAMPP",
      "Jupyter Notebook",
      "Cursor",
      "Google Colab",
    ],
  },
  {
    title: "Version Control",
    icon: FaGitAlt,
    description: "Source control and collaboration",
    skills: [
      "Git",
      "GitHub",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#0c0c0c] text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}

        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2
            border border-[#292929] rounded-full
            px-4 py-2 mb-6 text-xs font-semibold
            tracking-widest text-[#a3a3a3]"
          >
            <FaCode />
            TECH STACK
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl
            font-extrabold tracking-tight mb-5"
          >
            Technical Expertise
          </h2>

          <p className="text-[#a3a3a3] text-base
            md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Core technologies, frameworks, and modern
            tools used to build practical and innovative
            digital solutions.
          </p>

        </div>

        {/* Skills Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2
          lg:grid-cols-3 gap-6"
        >

          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.title}
                className="bg-[#080808]
                  border border-[#292929]
                  rounded-3xl p-7 md:p-8
                  min-w-0
                  transition-all duration-300
                  hover:border-[#555555]
                  motion-safe:hover:-translate-y-1"
              >

                {/* Category Header */}

                <div className="flex items-start gap-4">

                  <div className="w-14 h-14 shrink-0
                    rounded-2xl border border-[#292929]
                    bg-[#111111] flex items-center
                    justify-center text-2xl text-white"
                  >
                    <Icon aria-hidden="true" />
                  </div>

                  <div className="min-w-0">

                    <h3 className="text-xl font-bold
                      text-white mb-1"
                    >
                      {category.title}
                    </h3>

                    <p className="text-sm text-[#a3a3a3]
                      leading-relaxed"
                    >
                      {category.description}
                    </p>

                  </div>

                </div>

                {/* Divider */}

                <div className="h-px bg-[#292929]
                  my-6"
                />

                {/* Technology Tags */}

                <div className="flex flex-wrap gap-3">

                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2
                        rounded-lg
                        bg-[#0c0c0c]
                        border border-[#292929]
                        text-sm font-medium
                        text-white
                        max-w-full break-words
                        transition-colors duration-300
                        hover:bg-white
                        hover:text-black
                        hover:border-white"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </article>
            );
          })}

        </div>

        {/* Additional Information */}

        <div className="mt-14 text-center">

          <div className="inline-block
            border border-[#292929]
            rounded-2xl bg-[#080808]
            px-6 py-4"
          >

            <p className="text-sm text-[#a3a3a3]">

              <span className="text-white font-semibold">
                Always Learning:
              </span>

              {" "}Continuously exploring emerging
              technologies and expanding my technical
              knowledge.

            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;