import { useState } from "react";
import { motion } from "motion/react";
import {
  X,
  Cpu,
  Layers,
  Image as ImageIcon,
  MessageSquare,
  Database,
  Brain,
  Smartphone
} from "lucide-react";

interface ProjectOverlayProps {
  projectId: string | null;
  onClose: () => void;
}

// Prompt presets for stable diffusion simulator
const sdPrompts = [
  {
    text: "A futuristic neural network synapse, neon cyan and violet glowing nodes, black background, minimal abstract digital art...",
    image: "/assets/neural_synapse_art.png",
    cfgScale: 7.5,
    steps: 20,
    sampler: "Euler a",
  },
  {
    text: "Abstract digital representation of floating AI database nodes, glassmorphic cubic network nodes, glowing deep violet and cyan...",
    image: "/assets/ai_database_nodes.png",
    cfgScale: 8.0,
    steps: 20,
    sampler: "DDIM",
  },
];

// Query presets for LangChain tutor bot simulator
const tutorQueries = [
  {
    question: "Explain recursion in programming",
    answer: "Recursion is when a function calls itself to solve a smaller version of the same problem. Think of it like looking into a mirror reflecting a mirror, or opening Russian nesting dolls—each doll is a smaller version of the same doll, until you reach the smallest one (the base case) that stops the loop.",
    tokensUsed: 124,
    source: "Context Memory: cs_intro_101.pdf",
  },
  {
    question: "Solve 2x + 5 = 15 step-by-step",
    answer: "Let's isolate x:\n1. Subtract 5 from both sides: 2x = 10\n2. Divide both sides by 2: x = 5\n\nPerfect! Checking the solution: 2(5) + 5 = 10 + 5 = 15.",
    tokensUsed: 98,
    source: "Context Memory: algebra_fundamentals.pdf",
  },
];

export default function ProjectOverlay({ projectId, onClose }: ProjectOverlayProps) {
  // Simulator states
  const [selectedSd, setSelectedSd] = useState(sdPrompts[0]);
  const [sdLogs, setSdLogs] = useState<string[]>([]);
  const [sdImage, setSdImage] = useState<string | null>(null);
  const [isSdRunning, setIsSdRunning] = useState(false);

  const [tutorQuery, setTutorQuery] = useState(tutorQueries[0]);
  const [tutorStep, setTutorStep] = useState(-1);
  const [isTutorRunning, setIsTutorRunning] = useState(false);

  const [scanType, setScanType] = useState<"normal" | "pneumonia">("pneumonia");
  const [showGradCam, setShowGradCam] = useState(false);
  const [isXrayRunning, setIsXrayRunning] = useState(false);
  const [xrayResult, setXrayResult] = useState<{ class: string; confidence: number; latency: string } | null>(null);

  // Trigger SD Simulator
  const runSdSimulation = (prompt: typeof sdPrompts[0]) => {
    setSelectedSd(prompt);
    setIsSdRunning(true);
    setSdImage(null);
    setSdLogs([]);

    const logStages = [
      "Tokenizing text prompt inputs into embeddings vector arrays...",
      "Mapping embeddings to conditional cross-attention maps...",
      "Initializing latent random noise space gaussian array...",
      "Executing U-Net Denoising Loop (Euler a) - Step 1/20...",
      "Executing U-Net Denoising Loop (Euler a) - Step 10/20...",
      "Executing U-Net Denoising Loop (Euler a) - Step 20/20...",
      "Decoding latent coordinates via VAE Decoder layers...",
      "Synthesizing high-resolution raster graphic..."
    ];

    logStages.forEach((log, index) => {
      setTimeout(() => {
        setSdLogs((prev) => [...prev, log]);
        if (index === logStages.length - 1) {
          setIsSdRunning(false);
          setSdImage(prompt.image);
        }
      }, (index + 1) * 600);
    });
  };

  // Trigger Tutor Bot Simulator
  const runTutorSimulation = (query: typeof tutorQueries[0]) => {
    setTutorQuery(query);
    setIsTutorRunning(true);
    setTutorStep(0);

    const steps = [0, 1, 2, 3, 4];
    steps.forEach((step, index) => {
      setTimeout(() => {
        setTutorStep(step);
        if (index === steps.length - 1) {
          setIsTutorRunning(false);
        }
      }, (index + 1) * 800);
    });
  };

  // Trigger X-Ray Simulator
  const runXraySimulation = () => {
    setIsXrayRunning(true);
    setXrayResult(null);
    setTimeout(() => {
      setIsXrayRunning(false);
      if (scanType === "pneumonia") {
        setXrayResult({
          class: "PNEUMONIA (Bacterial/Viral)",
          confidence: 94.2,
          latency: "42ms (Edge Optimised)"
        });
      } else {
        setXrayResult({
          class: "NORMAL (Healthy Lungs)",
          confidence: 98.7,
          latency: "38ms (Edge Optimised)"
        });
      }
    }, 1100);
  };

  // Close helper
  const handleOverlayClose = () => {
    // Reset simulators
    setSdImage(null);
    setSdLogs([]);
    setTutorStep(-1);
    setXrayResult(null);
    onClose();
  };

  if (!projectId) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#050816]/95 backdrop-blur-xl overflow-y-auto"
    >
      <div className="max-w-4xl mx-auto px-6 py-12 relative min-h-screen flex flex-col justify-between">
        
        {/* Navigation / Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
          <span className="text-[10px] font-mono tracking-widest text-brand-secondary uppercase">
            CASE STUDY ANALYSIS
          </span>
          <button
            onClick={handleOverlayClose}
            className="cursor-pointer p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-brand-secondary transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ========================================================================= */}
        {/* PROJECT 1: PNEUMONIA DETECTION */}
        {/* ========================================================================= */}
        {projectId === "pneumonia-detection" && (
          <div className="space-y-12">
            {/* Title */}
            <div className="space-y-4">
              <span className="px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 text-[#3D81E3] font-mono text-[9px] font-bold tracking-wider rounded-full uppercase">
                Edge AI & Explainable AI (XAI)
              </span>
              <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-white">
                Lightweight & Explainable Deep Learning — Pneumonia Detection on Edge Devices
              </h1>
              <p className="text-brand-muted text-sm md:text-base leading-relaxed">
                Developed a MobileNetV2-based pneumonia classification model in TensorFlow, quantized using TensorFlow Lite, and deployed directly inside an Android application.
              </p>
            </div>

            {/* Live X-Ray Simulator */}
            <div className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/5 space-y-6">
              <span className="px-2.5 py-1 bg-brand-secondary/15 text-brand-secondary text-[8px] font-mono font-bold tracking-widest uppercase rounded-full">
                Interactive Diagnosis Simulator
              </span>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-2">
                {/* Viewport */}
                <div className="md:col-span-5 flex flex-col items-center space-y-4">
                  <div className="relative aspect-square w-full max-w-[240px] rounded-xl overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
                    <img
                      src="https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=300&auto=format&fit=crop"
                      alt="Chest Radiograph"
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-[9px] text-center p-3 text-white/50">
                      [Simulated Chest Scan: {scanType.toUpperCase()}]
                    </div>

                    {/* Grad-CAM highlight */}
                    {showGradCam && scanType === "pneumonia" && (
                      <div className="absolute top-[40%] left-[30%] w-[55%] h-[40%] bg-radial-gradient from-red-500/70 via-yellow-500/40 to-transparent blur-md animate-pulse" />
                    )}
                    {showGradCam && scanType === "normal" && (
                      <div className="absolute top-[30%] left-[25%] w-[50%] h-[50%] bg-radial-gradient from-blue-500/30 via-teal-400/10 to-transparent blur-md" />
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setScanType("pneumonia");
                        setXrayResult(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase transition-all ${
                        scanType === "pneumonia" ? "bg-brand-primary text-white" : "bg-white/5 text-white/50"
                      }`}
                    >
                      Pneumonic Scan
                    </button>
                    <button
                      onClick={() => {
                        setScanType("normal");
                        setXrayResult(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase transition-all ${
                        scanType === "normal" ? "bg-brand-primary text-white" : "bg-white/5 text-white/50"
                      }`}
                    >
                      Normal Scan
                    </button>
                  </div>
                </div>

                {/* Console */}
                <div className="md:col-span-7 space-y-4">
                  <div className="p-4 rounded-xl bg-black/30 border border-white/5 font-mono text-[10px] text-white/60 space-y-2">
                    <div className="flex justify-between text-brand-secondary font-bold border-b border-white/5 pb-1">
                      <span>TFLITE_CONTROLLER</span>
                      <span>READY</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Input Vector Size:</span>
                      <span>224x224x3</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Post-Quantization Scale:</span>
                      <span>INT8 dynamic ranges</span>
                    </div>
                  </div>

                  {xrayResult && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-4 rounded-xl bg-brand-primary/10 border border-brand-primary/20 text-center space-y-1.5"
                    >
                      <span className="text-[9px] font-mono text-brand-secondary uppercase block">DIAGNOSTIC OUT</span>
                      <div className="text-sm font-heading font-extrabold text-white">{xrayResult.class}</div>
                      <div className="text-xs text-white/80">
                        Accuracy score: <span className="text-emerald-400 font-bold">{xrayResult.confidence}%</span>
                      </div>
                      <div className="text-[9px] font-mono text-white/40">Latency: {xrayResult.latency}</div>
                    </motion.div>
                  )}

                  <button
                    onClick={runXraySimulation}
                    disabled={isXrayRunning}
                    className="cursor-pointer w-full py-2.5 rounded-lg bg-[#3D81E3] hover:bg-[#3D81E3]/95 text-white text-[10px] font-bold uppercase tracking-wider transition-colors"
                  >
                    {isXrayRunning ? "Running edge inference..." : "Synthesize Diagnostic Prediction"}
                  </button>

                  <button
                    onClick={() => setShowGradCam(!showGradCam)}
                    className="cursor-pointer w-full py-2.5 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider transition-colors"
                  >
                    {showGradCam ? "Deactivate Grad-CAM Mapping" : "Activate Grad-CAM Heatmap Overlay"}
                  </button>
                </div>
              </div>
            </div>

            {/* In-depth writeup */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6">
              <div className="md:col-span-8 space-y-6 text-sm text-brand-muted leading-relaxed">
                <div>
                  <h3 className="text-white font-heading font-bold text-lg mb-2">Overview & Problem Statement</h3>
                  <p>
                    Standard medical CNN deployment setups are bottlenecked by heavy network latencies. Rural health centers require local diagnostic engines operating on consumer mobile hardware. This project resolved this barrier by porting a chest-radiograph classification model to edge hardware while displaying gradient-based heatmaps (Grad-CAM) to preserve diagnosis interpretability for medical personnel.
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-heading font-bold text-lg mb-2">Technical Workflow & Architecture</h3>
                  <p>
                    A base MobileNetV2 architecture was loaded with pre-trained transfer weights. The pooling classifier dense layers were detach-replaced with custom heads: GlobalAveragePooling2D, dynamic Dropouts (0.35 rate), and binary classification Sigmoid maps. INT8 quantization parameters were configured using TensorFlow Lite API converter tools to limit storage weight footprints to under 12.5MB.
                  </p>
                </div>
              </div>

              <div className="md:col-span-4 space-y-4">
                <div className="liquid-glass p-5 rounded-xl border border-white/5 space-y-3 font-mono text-[11px] text-brand-muted">
                  <div className="text-white font-bold">PIPELINE METRICS</div>
                  <div className="flex justify-between">
                    <span>Val Accuracy:</span>
                    <span className="text-emerald-400">94.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Latency:</span>
                    <span>~38ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Footprint:</span>
                    <span>12.5 MB</span>
                  </div>
                </div>

                <a
                  href="https://github.com/deepika-dhee/pneumonia-detection-edge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-white/5 border border-white/10 hover:border-brand-primary text-white text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <Smartphone className="w-4 h-4" />
                  GitHub Source
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PROJECT 2: TUTOR BOT */}
        {/* ========================================================================= */}
        {projectId === "tutor-bot" && (
          <div className="space-y-12">
            {/* Title */}
            <div className="space-y-4">
              <span className="px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 text-brand-accent font-mono text-[9px] font-bold tracking-wider rounded-full uppercase">
                LangChain & Conversational RAG
              </span>
              <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-white">
                Personalized Tutor Bot — Conversational AI Companion
              </h1>
              <p className="text-brand-muted text-sm md:text-base leading-relaxed">
                Created a context-aware tutoring bot using LangChain, custom system prompts, and semantic memory vectors to deliver course-specific learning support.
              </p>
            </div>

            {/* RAG pipeline sandbox */}
            <div className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/5 space-y-6">
              <span className="px-2.5 py-1 bg-[#8B5CF6]/15 text-[#8B5CF6] text-[8px] font-mono font-bold tracking-widest uppercase rounded-full">
                Interactive Tracing Console
              </span>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
                {/* Prompts list */}
                <div className="lg:col-span-5 space-y-3">
                  <h3 className="text-white font-heading font-bold text-sm">Select Student Query</h3>
                  {tutorQueries.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => runTutorSimulation(q)}
                      disabled={isTutorRunning}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all flex flex-col gap-1.5 cursor-pointer ${
                        tutorQuery.question === q.question
                          ? "bg-brand-accent/10 border-brand-accent text-white"
                          : "bg-white/5 border-white/5 text-white/50 hover:border-white/10"
                      }`}
                    >
                      <span className="font-semibold text-white/90">"{q.question}"</span>
                      <span className="font-mono text-[8px] uppercase text-white/40">Ref: {q.source}</span>
                    </button>
                  ))}

                  {/* Tracer visual steps */}
                  <div className="pt-4 space-y-2 border-t border-white/5">
                    {[
                      { icon: <MessageSquare className="w-3.5 h-3.5" />, label: "Query Injected" },
                      { icon: <Cpu className="w-3.5 h-3.5" />, label: "LangChain Pipeline" },
                      { icon: <Database className="w-3.5 h-3.5" />, label: "Memory Retrieval" },
                      { icon: <Brain className="w-3.5 h-3.5" />, label: "LLM Output Tokenization" }
                    ].map((step, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center gap-2 px-2.5 py-1.5 rounded text-[10px] font-mono transition-colors ${
                          tutorStep >= idx ? "bg-brand-accent/15 text-white border border-brand-accent/20" : "text-white/30 border border-transparent"
                        }`}
                      >
                        {step.icon}
                        <span>{step.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Console output screen */}
                <div className="lg:col-span-7 flex flex-col">
                  <div className="flex-1 rounded-xl border border-white/5 bg-[#050816]/80 flex flex-col overflow-hidden min-h-[260px]">
                    <div className="px-4 py-2 border-b border-white/5 flex items-center justify-between text-[9px] font-mono text-white/40">
                      <span>tutor_companion.py</span>
                      <span className="text-emerald-500 font-bold">ONLINE</span>
                    </div>

                    <div className="p-4 flex-1 space-y-4">
                      {/* User question */}
                      {tutorStep >= 0 && (
                        <div className="flex justify-end">
                          <div className="px-3.5 py-2 rounded-xl bg-[#8B5CF6] text-white text-xs max-w-[85%] font-medium">
                            {tutorQuery.question}
                          </div>
                        </div>
                      )}

                      {/* Processing loading logs */}
                      {tutorStep >= 1 && tutorStep < 4 && (
                        <div className="flex items-center gap-2 text-[10px] font-mono text-brand-secondary">
                          <Cpu className="w-3.5 h-3.5 animate-spin" />
                          <span>Searching index embeddings coordinates...</span>
                        </div>
                      )}

                      {/* AI Answer output */}
                      {tutorStep === 4 && (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="space-y-1.5"
                        >
                          <div className="px-3.5 py-3 rounded-xl bg-white/5 border border-white/5 text-white text-xs leading-relaxed max-w-[90%]">
                            {tutorQuery.answer}
                          </div>
                          <div className="flex items-center gap-2 text-[9px] font-mono text-white/40 pl-1">
                            <span>Tokens: {tutorQuery.tokensUsed}</span>
                            <span>&bull;</span>
                            <span>Syllabus: Match</span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* In-depth writeup */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6">
              <div className="md:col-span-8 space-y-6 text-sm text-brand-muted leading-relaxed">
                <div>
                  <h3 className="text-white font-heading font-bold text-lg mb-2">Overview & RAG Strategy</h3>
                  <p>
                    Chatbots running generic API calls lack the context required to resolve structured course queries. This project implements a Retrieval-Augmented Generation (RAG) framework, slicing text files recursively, creating semantic vector maps, and index-embedding them. The model queries specific chunks matching cosine similarity equations.
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-heading font-bold text-lg mb-2">Prompt Engineering & Memory Context</h3>
                  <p>
                    We set up dynamic, system-level prompt constraint wrappers using LangChain prompt buffers. These force the model to behave as an academic tutor: detailing mathematical steps, providing code comments, and formatting inputs. A 5-turn conversation buffer maps context memory streams to support reference lookbacks.
                  </p>
                </div>
              </div>

              <div className="md:col-span-4 space-y-4">
                <div className="liquid-glass p-5 rounded-xl border border-white/5 space-y-3 font-mono text-[11px] text-brand-muted">
                  <div className="text-white font-bold">PIPELINE METRICS</div>
                  <div className="flex justify-between">
                    <span>Model Engine:</span>
                    <span className="text-brand-accent font-bold">ChatGPT API</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Recall Accuracy:</span>
                    <span className="text-emerald-400">96.8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Memory Span:</span>
                    <span>5 dialogue turns</span>
                  </div>
                </div>

                <a
                  href="https://github.com/deepika-dhee/personalized-tutor-bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-white/5 border border-white/10 hover:border-brand-accent text-white text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <Cpu className="w-4 h-4" />
                  GitHub Source
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PROJECT 3: TEXT TO IMAGE */}
        {/* ========================================================================= */}
        {projectId === "text-to-image" && (
          <div className="space-y-12">
            {/* Title */}
            <div className="space-y-4">
              <span className="px-3 py-1 bg-brand-secondary/10 border border-brand-secondary/20 text-brand-secondary font-mono text-[9px] font-bold tracking-wider rounded-full uppercase">
                Generative AI & Image Synthesis
              </span>
              <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-white">
                Text-to-Image Transformation using Generative AI
              </h1>
              <p className="text-brand-muted text-sm md:text-base leading-relaxed">
                Constructed a generative text-to-image synthesis pipeline deploying Stable Diffusion networks, exploring tokenization constraints and latent spaces.
              </p>
            </div>

            {/* Latent space denoising simulator */}
            <div className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/5 space-y-6">
              <span className="px-2.5 py-1 bg-[#22D3EE]/15 text-[#22D3EE] text-[8px] font-mono font-bold tracking-widest uppercase rounded-full">
                Interactive Denoising Simulator
              </span>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
                {/* Control Panel */}
                <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-white font-heading font-bold text-sm">Select Latent Query Prompt</h3>
                    {sdPrompts.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => runSdSimulation(p)}
                        disabled={isSdRunning}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all flex flex-col gap-1.5 cursor-pointer ${
                          selectedSd.text === p.text
                            ? "bg-brand-secondary/10 border-brand-secondary text-white"
                            : "bg-white/5 border-white/5 text-white/50 hover:border-white/10"
                        }`}
                      >
                        <span className="font-semibold text-white/90">"{p.text}"</span>
                        <div className="flex gap-2 text-[8px] font-mono text-white/40 uppercase mt-1">
                          <span>Steps: {p.steps}</span>
                          <span>&bull;</span>
                          <span>CFG: {p.cfgScale}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Log panel */}
                  <div className="p-4 rounded-xl border border-white/5 bg-[#050816]/75 font-mono text-[9px] text-white/50 min-h-[140px] max-h-[160px] overflow-y-auto space-y-1">
                    <div className="text-brand-secondary font-bold border-b border-white/5 pb-1 mb-2">// LATENT LOGS</div>
                    {sdLogs.map((log, idx) => (
                      <div key={idx} className="flex gap-1 items-start leading-snug">
                        <span>&gt;</span>
                        <span>{log}</span>
                      </div>
                    ))}
                    {isSdRunning && (
                      <div className="text-brand-secondary animate-pulse">Processing noise filters...</div>
                    )}
                  </div>
                </div>

                {/* Raster output view */}
                <div className="lg:col-span-7 flex flex-col">
                  <div className="flex-1 rounded-xl border border-white/5 bg-[#050816]/50 p-4 flex flex-col justify-between min-h-[280px]">
                    <div className="flex-1 aspect-video rounded-lg border border-white/5 bg-slate-950 overflow-hidden flex items-center justify-center relative">
                      {sdImage ? (
                        <motion.img
                          initial={{ scale: 1.05, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          src={sdImage}
                          alt="AI Generated Synapse"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-white/30 text-center p-6 select-none">
                          <ImageIcon className={`w-8 h-8 ${isSdRunning ? "animate-pulse text-brand-secondary" : ""}`} />
                          <span className="text-[10px] font-mono">
                            {isSdRunning ? "Denoising latent grids..." : "Select prompt presets to synthesize visual grids"}
                          </span>
                        </div>
                      )}

                      {sdImage && (
                        <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/80 border border-white/10 rounded font-mono text-[8px] text-white">
                          VAE DECODED [512x512]
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center text-[9px] font-mono text-white/40 pt-4 border-t border-white/5 mt-4">
                      <span>SAMPLER: {selectedSd.sampler}</span>
                      <span>CFG SCALE: {selectedSd.cfgScale}</span>
                      <span>TIME: ~1.4s</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* In-depth writeup */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6">
              <div className="md:col-span-8 space-y-6 text-sm text-brand-muted leading-relaxed">
                <div>
                  <h3 className="text-white font-heading font-bold text-lg mb-2">Overview & Latent Space Mapping</h3>
                  <p>
                    Multimodal generative modeling has created custom paradigms for text-conditional media synthesis. This project integrates Stable Diffusion APIs to map lexical text structures into pixel coordinate grids. By tokenizing input sequences into conditional guidance keys, the system applies forward-backward math algorithms to generate clean, high-resolution outputs.
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-heading font-bold text-lg mb-2">Optimizing Denoising Step Speeds</h3>
                  <p>
                    A primary computational challenge when deploying diffusion structures locally is mitigating step calculations. Standard models require massive GPU latency loops. By configuring optimized samplers like DDIM, we limited denoising loops to 20 steps, reducing rendering pipelines to under 1.5 seconds while avoiding degradation in image alignment scores.
                  </p>
                </div>
              </div>

              <div className="md:col-span-4 space-y-4">
                <div className="liquid-glass p-5 rounded-xl border border-white/5 space-y-3 font-mono text-[11px] text-brand-muted">
                  <div className="text-white font-bold">PIPELINE METRICS</div>
                  <div className="flex justify-between">
                    <span>Sampler:</span>
                    <span className="text-white">Euler a / DDIM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Latency:</span>
                    <span>~1.4s (SDXL)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Resolution:</span>
                    <span>512 x 512 px</span>
                  </div>
                </div>

                <a
                  href="https://github.com/deepika-dhee/text-to-image-gen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-white/5 border border-white/10 hover:border-brand-secondary text-white text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <Layers className="w-4 h-4" />
                  GitHub Source
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </motion.div>
  );
}
