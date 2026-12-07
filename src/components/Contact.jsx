import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function ContactCard({ icon, title, value, link, index }) {
  return (
    <motion.a
      href={link}
      target={link.startsWith("mailto") ? "_self" : "_blank"}
      rel="noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        scale: 1.05,
      }}
      className="
        group relative
        rounded-3xl
        p-8
        text-center
        bg-theme-card
        backdrop-blur-xl
        border border-theme-border
        shadow-theme
        transition-all duration-300
        overflow-hidden
        transition-theme
      "
    >
      {/* Glow Background */}
      <div className="
        absolute inset-0
        bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10
        opacity-0 group-hover:opacity-100
        blur-2xl
        transition duration-500
      " />

      {/* Floating light orb */}
      <div className="
        absolute -top-10 left-1/2 -translate-x-1/2
        w-28 h-28 bg-theme-card blur-3xl rounded-full
      " />

      <div className="relative z-10">
        <div className="
          text-4xl mb-4 flex justify-center
          text-cyan-400
          drop-shadow-[0_0_15px_rgba(34,211,238,0.7)]
        ">
          {icon}
        </div>

        <h3 className="text-lg font-semibold mb-1">
          {title}
        </h3>

        <p className="text-sm text-theme-muted break-words">
          {value}
        </p>
      </div>
    </motion.a>
  );
}

function Contact() {
  const contacts = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "ashwini6830@gmail.com",
      link: "mailto:ashwini6830@gmail.com",
    },
    {
      icon: <FaGithub />,
      title: "GitHub",
      value: "github.com/iamashwini2",
      link: "https://github.com/iamashwini2",
    },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://linkedin.com",
    },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen bg-theme-page text-theme py-24 transition-theme"
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-extrabold text-center mb-16"
        >
          Let’s Connect
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {contacts.map((item, i) => (
            <ContactCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              value={item.value}
              link={item.link}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
