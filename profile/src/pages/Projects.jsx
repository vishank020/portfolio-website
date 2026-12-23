import React, { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { FaCode, FaChartLine, FaLayerGroup, FaRobot, FaGraduationCap, FaPalette } from 'react-icons/fa';

const projectList = [
  {
    title: "Saarthi",
    what: "A platform that lets students complete their entire college admission remotely: fill in the form, upload documents, get them verified, pay fees and talk to mentors, without a single trip to campus.",
    why: "Admission still means queues, photocopies and repeat visits, while staff check piles of messy document scans by hand. And every answer a student gets about fees or deadlines has to be right.",
    how: "A three-tier pipeline (PDF text layer, then GLM-OCR + Qwen, then PaddleOCR) reads and checks 35 Indian document types, masking Aadhaar numbers the moment they arrive. The built-in assistant runs on a deterministic 8-node LangGraph graph so it can't invent a policy, and 5-role access control keeps students, mentors and admins in their lanes across 158 endpoints.",
    tags: ["FastAPI", "Next.js 16", "LangGraph", "PaddleOCR", "ChromaDB"],
    icon: <FaRobot />,
    github: "https://github.com/chetanyadav1606/Saarthi",
    link: "",
    category: "Full-Stack & Agents",
    gridClass: "md:col-span-2"
  },
  {
    title: "Vayam",
    what: "A community platform for students and developers: communities, posts, Q&A, real-time messages and anonymous posting. Vayam is Sanskrit for \"we\".",
    why: "Anonymity only matters if it can't leak. Most apps treat it as a flag on a post, and one careless query exposes the author.",
    how: "Anonymous authors live in a separate table that no public query ever joins. When my own security review still found 3 leaks, I fixed each one with a test that failed first. Spring Boot 4 and Angular 21 over 143 endpoints, tested against a real PostgreSQL database.",
    tags: ["Spring Boot 4", "Angular 21", "PostgreSQL", "WebSockets", "Docker"],
    icon: <FaLayerGroup />,
    github: "https://github.com/vishank020/Vayam",
    link: "https://vayam-prj.vercel.app/feed",
    category: "Full-Stack",
    gridClass: "md:col-span-1"
  },
  {
    title: "LearnSphere AI",
    what: "A college-first learning platform with courses, live classrooms, AI-made quizzes, verifiable certificates, and paid courses that send royalties to the teachers who made them.",
    why: "Payments are where a learning platform breaks in real life. A retried webhook should never enrol a student twice, and an AI tutor should stick to the course instead of guessing.",
    how: "A separate payments service verifies every Razorpay signature and refuses anything it can't verify, with one ledger row per payment so replays can't duplicate an enrolment. NVIDIA NIM (Llama 3.1 70B) turns lesson transcripts into quizzes and powers a tutor grounded in the course. About 1,200 tests cover it.",
    tags: ["Spring Boot 3.5", "Angular 21", "NVIDIA NIM", "Razorpay", "WebSockets"],
    icon: <FaGraduationCap />,
    github: "",
    link: "",
    category: "Full-Stack",
    gridClass: "md:col-span-2"
  },
  {
    title: "FinCoach AI",
    what: "A chat-first money coach for India. Ask about your spending in any of 10 Indian languages and an AI agent answers from your real transactions.",
    why: "An AI that can touch your money should never act on its own. Letting an LLM write to your data is exactly where most agent demos get scary.",
    how: "The 7-tool agent can read freely, but every change it proposes becomes a server-side pending action you confirm. It runs exactly once and expires after 15 minutes. Groq with an NVIDIA NIM fallback, Supabase row-level security, and 387 backend tests at 95% coverage.",
    tags: ["FastAPI", "Next.js 14", "Supabase", "Groq", "LLM Agents"],
    icon: <FaChartLine />,
    github: "https://github.com/vishank020/fincoach",
    link: "https://fincoachai.vercel.app/",
    category: "AI & Agents",
    gridClass: "md:col-span-1"
  },
  {
    title: "CozyPixels Web",
    what: "A free gallery of 939 cozy wallpapers in Catppuccin, Nord and One Dark, with instant search and one-click downloads.",
    why: "The collection sat in a 1 GB GitHub repo that was painful to browse, and a gallery of free wallpapers shouldn't come with a server bill.",
    how: "At build time a script walks the repo with GitHub's Trees API and writes a 260 KB catalogue. The site ships fully static on GitHub Pages, with images from the jsDelivr CDN: no backend, no database, nothing to pay for.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4"],
    icon: <FaPalette />,
    github: "https://github.com/vishank020/CozyPixel.web",
    link: "https://vishank020.github.io/CozyPixel.web",
    category: "Frontend",
    gridClass: "md:col-span-1"
  },
  {
    title: "Portfolio Website",
    what: "The site you're on: three switchable themes, a terminal you can actually type commands into, and this filterable project grid.",
    why: "A portfolio is often the first thing a recruiter opens, so it should load fast and show how I build, not only list what I've built.",
    how: "React 19 on Vite, with the saved theme applied before the first paint so it never flashes. Hash routing keeps links working on GitHub Pages, Google Analytics counts visits per page, and GitHub Actions tests and deploys every push.",
    tags: ["React 19", "Vite", "Tailwind CSS", "Framer Motion"],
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
