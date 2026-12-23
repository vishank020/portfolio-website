import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-[var(--nav-border)] bg-[var(--card-bg)] text-muted-foreground transition-all duration-300">
      <div className="max-w-6xl mx-auto px-6 py-10 overflow-hidden">

        {/* Social Links */}
        <div
          className="
            flex flex-col items-start gap-4 text-sm
            md:flex-row md:flex-wrap md:justify-center md:items-center md:gap-10 md:text-base
          "
        >
          <span className="text-muted-foreground font-medium md:mr-4">
            Socials
          </span>

          <a
            href="https://github.com/vishank020"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-primary transition whitespace-nowrap"
          >
            <FaGithub aria-hidden="true" /> GitHub
          </a>

          <a
            href="https://leetcode.com/vishank98"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-yellow-500 transition whitespace-nowrap"
          >
            <SiLeetcode aria-hidden="true" /> LeetCode
          </a>

          <a
            href="https://www.linkedin.com/in/vishank-singh/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-blue-500 transition whitespace-nowrap"
          >
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>

          <a
            href="mailto:singhvishank20@gmail.com"
            className="flex items-center gap-2 hover:text-primary transition break-all md:break-normal"
          >
            <FaEnvelope aria-hidden="true" /> singhvishank20@gmail.com
          </a>
        </div>

        {/* Location */}
        <div className="mt-6 flex items-center gap-2 text-sm md:justify-center md:text-base text-muted-foreground">
          <FaLocationDot aria-hidden="true" />
          <span>Mumbai, India</span>
        </div>

        {/* Copyright */}
        <p className="mt-6 text-xs md:text-sm text-center text-gray-400 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-white transition">
          Designed & Built by Vishank Singh © 2026
        </p>
      </div>
    </footer>
  );
};

export default Footer;
