import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
      
      {/* Left */}
      <p className="font-medium text-slate-600 dark:text-slate-400">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Prince Kumar
        </span>
      </p>

      {/* Center Links */}
      <div className="flex flex-wrap items-center gap-x-4">
        <a
          href="#"
          className="relative text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          Privacy Policy
          <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-slate-900 transition-all duration-300 hover:w-full dark:bg-white" />
        </a>

        <a
          href="#"
          className="relative text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          Terms of Service
          <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-slate-900 transition-all duration-300 hover:w-full dark:bg-white" />
        </a>
      </div>

      {/* Right - Social Media */}
      <div className="flex items-center gap-4">
        <a
          href="https://github.com/PrinceOnGit02"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <FaGithub size={18} />
        </a>

        <a
          href="https://www.linkedin.com/in/prince-kumar-gupta-934b982a7/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <FaLinkedin size={18} />
        </a>

        <a
          href="https://twitter.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <FaTwitter size={18} />
        </a>
      </div>
    </footer>
  );
};
