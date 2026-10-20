import React, { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { FaCode, FaChartLine, FaLayerGroup, FaRobot, FaGraduationCap, FaPalette } from 'react-icons/fa';

const projectList = [
  {
    title: "Saarthi",
    desc: "Enterprise-grade student onboarding and admission platform built around an 8-node LangGraph orchestrator. A two-tier OCR pipeline (GLM-OCR + PaddleOCR) parses 35+ Indian academic and identity documents, while ChromaDB RAG, real-time mentor chat, and strict 5-tier RBAC automate the full admission workflow.",
    tags: ["FastAPI", "Next.js 16", "LangGraph", "ChromaDB", "Socket.IO"],
    icon: <FaRobot />,
    github: "",
    link: "",
    category: "Full-Stack & Agents",
    gridClass: "md:col-span-2"
  },
  {
    title: "Vayam",
    desc: "A full-stack community platform for students and developers — communities, posts, anonymous discussions, Q&A, real-time messaging, notifications, and moderation. Built with Spring Boot 3 and Angular 18 across 145 REST endpoints and 51 Flyway migrations, with PostgreSQL full-text search and JWT + TOTP auth.",
    tags: ["Spring Boot 3", "Angular 18", "PostgreSQL", "WebSockets"],
    icon: <FaLayerGroup />,
    github: "https://github.com/vishank020/Vayam",
    link: "https://vayam-prj.vercel.app/feed",
    category: "Full-Stack",
    gridClass: "md:col-span-1"
  },
  {
    title: "LearnSphere AI",
    desc: "Distributed academic MOOC and LMS with separate LMS and payments microservices. NVIDIA NIM (LLaMA 3.1 70B) auto-generates quizzes from lecture transcripts and powers an in-video AI tutor, alongside STOMP live classrooms, Razorpay checkout with faculty royalty splits, and verifiable PDF certificates.",
    tags: ["Spring Boot 3", "Angular 21", "NVIDIA NIM", "WebSockets", "PostgreSQL"],
    icon: <FaGraduationCap />,
    github: "",
    link: "",
    category: "Full-Stack",
    gridClass: "md:col-span-2"
  },
  {
    title: "FinCoach AI",
    desc: "Chat-first AI financial coach for India. A 7-tool LLM agent reads real transactions, tracks goals, and analyzes spending, streaming responses over SSE while every write action is gated behind an explicit confirmation card. Groq → NVIDIA NIM fallback, Supabase RLS, and 10 Indian languages.",
    tags: ["FastAPI", "Next.js 14", "Supabase", "Groq", "LLM Agents"],
    icon: <FaChartLine />,
    github: "https://github.com/vishank020/fincoach",
    link: "https://fincoachai.vercel.app/",
    category: "AI & Agents",
    gridClass: "md:col-span-1"
  },
  {
    title: "CozyPixels Web",
    desc: "Open-source gallery for 939 cozy wallpapers across Catppuccin, Nord, and One Dark. A build-time pipeline catalogs the collection from GitHub into a 260 KB manifest, shipping as a fully static Next.js site with instant search, a keyboard-accessible lightbox, and zero backend or hosting cost.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4"],
    icon: <FaPalette />,
    github: "https://github.com/vishank020/CozyPixel.web",
    link: "https://vishank020.github.io/CozyPixel.web",
    category: "Frontend",
    gridClass: "md:col-span-1"
  },
  {
    title: "Portfolio Website",
    desc: "This very site — a data-driven React portfolio with a three-palette theme engine (Catppuccin, Nord, One Dark), an interactive terminal with command-based navigation, and a filterable bento project grid. Deployed automatically to GitHub Pages via GitHub Actions.",
    tags: ["React 19", "Tailwind CSS", "Framer Motion", "React Router"],
    icon: <FaCode />,
    github: "https://github.com/vishank020/portfolio-website",
    link: "https://vishank020.github.io/portfolio-website/",
    category: "Frontend",
    gridClass: "md:col-span-2"
  }
];

const categories = ["All", "Full-Stack", "AI & Agents", "Frontend"];

const Projects = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = activeTab === "All"
    ? projectList
    : projectList.filter(p => p.category.includes(activeTab));

  return (
    <m.div 
      initial={{ y: 20, opacity: 0 }} 
      whileInView={{ y: 0, opacity: 1 }} 
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto text-left"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-border pb-6 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Selected <span className="text-primary">Work</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md">
            A showcase of my recent full-stack applications and AI-driven systems.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                activeTab === cat
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid */}
      <m.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((p) => (
            <m.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={p.title}
              className={activeTab === "All" ? p.gridClass : "md:col-span-1"}
            >
              <ProjectCard data={p} />
            </m.div>
          ))}
        </AnimatePresence>
      </m.div>
    </m.div>
  );
};

export default Projects;
