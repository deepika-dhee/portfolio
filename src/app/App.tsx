import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import {
  ChevronRight,
  Cpu,
  Brain,
  Mail,
  Phone,
  MapPin,
  Award,
  Terminal,
  Layers,
  FileText,
  ArrowUpRight
} from "lucide-react";
import Navbar from "./components/Navbar";
import ContactModal from "./components/ContactModal";
import ProjectOverlay from "../components/ProjectOverlay";
import { GithubIcon, LinkedinIcon } from "../components/SharedPrimitives";

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [githubAvatar, setGithubAvatar] = useState("https://avatars.githubusercontent.com/u/105470701?v=4");

  // Fetch GitHub avatar dynamically
  useEffect(() => {
    fetch("https://api.github.com/users/deepika-dhee")
      .then((res) => res.json())
      .then((data) => {
        if (data.avatar_url) setGithubAvatar(data.avatar_url);
      })
      .catch(() => {});
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Simulated GitHub Contributions Grid
  const contributionsGrid = Array.from({ length: 53 * 7 }, (_, i) => {
    const seed = Math.sin(i * 0.15) * Math.cos(i * 0.1);
    if (seed > 0.6) return 4;
    if (seed > 0.35) return 3;
    if (seed > 0.05) return 2;
    if (seed > -0.2) return 1;
    return 0;
  });

  const getContributionColor = (val: number) => {
    switch (val) {
      case 1: return "bg-orange-100 border border-orange-200/20";
      case 2: return "bg-orange-300 border border-orange-400/20";
      case 3: return "bg-orange-500 border border-orange-600/20";
      case 4: return "bg-[#ef4d23] border border-[#ef4d23]/20";
      default: return "bg-neutral-200/50 border border-neutral-300/10";
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#62c1e5] p-3 sm:p-4 font-sans select-none antialiased text-neutral-800">
      
      {/* ========================================== */}
      {/* 1. HERO SECTION */}
      {/* ========================================== */}
      <div id="home" className="relative w-full h-[calc(100vh-24px)] sm:h-[calc(100vh-32px)] overflow-hidden bg-[#d9d9d9] rounded-2xl sm:rounded-3xl border border-neutral-300/20 shadow-sm">
        
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disableRemotePlayback
          webkit-playsinline="true"
          x5-playsinline="true"
          poster="https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1600&q=60"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260424_064411_9e9d7f84-9277-41f4-ab10-59172d89e6be.mp4"
        />

        {/* Overlay color */}
        <div className="absolute inset-0 bg-white/10 z-0 pointer-events-none" />

        {/* Foreground Content */}
        <div className="relative z-10 flex flex-col h-full">
          
          <Navbar onOpenContact={() => setIsContactOpen(true)} />

          {/* Vertically Centered Text block */}
          <div className="flex-1 flex flex-col items-center justify-center px-4 pb-16 sm:pb-20 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 bg-white/70 backdrop-blur-md rounded-full px-5 py-2 shadow-sm text-base sm:text-lg text-neutral-900 font-heading font-extrabold border border-white/60 tracking-wider uppercase">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ef4d23] animate-pulse" />
              <span>Deepika P</span>
            </div>

            {/* Title */}
            <h1
              style={{
                fontSize: "clamp(36px, 8vw, 72px)",
                lineHeight: "1.05",
                fontWeight: 500,
                letterSpacing: "-0.02em"
              }}
              className="mt-5 sm:mt-6 max-w-4xl text-neutral-900 leading-none select-none text-center"
            >
              Shaping{" "}
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                  fontWeight: 400
                }}
                className="text-neutral-900"
              >
                AI & ML
              </span>{" "}
              <br className="hidden sm:inline" />
              of tomorrow
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontSize: "clamp(13px, 3.5vw, 16px)"
              }}
              className="mt-4 sm:mt-5 text-neutral-700 font-medium px-2 max-w-xl leading-relaxed"
            >
              Artificial Intelligence and Machine Learning graduate specializing in Python, TensorFlow, LangChain,
              Prompt Engineering, Azure AI Studio, Computer Vision, and Generative AI.
            </p>

            {/* CTA Action */}
            <button
              onClick={() => handleScrollTo("projects")}
              className="cursor-pointer mt-6 sm:mt-7 inline-flex items-center gap-3 bg-[#0b0f1a] hover:bg-[#0b0f1a]/95 text-white rounded-full pl-6 sm:pl-7 pr-2 py-2 sm:py-2.5 text-[14px] font-semibold tracking-wide transition-all shadow-md shadow-black/10"
            >
              <span>Explore Projects</span>
              <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <ChevronRight className="w-4 h-4 text-white" />
              </span>
            </button>
          </div>

        </div>

      </div>

      {/* ========================================== */}
      {/* 2. ABOUT ME SECTION */}
      {/* ========================================== */}
      <section
        id="about"
        className="bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 w-full max-w-[880px] mx-auto mt-20 sm:mt-24 border border-white/60 shadow-lg relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-orange-500/5 to-transparent pointer-events-none" />

        {/* Section Header */}
        <div className="flex items-center justify-between pb-5 border-b border-neutral-300/40 mb-8">
          <span className="text-[10px] font-mono tracking-widest text-[#ef4d23] font-extrabold uppercase">
            01 &bull; Profile
          </span>
          <span className="text-xs text-neutral-500 font-semibold font-mono">Mayiladuthurai, India</span>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Portrait Photo */}
          <div className="md:col-span-4 bg-white/60 backdrop-blur-md pt-3 px-3 pb-0 rounded-2xl border border-white/70 relative overflow-hidden group shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent z-10 pointer-events-none" />
            <img
              src="/assets/deepika.png"
              alt="Deepika"
              className="w-full aspect-[4/5] object-cover object-bottom rounded-t-xl rounded-b-none relative z-0 transition-transform duration-500 group-hover:scale-[1.15] scale-[1.08] origin-bottom"
            />
            <div className="absolute bottom-5 left-4 right-4 z-20 text-center">
              <h4 className="text-white text-lg sm:text-xl font-heading font-extrabold tracking-wider uppercase drop-shadow-sm">
                Deepika P
              </h4>
            </div>
          </div>

          {/* Description & metrics */}
          <div className="md:col-span-8 space-y-6">
            <div className="space-y-4">
              <h3 className="text-neutral-900 font-heading font-extrabold text-2xl tracking-tight">
                Transforming complex research into production-ready intelligent applications.
              </h3>
              <p className="text-neutral-700 text-sm leading-relaxed">
                Artificial Intelligence and Machine Learning graduate passionate about developing scalable AI solutions
                using Machine Learning, Computer Vision, Large Language Models, Prompt Engineering, and Edge AI.
              </p>
            </div>

            {/* Metrics cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white/75 backdrop-blur-md p-4 rounded-xl border border-white/70 shadow-sm flex flex-col justify-between hover:bg-white/90 transition-all">
                <span className="text-[10px] font-mono text-neutral-600 font-bold uppercase">B.E. AI & ML</span>
                <span className="text-neutral-900 font-bold text-base mt-2">CGPA 7.8</span>
                <span className="text-[9px] text-neutral-600 font-mono mt-0.5">K. Ramakrishnan College of Tech. (22-26)</span>
              </div>

              <div className="bg-white/75 backdrop-blur-md p-4 rounded-xl border border-white/70 shadow-sm flex flex-col justify-between hover:bg-white/90 transition-all">
                <span className="text-[10px] font-mono text-[#ef4d23] font-bold uppercase">HSC (12th Grade)</span>
                <span className="text-neutral-900 font-bold text-base mt-2">83.4%</span>
                <span className="text-[9px] text-neutral-600 font-mono mt-0.5">GGSM Matriculation School (21-22)</span>
              </div>

              <div className="bg-white/75 backdrop-blur-md p-4 rounded-xl border border-white/70 shadow-sm flex flex-col justify-between hover:bg-white/90 transition-all">
                <span className="text-[10px] font-mono text-neutral-600 font-bold uppercase">SSLC (10th Grade)</span>
                <span className="text-neutral-900 font-bold text-base mt-2">80.2%</span>
                <span className="text-[9px] text-neutral-600 font-mono mt-0.5">GGSM Matriculation School (19-20)</span>
              </div>
            </div>

            {/* Education Timeline */}
            <div className="pt-6 border-t border-neutral-300/40 space-y-4">
              <span className="text-[10px] font-mono text-neutral-500 font-bold uppercase tracking-wider block">
                Academic Milestones
              </span>

              <div className="relative border-l-2 border-neutral-300 pl-5 space-y-5 py-1 text-xs text-neutral-700 font-medium">
                {[
                  { year: "2019–2020", text: "Completed SSLC (80.2%) at Guru Gnana Sambandar Mission School, Mayiladuthurai" },
                  { year: "2021–2022", text: "Completed HSC (83.4%) at Guru Gnana Sambandar Mission School, Mayiladuthurai" },
                  { year: "2022–2026", text: "Pursuing B.E. Artificial Intelligence & Machine Learning at K. Ramakrishnan College of Technology (CGPA 7.8)" },
                  { year: "2026", text: "Seeking opportunities as an AI/ML Engineer / Data Science Developer" }
                ].map((item, index) => (
                  <div key={index} className="relative">
                    {/* Ring dot */}
                    <span className="absolute -left-[27px] top-1 w-2.5 h-2.5 rounded-full border-2 border-[#ef4d23] bg-[#f5f2ee]" />
                    <span className="text-[10px] font-mono font-bold text-[#ef4d23]">{item.year}</span>
                    <p className="mt-1 text-neutral-800 font-semibold leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 3. SKILLS SECTION */}
      {/* ========================================== */}
      <section
        id="skills"
        className="bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 w-full max-w-[880px] mx-auto mt-6 sm:mt-8 border border-white/60 shadow-lg relative overflow-hidden"
      >
        <div className="flex items-center justify-between pb-5 border-b border-neutral-100 mb-8">
          <span className="text-[10px] font-mono tracking-widest text-[#ef4d23] font-extrabold uppercase">
            02 &bull; Skills
          </span>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: "Core Programming",
              icon: <Terminal className="w-5 h-5 text-[#ef4d23]" />,
              items: ["Python", "Java", "MySQL", "Git & GitHub"]
            },
            {
              title: "Machine Learning / CV",
              icon: <Cpu className="w-5 h-5 text-[#ef4d23]" />,
              items: ["TensorFlow", "TensorFlow Lite", "OpenCV", "Grad-CAM", "Transfer Learning", "Scikit-Learn"]
            },
            {
              title: "Generative AI / LLMs",
              icon: <Brain className="w-5 h-5 text-[#ef4d23]" />,
              items: ["Large Language Models", "LangChain Prompt Chains", "Stable Diffusion Synthesis", "Azure AI Studio", "ChatGPT API"]
            },
            {
              title: "Cloud & Dev Environments",
              icon: <Layers className="w-5 h-5 text-[#ef4d23]" />,
              items: ["Microsoft Azure Cloud", "Android Studio IDE", "VS Code", "Jupyter Notebooks"]
            }
          ].map((cat) => (
            <div key={cat.title} className="bg-white/75 backdrop-blur-md p-5 rounded-2xl border border-white/70 shadow-sm flex flex-col justify-between hover:bg-white/90 hover:shadow-md transition-all duration-300">
              <div>
                <div className="flex items-center gap-2 mb-4 font-heading font-extrabold text-neutral-900">
                  {cat.icon}
                  <span>{cat.title}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((it) => (
                    <span
                      key={it}
                      className="px-2.5 py-1 bg-white/85 backdrop-blur-sm border border-white/80 text-[11px] font-semibold text-neutral-800 rounded-md shadow-xs"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* 4. FEATURED PROJECTS SECTION */}
      {/* ========================================== */}
      <section
        id="projects"
        className="bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 w-full max-w-[880px] mx-auto mt-6 sm:mt-8 border border-white/60 shadow-lg relative overflow-hidden"
      >
        <div className="flex items-center justify-between pb-5 border-b border-neutral-300/40 mb-8">
          <span className="text-[10px] font-mono tracking-widest text-[#ef4d23] font-extrabold uppercase">
            03 &bull; Projects
          </span>
        </div>

        {/* Project list cards */}
        <div className="space-y-4">
          {[
            {
              id: "pneumonia-detection",
              title: "Explainable Pneumonia Detection on Edge",
              desc: "Deploying quantized INT8 MobileNetV2 chest radiograph classification networks locally inside mobile devices using Grad-CAM attention mapping overlays.",
              tech: ["TensorFlow", "TFLite", "Android Studio", "Grad-CAM"],
              accent: "hover:border-[#ef4d23]",
              githubUrl: "https://github.com/deepika-dhee"
            },
            {
              id: "tutor-bot",
              title: "Personalized Tutor Bot Companion",
              desc: "Conversational RAG bot utilizing LangChain prompt buffers and vector search indexes to query course syllabus structures.",
              tech: ["LangChain", "LLMs", "Python", "RAG"],
              accent: "hover:border-[#ef4d23]",
              githubUrl: "https://github.com/deepika-dhee/Personalized-Tutor-Bot"
            },
            {
              id: "text-to-image",
              title: "Text-to-Image Generation (Stable Diffusion)",
              desc: "Synthesizing unconditional pixel representations from token guidance arrays, comparing sampler velocities.",
              tech: ["Stable Diffusion", "Diffusion Models", "Python"],
              accent: "hover:border-[#ef4d23]",
              githubUrl: "https://github.com/deepika-dhee/text-image-transform"
            }
          ].map((proj, idx) => (
            <div
              key={proj.id}
              className={`bg-white/75 backdrop-blur-md p-6 rounded-2xl border border-white/70 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-300 hover:bg-white/90 hover:shadow-md ${proj.accent}`}
            >
              <div className="space-y-2">
                <span className="text-[9px] font-mono font-bold text-[#ef4d23] uppercase">
                  Project 0{idx + 1}
                </span>
                <h3 className="text-base font-heading font-extrabold text-neutral-900">
                  {proj.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed max-w-xl">
                  {proj.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.tech.map((t) => (
                    <span key={t} className="px-2 py-0.5 bg-white/80 border border-white/80 text-[9px] font-mono text-neutral-800 rounded font-semibold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={proj.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer group inline-flex items-center justify-center gap-2 bg-[#0b0f1a] hover:bg-neutral-800 text-white font-semibold text-xs uppercase tracking-wider pl-4 pr-1.5 py-1.5 rounded-full transition-all shrink-0"
              >
                <span>Launch</span>
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <ChevronRight className="w-3.5 h-3.5 text-white" />
                </span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* 5. CERTIFICATIONS SECTION */}
      {/* ========================================== */}
      <section
        id="certificates"
        className="bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 w-full max-w-[880px] mx-auto mt-6 sm:mt-8 border border-white/60 shadow-lg relative overflow-hidden"
      >
        <div className="flex items-center justify-between pb-5 border-b border-neutral-100 mb-8">
          <span className="text-[10px] font-mono tracking-widest text-[#ef4d23] font-extrabold uppercase">
            04 &bull; Certifications
          </span>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              title: "Microsoft Azure Fundamentals",
              issuer: "Microsoft",
              id: "AZ-900"
            },
            {
              title: "Applied Generative AI",
              issuer: "Core Stack Systems",
              id: "Credential"
            },
            {
              title: "Copilot Foundations",
              issuer: "Partner Network",
              id: "Certificate"
            }
          ].map((c) => (
            <div key={c.title} className="bg-white/75 backdrop-blur-md p-5 rounded-2xl border border-white/70 shadow-sm flex flex-col justify-between min-h-[160px] group hover:bg-white/90 hover:border-[#ef4d23]/40 hover:shadow-md transition-all">
              <div>
                <Award className="w-5 h-5 text-[#ef4d23] mb-3" />
                <h4 className="text-xs font-heading font-extrabold text-neutral-900 leading-snug">
                  {c.title}
                </h4>
                <span className="text-[10px] text-neutral-400 font-mono mt-1 block">{c.issuer}</span>
              </div>

              <a
                href="https://www.linkedin.com/in/deepika-panneer-selvam-a71b25257"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-between text-[9px] font-mono font-bold text-neutral-500 group-hover:text-[#ef4d23] transition-colors border-t border-neutral-200/50 pt-2.5"
              >
                <span>{c.id}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* 6. GITHUB CONTRIBUTION GRAPH */}
      {/* ========================================== */}
      <section
        id="github"
        className="bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 w-full max-w-[880px] mx-auto mt-6 sm:mt-8 border border-white/60 shadow-lg relative overflow-hidden"
      >
        <div className="flex items-center justify-between pb-5 border-b border-neutral-300/40 mb-8">
          <span className="text-[10px] font-mono tracking-widest text-[#ef4d23] font-extrabold uppercase">
            05 &bull; GitHub Profile
          </span>
          <span className="text-xs text-neutral-500 font-semibold font-mono">@deepika-dhee</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Avatar & stats */}
          <div className="md:col-span-4 bg-white/75 backdrop-blur-md p-5 rounded-2xl border border-white/70 shadow-sm flex items-center gap-3">
            <img
              src={githubAvatar}
              alt="Avatar"
              className="w-12 h-12 rounded-full border border-neutral-200"
            />
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-neutral-900 font-mono block">deepika-dhee</span>
              <span className="text-[9px] font-mono text-neutral-600 block uppercase">12 followers &bull; 8 repos</span>
              <a
                href="https://github.com/deepika-dhee"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[9px] text-[#ef4d23] font-bold uppercase pt-1 hover:underline"
              >
                Profile <ArrowUpRight className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>

          {/* Languages charts */}
          <div className="md:col-span-8 bg-white/75 backdrop-blur-md p-5 rounded-2xl border border-white/70 shadow-sm space-y-3 font-mono text-[10px]">
            <div className="flex justify-between text-neutral-600 font-bold border-b border-neutral-200/50 pb-1 mb-2">
              <span>TOP LANGUAGES</span>
              <span>1,240 COMMITS</span>
            </div>
            {[
              { name: "Python", val: 65, color: "bg-[#ef4d23]" },
              { name: "Java", val: 15, color: "bg-amber-600" },
              { name: "MySQL", val: 12, color: "bg-[#0b0f1a]" }
            ].map((lang) => (
              <div key={lang.name} className="space-y-1">
                <div className="flex justify-between text-neutral-800 font-semibold">
                  <span>{lang.name}</span>
                  <span>{lang.val}%</span>
                </div>
                <div className="h-1 w-full bg-neutral-200/60 rounded-full overflow-hidden">
                  <div className={`h-full ${lang.color}`} style={{ width: `${lang.val}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Contributions calendar grid */}
          <div className="md:col-span-12 bg-white/75 backdrop-blur-md p-5 rounded-2xl border border-white/70 shadow-sm space-y-3">
            <span className="text-[10px] font-mono text-neutral-400 font-bold uppercase block border-b border-neutral-100 pb-1">
              Contribution Matrix
            </span>
            <div className="overflow-x-auto pb-1">
              <div className="grid grid-flow-col grid-rows-7 gap-[2px] h-[65px] min-w-[700px]">
                {contributionsGrid.map((c, idx) => (
                  <div
                    key={idx}
                    className={`w-[8px] h-[8px] rounded-[1px] hover:scale-120 transition-all ${getContributionColor(c)}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 7. CONTACT SECTION */}
      {/* ========================================== */}
      <section
        id="contact"
        className="bg-[#0b0f1a] text-white rounded-3xl p-6 sm:p-12 w-full max-w-[880px] mx-auto mt-6 sm:mt-8 border border-neutral-900 shadow-xl relative overflow-hidden text-center space-y-6"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-orange-400 via-[#ef4d23] to-red-600 rounded-full shadow-[0_0_15px_rgba(239,77,35,0.4)]" />

        <div className="space-y-2">
          <span className="text-[10px] font-mono text-orange-400 font-bold uppercase tracking-widest">
            06 &bull; Communication
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-tight">
            Let's Build Intelligent <br />
            <span className="text-orange-400 font-sans italic font-normal">AI Solutions</span> Together
          </h2>
        </div>

        <p className="text-neutral-400 text-sm max-w-md mx-auto leading-relaxed">
          I am currently seeking AI Engineer, Machine Learning Developer, and Data Science opportunities where I can apply my deep learning, NLP, and RAG bot expertise to resolve business pipelines.
        </p>

        {/* Contact links card row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto py-2">
          <div className="bg-white/5 border border-white/5 p-3.5 rounded-xl flex flex-col items-center gap-1">
            <Mail className="w-4 h-4 text-orange-400" />
            <span className="text-[9px] font-mono text-white/30 uppercase">Email</span>
            <a href="mailto:deepikadeepika2k24@gmail.com" className="text-xs font-semibold text-white hover:text-orange-400">
              deepikadeepika2k24@gmail.com
            </a>
          </div>

          <div className="bg-white/5 border border-white/5 p-3.5 rounded-xl flex flex-col items-center gap-1">
            <Phone className="w-4 h-4 text-orange-400" />
            <span className="text-[9px] font-mono text-white/30 uppercase">Phone</span>
            <a href="tel:+916379245464" className="text-xs font-semibold text-white hover:text-orange-400">
              +91 6379245464
            </a>
          </div>

          <div className="bg-white/5 border border-white/5 p-3.5 rounded-xl flex flex-col items-center gap-1">
            <MapPin className="w-4 h-4 text-orange-400" />
            <span className="text-[9px] font-mono text-white/30 uppercase">Location</span>
            <span className="text-xs font-semibold text-white">Mayiladuthurai, India</span>
          </div>
        </div>

        {/* Social anchor list */}
        <div className="flex flex-wrap justify-center gap-3 pt-3">
          <a
            href="https://www.linkedin.com/in/deepika-panneer-selvam-a71b25257"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 bg-white text-[#0b0f1a] font-bold text-xs uppercase tracking-wider rounded-full pl-5 pr-1.5 py-1.5 transition-all hover:scale-102 cursor-pointer"
          >
            <span>LinkedIn</span>
            <span className="w-6 h-6 rounded-full bg-neutral-200/50 flex items-center justify-center shrink-0">
              <LinkedinIcon className="w-3.5 h-3.5 text-[#0b0f1a]" />
            </span>
          </a>

          <a
            href="https://github.com/deepika-dhee"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 bg-white/5 border border-white/10 hover:border-orange-400/40 text-white font-bold text-xs uppercase tracking-wider rounded-full pl-5 pr-1.5 py-1.5 transition-all hover:scale-102 cursor-pointer"
          >
            <span>GitHub</span>
            <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <GithubIcon className="w-3.5 h-3.5 text-white" />
            </span>
          </a>

          <a
            href="/assets/Deepika_Resume.pdf"
            download="Deepika_Resume.pdf"
            className="flex items-center justify-between gap-3 bg-white/5 border border-white/10 hover:border-orange-400/40 text-white font-bold text-xs uppercase tracking-wider rounded-full pl-5 pr-1.5 py-1.5 transition-all hover:scale-102 cursor-pointer"
          >
            <span>Get Resume</span>
            <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <FileText className="w-3.5 h-3.5 text-white" />
            </span>
          </a>
        </div>
      </section>

      {/* MINIMAL FOOTER */}
      <footer className="py-12 text-center text-[10px] font-mono text-neutral-400 uppercase tracking-widest max-w-[880px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          Designed & Developed by <span className="text-neutral-700 font-semibold">Deepika P</span> &copy; {new Date().getFullYear()}
        </div>
        <div className="flex items-center gap-2">
          <span>React 18</span>
          <span>&bull;</span>
          <span>Vite</span>
          <span>&bull;</span>
          <span>Tailwind v4</span>
          <span>&bull;</span>
          <span>Framer Motion</span>
        </div>
      </footer>

      {/* PROJECT SLIDERS & CONTACT MODAL OVERLAYS */}
      <AnimatePresence mode="wait">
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
  );
}
