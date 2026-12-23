import React from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import TerminalWidget from '../components/TerminalWidget';

const About = () => {
  return (
    <m.div
      initial={{ opacity: 0, y: 30 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto text-left"
    >
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
        {/* Left: Bio / Text */}
        <div className="flex-1 w-full lg:max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-foreground tracking-tight">
            Who am <span className="text-primary">I?</span>
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I’m Vishank, a final-year B.Tech AI & ML student at TCET, Mumbai, graduating in 2027. The part of AI work I enjoy most is what happens after the demo: making a model safe and dependable enough to put in front of real people.
            </p>
            <p>
              That idea runs through what I build. <span className="text-foreground font-medium">FinCoach AI</span> is a finance agent that has to ask before it changes anything. <span className="text-foreground font-medium">Saarthi</span> lets students complete their whole college admission remotely, from document verification to enrolment, with an assistant that can never make up a fee or a deadline. <span className="text-foreground font-medium">Vayam</span> keeps anonymous posts anonymous by design, not by a checkbox.
            </p>
            <p>
              I work across the stack: FastAPI and Spring Boot on the backend, Next.js and Angular on the front, PostgreSQL and Supabase for data, and Docker and GitHub Actions to ship it. I’m open to AI developer and full-stack roles, part-time or remote.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              to="/resume"
              className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
            >
              View Resume
            </Link>
            <a
              href="https://github.com/vishank020"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-xl border border-border bg-card/50 text-foreground text-sm font-medium flex items-center gap-2 hover:text-primary hover:border-primary hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/vishank-singh"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-xl border border-border bg-card/50 text-foreground text-sm font-medium flex items-center gap-2 hover:text-primary hover:border-primary hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        {/* Right: Terminal Skills Widget */}
        <div className="flex-1 w-full relative group">
          {/* Subtle glow behind terminal */}
          <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-2xl -z-10 group-hover:bg-primary/20 transition-all duration-500" />
          <TerminalWidget />
        </div>
      </div>
    </m.div>
  );
};

export default About;
