import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h3 className="text-xl font-semibold">
          Ashwini
        </h3>

        <div className="flex justify-center gap-6 mt-6 text-2xl">

          <a
            href="https://github.com/iamashwini2"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/ashwini-a3506437a"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:ashwini6830@gmail.com?subject=Portfolio Contact"
            className="hover:text-blue-400 transition"
          >
            <FaEnvelope />
          </a>

        </div>

        <p className="text-slate-500 mt-6">
          © 2026 Ashwini. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;