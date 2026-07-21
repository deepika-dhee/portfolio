import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { Variants } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  FileText,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Award,
  CheckCircle,
  GitBranch,
  GitFork,
  Star,
  Terminal,
  Users,
  Brain,
  Cpu,
  Layers,
  Eye,
  Menu,
  X,
  Sparkles
} from "lucide-react";
import Loader from "./components/Loader";
import InteractiveSphere from "./components/InteractiveSphere";
import ProjectOverlay from "./components/ProjectOverlay";
import ContactModal from "./app/components/ContactModal";
import {
  GithubIcon,
  LinkedinIcon
} from "./components/SharedPrimitives";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [githubAvatar, setGithubAvatar] = useState("https://avatars.githubusercontent.com/u/105470701?v=4");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Fetch GitHub avatar dynamically, fallback to standard profile if failed
  useEffect(() => {
    fetch("https://api.github.com/users/deepika-dhee")
      .then((res) => res.json())
      .then((data) => {
        if (data.avatar_url) setGithubAvatar(data.avatar_url);
      })
      .catch(() => {});
  }, []);

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Framer Motion Animation Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const cardScaleVariants: Variants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 90, damping: 15 }
    }
  };

  // Simulated 365-day contributions array for grid
  const contributionsGrid = Array.from({ length: 53 * 7 }, (_, i) => {
    const seed = Math.sin(i * 0.12) * Math.cos(i * 0.08);
    if (seed > 0.6) return 4; // Dark green
    if (seed > 0.3) return 3;
    if (seed > 0) return 2;
    if (seed > -0.3) return 1; // Light green
    return 0; // Gray
  });

  const getContributionColor = (val: number) => {
    switch (val) {
      case 1: return "bg-emerald-950/60 border border-emerald-900/10";
      case 2: return "bg-emerald-800/70 border border-emerald-700/10";
      case 3: return "bg-emerald-600/80 border border-emerald-500/10";
      case 4: return "bg-[#22D3EE]/80 border border-[#22D3EE]/10";
      default: return "bg-white/5 border border-white/5";
    }
  };

  return (
    <>
      {/* 1. INITIAL LOADER SCREEN */}
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="relative min-h-screen bg-[#050816] text-[#FFFFFF] overflow-x-hidden font-sans">
          
          {/* BACKGROUND LAYERS */}
          {/* Animated Aurora Glow circles */}
          <div className="fixed top-[-10%] left-[-10%] w-[60%] aspect-square bg-[#3D81E3]/5 blur-[120px] rounded-full pointer-events-none z-0" />
          <div className="fixed bottom-[-10%] right-[-10%] w-[60%] aspect-square bg-[#8B5CF6]/5 blur-[120px] rounded-full pointer-events-none z-0" />
          <div className="fixed top-[40%] right-[10%] w-[50%] aspect-square bg-[#22D3EE]/3 blur-[100px] rounded-full pointer-events-none z-0" />

          {/* SVG Grain filter overlay */}
          <svg className="absolute w-0 h-0 pointer-events-none z-0">
            <defs>
              <filter id="c3-noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
                <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.28 0" />
                <feComposite in2="SourceGraphic" operator="in" result="noise" />
                <feBlend in="SourceGraphic" in2="noise" mode="multiply" />
              </filter>
            </defs>
          </svg>

          {/* Guidelines borders */}
          <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 -translate-x-[calc(50%+36rem)] w-px bg-white/5 z-0" />
          <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 translate-x-[calc(-50%+36rem)] w-px bg-white/5 z-0" />

          {/* STICKY GLASS NAVBAR */}
          <header className="fixed top-0 left-0 right-0 z-40 bg-[#050816]/50 backdrop-blur-md border-b border-white/5 py-4">
            <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
              {/* Logo DP */}
              <div
                onClick={() => handleScrollTo("home")}
                className="cursor-pointer font-heading font-extrabold text-white text-xl flex items-center gap-1.5 hover:opacity-85"
              >
                <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center text-xs font-mono text-[#050816] select-none shadow-[0_0_15px_rgba(61,129,227,0.4)]">
                  DP
                </span>
                <span className="text-sm tracking-wider uppercase font-mono">Deepika</span>
              </div>

              {/* Navigation Links */}
              <nav className="hidden lg:flex items-center gap-6">
                {[
                  { id: "home", label: "Home" },
                  { id: "about", label: "About" },
                  { id: "skills", label: "Skills" },
                  { id: "projects", label: "Projects" },
                  { id: "certificates", label: "Certificates" },
                  { id: "github", label: "GitHub" },
                  { id: "contact", label: "Contact" }
                ].map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleScrollTo(link.id)}
                    className="text-white/70 hover:text-white text-xs font-mono tracking-wider uppercase transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              {/* Action Button */}
              <div className="hidden lg:block">
                <button
                  onClick={() => setIsContactOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-full bg-[#ef4d23] text-white font-semibold text-xs tracking-wider uppercase hover:bg-[#ef4d23]/90 active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-[#ef4d23]/20"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Contact Me
                </button>
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full bg-white/5 border border-white/5 text-white cursor-pointer hover:bg-white/10"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden bg-[#050816]/95 border-b border-white/10 backdrop-blur-xl overflow-hidden"
                >
                  <div className="flex flex-col px-6 py-5 gap-3.5">
                    {[
                      { id: "home", label: "Home" },
                      { id: "about", label: "About" },
                      { id: "skills", label: "Skills" },
                      { id: "projects", label: "Projects" },
                      { id: "certificates", label: "Certificates" },
                      { id: "github", label: "GitHub" },
                      { id: "contact", label: "Contact" }
                    ].map((link) => (
                      <button
                        key={link.id}
                        onClick={() => handleScrollTo(link.id)}
                        className="text-left text-white/70 hover:text-white py-1 text-xs font-mono uppercase tracking-wider transition-colors border-b border-white/5"
                      >
                        {link.label}
                      </button>
                    ))}
                    <div className="pt-2">
                      <a
                        href="/assets/Deepika_Resume.pdf"
                        download="Deepika_Resume.pdf"
                        className="flex justify-center items-center gap-1.5 w-full py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-white/95"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Download Resume
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          {/* HERO SECTION */}
          <section
            id="home"
            className="relative min-h-screen pt-28 pb-16 flex items-center justify-center digital-grid"
          >
            <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              
              {/* Left Column */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="lg:col-span-7 space-y-6 text-left"
              >
                <motion.span
                  variants={itemVariants}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#22D3EE]/25 bg-[#22D3EE]/10 text-xs font-mono font-bold uppercase tracking-widest text-[#22D3EE] shadow-[0_0_15px_rgba(34,211,238,0.15)]"
                >
                  <Brain className="w-3.5 h-3.5 animate-pulse text-[#22D3EE]" />
                  AI & ML Engineering Core
                </motion.span>

                <motion.h1
                  variants={itemVariants}
                  className="text-5xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight leading-[0.95]"
                >
                  Hi, <br />
                  I'm <span
                    className="animate-shiny inline-block"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #091020 0%, #0B2551 12.5%, #A4F4FD 32.5%, #22D3EE 50%, #0B2551 67.5%, #091020 87.5%, #091020 100%)",
                      backgroundSize: "200% auto",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                      WebkitTextFillColor: "transparent",
                      filter: "url(#c3-noise)"
                    }}
                  >Deepika.</span>
                </motion.h1>

                {/* Floating category tags */}
                <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
                  {["Machine Learning", "Computer Vision", "Large Language Models", "Generative AI"].map((lbl) => (
                    <span
                      key={lbl}
                      className="px-3 py-1.5 rounded-lg border border-white/5 bg-white/[0.02] text-white/90 text-xs font-mono"
                    >
                      {lbl}
                    </span>
                  ))}
                </motion.div>

                <motion.p
                  variants={itemVariants}
                  className="text-[#FFFFFF]/65 text-sm md:text-base leading-relaxed max-w-xl"
                >
                  Artificial Intelligence and Machine Learning graduate specializing in Python, TensorFlow, LangChain,
                  Prompt Engineering, Azure AI Studio, Computer Vision, and Generative AI. I build intelligent systems
                  that transform research into practical AI products.
                </motion.p>

                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    onClick={() => handleScrollTo("projects")}
                    className="cursor-pointer flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#3D81E3] hover:bg-[#3D81E3]/90 text-white font-bold text-xs uppercase tracking-wider transition-all hover:scale-103 shadow-lg shadow-[#3D81E3]/15"
                  >
                    View Projects
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="/assets/Deepika_Resume.pdf"
                    download="Deepika_Resume.pdf"
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/5 border border-white/10 hover:border-[#22D3EE]/40 text-white font-semibold text-xs uppercase tracking-wider transition-all hover:scale-103 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#22D3EE]" />
                    Get Resume
                  </a>
                </motion.div>
              </motion.div>

              {/* Right Column */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="lg:col-span-5 relative flex items-center justify-center"
              >
                {/* Floating technology cards overlay details */}
                <div className="absolute top-[10%] left-[-5%] z-25 p-3 rounded-xl border border-white/5 bg-[#0B1120]/75 backdrop-blur-md shadow-2xl flex items-center gap-2 animate-float-slow">
                  <Cpu className="w-4 h-4 text-[#22D3EE]" />
                  <span className="text-[10px] font-mono font-bold text-white tracking-widest uppercase">TFLite Optimized</span>
                </div>
                
                <div className="absolute bottom-[10%] right-[-5%] z-25 p-3 rounded-xl border border-white/5 bg-[#0B1120]/75 backdrop-blur-md shadow-2xl flex items-center gap-2 animate-float-medium">
                  <Layers className="w-4 h-4 text-[#8B5CF6]" />
                  <span className="text-[10px] font-mono font-bold text-white tracking-widest uppercase">LangChain RAG</span>
                </div>

                {/* Rotating vector particle canvas */}
                <InteractiveSphere />
              </motion.div>
            </div>
          </section>

          {/* ABOUT SECTION */}
          <section id="about" className="py-24 relative overflow-hidden bg-[#0B1120]/30 border-y border-white/5">
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              
              {/* Title */}
              <div className="flex flex-col mb-16">
                <span className="text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">PROFILE</span>
                <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white">About Me</h2>
                <div className="h-1 w-16 bg-[#8B5CF6] mt-3 rounded-full" />
              </div>

              {/* Content layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Column 1: Portrait */}
                <div className="lg:col-span-3 liquid-glass p-4 rounded-3xl border border-white/5 relative overflow-hidden group bg-gradient-to-b from-[#3D81E3]/10 to-[#8B5CF6]/10 shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent z-10" />
                  <img
                    src="/assets/deepika.png"
                    alt="Deepika P Portrait"
                    className="w-full aspect-[2/3] object-cover rounded-2xl relative z-0 transition-transform duration-500 group-hover:scale-103"
                  />
                  <div className="absolute bottom-6 left-4 right-4 z-20 text-center">
                    <span className="text-white text-xs font-heading font-bold uppercase tracking-wider block">Deepika P</span>
                    <span className="text-[#22D3EE] text-[9px] font-mono uppercase tracking-widest block mt-0.5">AI/ML ENGINEER</span>
                  </div>
                </div>

                {/* Column 2: Bio & metrics */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-white font-heading font-extrabold text-xl md:text-2xl flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-brand-secondary" />
                      Engineering the Next Gen AI Products
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Artificial Intelligence and Machine Learning graduate passionate about developing scalable AI solutions
                      using Machine Learning, Computer Vision, Large Language Models, Prompt Engineering, and Edge AI.
                    </p>
                    <p className="text-sm text-white/70 leading-relaxed">
                      I enjoy transforming innovative research into production-ready intelligent applications that deliver tangible value.
                    </p>
                  </div>

                  {/* Highlight Metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="liquid-glass p-4 rounded-xl border border-white/5">
                      <span className="text-[10px] font-mono text-[#22D3EE] uppercase block">Academics</span>
                      <span className="text-white font-bold text-sm block mt-1">CGPA 7.8</span>
                      <span className="text-[9px] text-white/50 font-mono uppercase">KRCT, Trichy</span>
                    </div>

                    <div className="liquid-glass p-4 rounded-xl border border-white/5">
                      <span className="text-[10px] font-mono text-[#8B5CF6] uppercase block">Interests</span>
                      <span className="text-white font-bold text-sm block mt-1">Edge Diagnostics</span>
                      <span className="text-[9px] text-white/50 font-mono uppercase">Explainable AI</span>
                    </div>

                    <div className="liquid-glass p-4 rounded-xl border border-white/5">
                      <span className="text-[10px] font-mono text-[#3D81E3] uppercase block">SSLC Score</span>
                      <span className="text-white font-bold text-sm block mt-1">80.2%</span>
                      <span className="text-[9px] text-white/50 font-mono uppercase">GGSM School</span>
                    </div>

                    <div className="liquid-glass p-4 rounded-xl border border-white/5">
                      <span className="text-[10px] font-mono text-[#3D81E3] uppercase block">HSC Score</span>
                      <span className="text-white font-bold text-sm block mt-1">83.4%</span>
                      <span className="text-[9px] text-white/50 font-mono uppercase">GGSM School</span>
                    </div>
                  </div>
                </div>

                {/* Column 3: Timeline */}
                <div className="lg:col-span-4">
                  <div className="liquid-glass p-6 rounded-2xl border border-white/5 relative">
                    <span className="absolute top-0 right-6 transform -translate-y-1/2 px-2.5 py-0.5 bg-[#8B5CF6] text-white font-mono text-[9px] font-bold uppercase rounded-full">
                      Timeline
                    </span>

                    <div className="relative border-l border-white/5 pl-6 space-y-6 pt-2">
                      {[
                        { year: "2022", text: "Started Bachelor of AI & ML" },
                        { year: "2024", text: "Developed Generative AI Projects" },
                        { year: "2025", text: "Built Personalized Tutor Bot" },
                        { year: "2026", text: "Created Explainable Pneumonia Edge AI System" },
                        { year: "Next", text: "Looking for AI Engineer Opportunities" }
                      ].map((item, idx) => (
                        <div key={idx} className="relative">
                          {/* Dot */}
                          <span className="absolute -left-[30px] top-1 w-3 h-3 rounded-full border border-brand-primary bg-[#050816] flex items-center justify-center">
                            {idx === 4 && <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary animate-ping" />}
                          </span>
                          <span className="text-[10px] font-mono font-bold text-brand-secondary uppercase px-1.5 py-0.5 rounded bg-brand-secondary/5 border border-brand-secondary/15">
                            {item.year}
                          </span>
                          <p className="text-xs text-white/80 mt-1.5 font-medium leading-relaxed">{item.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </section>

          {/* SKILLS SECTION */}
          <section id="skills" className="py-24 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              
              {/* Title */}
              <div className="flex flex-col mb-16">
                <span className="text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">TOOLKIT</span>
                <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white">Skills & Stack</h2>
                <div className="h-1 w-16 bg-[#3D81E3] mt-3 rounded-full" />
              </div>

              {/* Skills Category Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "Programming",
                    icon: <Cpu className="w-5 h-5 text-[#3D81E3]" />,
                    skills: ["Python", "Java", "MySQL"]
                  },
                  {
                    title: "Machine Learning",
                    icon: <Brain className="w-5 h-5 text-[#8B5CF6]" />,
                    skills: ["TensorFlow", "TensorFlow Lite", "Scikit-learn", "Transfer Learning"]
                  },
                  {
                    title: "Computer Vision",
                    icon: <Eye className="w-5 h-5 text-[#22D3EE]" />,
                    skills: ["OpenCV", "Grad-CAM"]
                  },
                  {
                    title: "Generative AI",
                    icon: <Sparkles className="w-5 h-5 text-[#8B5CF6]" />,
                    skills: ["Large Language Models", "LangChain", "Prompt Engineering", "Stable Diffusion", "Azure AI Studio", "ChatGPT API"]
                  },
                  {
                    title: "Cloud Services",
                    icon: <Layers className="w-5 h-5 text-[#3D81E3]" />,
                    skills: ["Microsoft Azure"]
                  },
                  {
                    title: "Tools & Git",
                    icon: <Terminal className="w-5 h-5 text-[#22D3EE]" />,
                    skills: ["Git", "GitHub", "Android Studio"]
                  }
                ].map((category, idx) => (
                  <motion.div
                    key={category.title}
                    variants={cardScaleVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={idx * 0.08}
                    className="liquid-glass p-6 rounded-2xl border border-white/5 hover:border-brand-secondary/20 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2.5 mb-6 text-sm font-heading font-bold text-white">
                        {category.icon}
                        <span>{category.title}</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1.5 rounded-lg border border-white/5 bg-white/[0.01] hover:border-brand-secondary/35 text-xs text-white/80 cursor-default"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-white/30 uppercase">
                      <span>COMPILED</span>
                      <span>0x{(category.skills.length * 6).toString(16).toUpperCase()}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          </section>

          {/* FEATURED PROJECTS SECTION */}
          <section id="projects" className="py-24 relative overflow-hidden bg-[#0B1120]/10 border-y border-white/5">
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              
              {/* Title */}
              <div className="flex flex-col mb-16">
                <span className="text-xs font-mono text-[#8B5CF6] tracking-widest uppercase mb-2">CASE STUDIES</span>
                <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white">Featured Projects</h2>
                <div className="h-1 w-16 bg-[#22D3EE] mt-3 rounded-full" />
              </div>

              {/* Projects cards listing */}
              <div className="space-y-6">
                {[
                  {
                    id: "pneumonia-detection",
                    title: "Lightweight & Explainable Deep Learning — Pneumonia Detection on Edge",
                    desc: "Developed a MobileNetV2-based pneumonia classification model Quantized in TFLite and deployed inside Android devices with Grad-CAM activation mapping overlays for medical transparency.",
                    tech: ["TensorFlow", "TFLite", "Android Studio", "Grad-CAM", "XAI"],
                    accent: "hover:border-[#22D3EE]/30"
                  },
                  {
                    id: "tutor-bot",
                    title: "Personalized Tutor Bot",
                    desc: "Built a context-aware tutoring companion using LangChain pipelines and LLMs capable of retrieving course syllabus items dynamically from vector memories.",
                    tech: ["LangChain", "LLMs", "Prompt Engineering", "Python", "RAG"],
                    accent: "hover:border-[#8B5CF6]/30"
                  },
                  {
                    id: "text-to-image",
                    title: "Text-to-Image Transformation using Generative AI",
                    desc: "Constructed text-to-image latent diffusion pipelines using Stable Diffusion to analyze tokenizer grids and denoising steps.",
                    tech: ["Stable Diffusion", "Diffusion Models", "NLP", "Python"],
                    accent: "hover:border-[#3D81E3]/30"
                  }
                ].map((proj, idx) => (
                  <motion.div
                    key={proj.id}
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className={`liquid-glass p-8 rounded-2xl border border-white/5 hover:bg-white/[0.02] shadow-xl relative overflow-hidden group transition-all duration-300 ${proj.accent}`}
                  >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-brand-primary/3 via-transparent to-transparent pointer-events-none" />

                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
                      <div className="space-y-4 max-w-2xl">
                        <span className="text-[10px] font-mono text-[#22D3EE] uppercase tracking-widest font-bold">
                          Project 0{idx + 1}
                        </span>
                        <h3 className="text-xl md:text-2xl font-heading font-extrabold text-white group-hover:text-[#22D3EE] transition-colors">
                          {proj.title}
                        </h3>
                        <p className="text-sm text-white/70 leading-relaxed">{proj.desc}</p>
                        
                        <div className="flex flex-wrap gap-2 pt-1">
                          {proj.tech.map((tag) => (
                            <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-white/50">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => setSelectedProjectId(proj.id)}
                        className="cursor-pointer group flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10 hover:border-white/20 transition-all active:scale-[0.98] select-none whitespace-nowrap"
                      >
                        Explore Details
                        <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-[2px]" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          </section>

          {/* CERTIFICATIONS SECTION */}
          <section id="certificates" className="py-24 relative overflow-hidden bg-brand-bg">
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              
              {/* Title */}
              <div className="flex flex-col mb-16">
                <span className="text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">CERTIFICATIONS</span>
                <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white">Certifications</h2>
                <div className="h-1 w-16 bg-[#8B5CF6] mt-3 rounded-full" />
              </div>

              {/* Certifications Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Microsoft Azure Fundamentals (AZ-900)",
                    issuer: "Microsoft",
                    desc: "Certified in cloud concepts, Azure architecture components, and deploying machine learning services to remote systems."
                  },
                  {
                    title: "Applied Generative AI",
                    issuer: "Core Stack Systems",
                    desc: "Developed agentic LangChain sequences, Prompt pipelines, and connected ChatGPT APIs to custom datasets."
                  },
                  {
                    title: "Copilot Foundations",
                    issuer: "Partner Network",
                    desc: "Specialized in AI-assisted developer environments, prompt structures, and automations."
                  }
                ].map((cert, idx) => (
                  <motion.div
                    key={cert.title}
                    variants={cardScaleVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={idx * 0.1}
                    className="liquid-glass p-6 rounded-2xl border border-white/5 hover:border-brand-secondary/20 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-6">
                        <span className="p-3 rounded-xl bg-brand-primary/10 border border-brand-primary/20 text-[#22D3EE] group-hover:scale-105 transition-transform">
                          <Award className="w-5 h-5" />
                        </span>
                        <span className="flex items-center gap-1 text-[9px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/15">
                          <CheckCircle className="w-2.5 h-2.5" /> VERIFIED
                        </span>
                      </div>

                      <h3 className="text-base font-heading font-extrabold text-white group-hover:text-brand-secondary transition-colors leading-snug">
                        {cert.title}
                      </h3>
                      <span className="text-[10px] font-mono text-white/50 block mt-1">{cert.issuer}</span>
                      
                      <p className="text-xs text-white/60 leading-relaxed mt-4">
                        {cert.desc}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-white/5">
                      <a
                        href="https://www.linkedin.com/in/deepika-panneer-selvam-a71b25257"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 text-white font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Verify Credential
                        <ExternalLink className="w-3.5 h-3.5 text-brand-secondary" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          </section>

          {/* GITHUB INTEGRATION DASHBOARD */}
          <section id="github" className="py-24 relative overflow-hidden bg-[#0B1120]/20 border-t border-white/5">
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              
              {/* Title */}
              <div className="flex flex-col mb-16">
                <span className="text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">GITHUB PROFILE</span>
                <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white">GitHub Activity</h2>
                <div className="h-1 w-16 bg-[#3D81E3] mt-3 rounded-full" />
              </div>

              {/* Grid Dashboard */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Profile Widget */}
                <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
                  <div className="liquid-glass p-5 rounded-2xl border border-white/5 flex items-center gap-4 relative overflow-hidden">
                    <img
                      src={githubAvatar}
                      alt="Avatar"
                      className="w-14 h-14 rounded-full border border-white/10"
                    />
                    <div className="space-y-1">
                      <span className="text-sm font-heading font-extrabold text-white block">@deepika-dhee</span>
                      <p className="text-[10px] text-white/50 font-mono">Mayiladuthurai, India</p>
                      <div className="flex items-center gap-2.5 pt-1">
                        <span className="flex items-center gap-1 text-[9px] font-mono text-white/60">
                          <Users className="w-3.5 h-3.5 text-[#22D3EE]" /> 12 followers
                        </span>
                        <span className="flex items-center gap-1 text-[9px] font-mono text-white/60">
                          <GitBranch className="w-3.5 h-3.5 text-[#8B5CF6]" /> 8 repos
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="liquid-glass p-5 rounded-2xl border border-white/5 space-y-4">
                    <span className="text-[10px] font-mono font-bold uppercase text-white/50 tracking-wider">Top Languages</span>
                    <div className="space-y-3 font-mono text-[11px] text-white/70">
                      {[
                        { name: "Python", val: 65, color: "bg-[#3D81E3]" },
                        { name: "Java", val: 15, color: "bg-amber-600" },
                        { name: "MySQL", val: 12, color: "bg-[#22D3EE]" },
                        { name: "Other", val: 8, color: "bg-[#8B5CF6]" }
                      ].map((lang) => (
                        <div key={lang.name} className="space-y-1">
                          <div className="flex justify-between">
                            <span>{lang.name}</span>
                            <span>{lang.val}%</span>
                          </div>
                          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className={`h-full ${lang.color}`} style={{ width: `${lang.val}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Contribution graph & pinned repos */}
                <div className="lg:col-span-8 space-y-6">
                  
                  {/* Calendar */}
                  <div className="liquid-glass p-5 rounded-2xl border border-white/5 space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-mono text-white/40">
                      <span>CONTRIBUTION MATRIX</span>
                      <span>1,240 COMMITS</span>
                    </div>

                    <div className="overflow-x-auto pb-1">
                      <div className="grid grid-flow-col grid-rows-7 gap-[3px] h-[75px] min-w-[620px]">
                        {contributionsGrid.map((c, idx) => (
                          <div
                            key={idx}
                            className={`w-[9px] h-[9px] rounded-[1px] hover:scale-120 transition-all ${getContributionColor(c)}`}
                            title={`${c * 2 || 0} commits`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pinned Repository widgets */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        name: "pneumonia-detection-edge",
                        desc: "Quantized chest pneumonia deep network diagnostic models deploying MobileNetV2 features locally on Android.",
                        lang: "Python",
                        stars: 8,
                        forks: 2
                      },
                      {
                        name: "personalized-tutor-bot",
                        desc: "LangChain EdTech tutoring chatbots connected to vector indexing embeddings schemas.",
                        lang: "Python",
                        stars: 12,
                        forks: 3
                      }
                    ].map((repo) => (
                      <a
                        key={repo.name}
                        href={`https://github.com/deepika-dhee/${repo.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-glass p-5 rounded-xl border border-white/5 hover:border-[#22D3EE]/20 block space-y-3 transition-colors"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-white font-mono">{repo.name}</span>
                          <div className="flex gap-2 text-[10px] text-white/40">
                            <span className="flex items-center gap-0.5"><Star className="w-3 h-3 text-[#8B5CF6]" /> {repo.stars}</span>
                            <span className="flex items-center gap-0.5"><GitFork className="w-3 h-3" /> {repo.forks}</span>
                          </div>
                        </div>
                        <p className="text-[11px] text-white/60 line-clamp-2 leading-relaxed">{repo.desc}</p>
                        <span className="text-[9px] font-mono text-[#3D81E3] block pt-1">{repo.lang}</span>
                      </a>
                    ))}
                  </div>

                </div>

              </div>

            </div>
          </section>

          {/* CONTACT SECTION */}
          <section id="contact" className="py-24 relative overflow-hidden bg-brand-bg border-t border-white/5">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] rounded-full bg-[#3D81E3]/5 blur-[100px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
              
              <div className="liquid-glass p-8 md:p-16 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden max-w-4xl mx-auto space-y-8">
                {/* Top glow stroke */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-brand-secondary via-brand-accent to-brand-primary rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)]" />

                <div className="space-y-4">
                  <span className="text-xs font-mono text-brand-secondary tracking-widest uppercase">GET IN TOUCH</span>
                  <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white leading-tight">
                    Let's Build Intelligent <br />
                    <span className="bg-gradient-to-r from-[#22D3EE] via-[#8B5CF6] to-[#3D81E3] bg-clip-text text-transparent">
                      AI Solutions Together
                    </span>
                  </h2>
                </div>

                <p className="text-[#FFFFFF]/65 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
                  I am currently seeking AI Engineer, Machine Learning Developer, and Data Science opportunities where I can apply my deep learning, NLP, and RAG bot expertise to resolve business pipelines.
                </p>

                {/* Direct info widgets */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto py-4">
                  <div className="liquid-glass p-3.5 rounded-xl border border-white/5 flex flex-col items-center gap-1.5">
                    <Mail className="w-4 h-4 text-[#22D3EE]" />
                    <span className="text-[9px] font-mono text-white/40 uppercase">Email</span>
                    <a href="mailto:deepikadeepika2k24@gmail.com" className="text-xs font-semibold text-white hover:text-[#22D3EE]">
                      deepikadeepika2k24@gmail.com
                    </a>
                  </div>

                  <div className="liquid-glass p-3.5 rounded-xl border border-white/5 flex flex-col items-center gap-1.5">
                    <Phone className="w-4 h-4 text-[#8B5CF6]" />
                    <span className="text-[9px] font-mono text-white/40 uppercase">Phone</span>
                    <a href="tel:+916379245464" className="text-xs font-semibold text-white hover:text-[#8B5CF6]">
                      +91 6379245464
                    </a>
                  </div>

                  <div className="liquid-glass p-3.5 rounded-xl border border-white/5 flex flex-col items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#3D81E3]" />
                    <span className="text-[9px] font-mono text-white/40 uppercase">Location</span>
                    <span className="text-xs font-semibold text-white">Mayiladuthurai, India</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="https://www.linkedin.com/in/deepika-panneer-selvam-a71b25257"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#3D81E3] hover:bg-[#3D81E3]/95 text-white font-bold text-xs uppercase tracking-wider hover:scale-103 shadow-lg shadow-[#3D81E3]/15 cursor-pointer"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    LinkedIn
                  </a>

                  <a
                    href="https://github.com/deepika-dhee"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-[#22D3EE]/40 text-white font-bold text-xs uppercase tracking-wider hover:scale-103 cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4 text-[#22D3EE]" />
                    GitHub
                  </a>

                  <a
                    href="/assets/Deepika_Resume.pdf"
                    download="Deepika_Resume.pdf"
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-[#8B5CF6]/40 text-white font-bold text-xs uppercase tracking-wider hover:scale-103 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#8B5CF6]" />
                    Get Resume
                  </a>
                </div>

              </div>

            </div>
          </section>

          {/* FOOTER */}
          <footer className="py-12 border-t border-white/5 text-center relative z-10">
            <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] font-mono text-white/30 uppercase tracking-widest">
              <div>
                Designed & Developed by <span className="text-white font-semibold">Deepika P</span> &copy; {new Date().getFullYear()}
              </div>

              <div className="flex items-center gap-2">
                <span>React</span>
                <span>&bull;</span>
                <span>TypeScript</span>
                <span>&bull;</span>
                <span>Tailwind CSS</span>
                <span>&bull;</span>
                <span>Framer Motion</span>
              </div>
            </div>
          </footer>

          {/* PROJECT CASE STUDIES FULL SCREEN OVERLAYS */}
          <AnimatePresence>
            {selectedProjectId && (
              <ProjectOverlay
                projectId={selectedProjectId}
                onClose={() => setSelectedProjectId(null)}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {isContactOpen && (
              <ContactModal
                isOpen={isContactOpen}
                onClose={() => setIsContactOpen(false)}
              />
            )}
          </AnimatePresence>

        </div>
      )}
    </>
  );
}
