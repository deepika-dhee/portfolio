import { useState } from "react";
import { TrendingUp, ChevronDown, X, Sparkles, Brain, Cpu } from "lucide-react";
import Gauge from "./Gauge";

export default function DashboardPreview() {
  // Card 1 state
  const [card1Active, setCard1Active] = useState<"on" | "off">("on");
  
  // Card 2 states
  const showFiguresFor = "Introduction to CS";
  const comparePeriod = "WindowBufferMemory";
  const [targetsMonth, setTargetsMonth] = useState(124);
  const [targetsYear, setTargetsYear] = useState(5);

  // Card 3 state
  const [card3Active, setCard3Active] = useState<"euler" | "ddim">("ddim");

  return (
    <div className="px-3 sm:px-4 w-full max-w-[880px] mx-auto z-10 relative">
      <div className="bg-[#f5f2ee] rounded-3xl p-2 sm:p-3 shadow-sm border border-neutral-200/40">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 items-stretch font-sans text-neutral-800">
          
          {/* CARD 1 — PNEUMONIA EDGE AI */}
          <div className="bg-white rounded-2xl p-3.5 border border-neutral-100 flex flex-col justify-between shadow-sm min-h-[260px]">
            {/* Header */}
            <div className="flex justify-between items-center text-[11px] font-semibold text-neutral-500">
              <span className="text-[#ef4d23] flex items-center gap-1">
                <Cpu className="w-3 h-3 text-[#ef4d23]" /> Edge AI
              </span>
              <span>Accuracy</span>
            </div>

            {/* Metric row */}
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-neutral-900">94.2%</span>
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-bold">
                <TrendingUp className="w-2.5 h-2.5 stroke-[2.5]" />
                <span>Quantized</span>
              </span>
            </div>
            <span className="text-[10px] text-neutral-400 font-medium block mt-0.5">Latency: ~38ms on Edge</span>

            {/* Target Gauge */}
            <div className="mt-2 flex-1 flex flex-col justify-center">
              <span className="text-[10px] text-neutral-500 font-bold text-center block mb-1">
                Inference Confidence
              </span>
              <Gauge
                value={94}
                color="#ef4d23"
                showLabels={true}
                min="Normal"
                max="Pneumonia"
              />
            </div>

            {/* Toggle Switch */}
            <div className="mt-3.5 bg-neutral-100 rounded-full p-0.5 flex items-center justify-between text-[10px] font-bold text-neutral-600">
              <button
                onClick={() => setCard1Active("on")}
                className={`flex-1 text-center py-1 rounded-full transition-all cursor-pointer ${
                  card1Active === "on"
                    ? "bg-white text-neutral-900 shadow-sm"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Grad-CAM On
              </button>
              <button
                onClick={() => setCard1Active("off")}
                className={`flex-1 text-center py-1 rounded-full transition-all cursor-pointer ${
                  card1Active === "off"
                    ? "bg-white text-neutral-900 shadow-sm"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Off
              </button>
            </div>
          </div>

          {/* CARD 2 — TUTOR BOT CONFIGS */}
          <div className="bg-white rounded-2xl p-3.5 border border-neutral-100 flex flex-col gap-2 shadow-sm min-h-[260px]">
            {/* Dropdown 1 */}
            <div className="flex flex-col gap-0.5">
              <label className="text-[10px] text-neutral-500 font-bold">Syllabus index lookup</label>
              <div className="relative">
                <button
                  type="button"
                  className="w-full flex items-center justify-between border border-neutral-200 rounded-lg px-2 py-1 text-[11px] font-semibold text-neutral-800 bg-white hover:bg-neutral-50 transition-colors text-left"
                >
                  <span>{showFiguresFor}</span>
                  <ChevronDown className="w-3 h-3 text-neutral-500" />
                </button>
              </div>
            </div>

            {/* Dropdown 2 */}
            <div className="flex flex-col gap-0.5">
              <label className="text-[10px] text-neutral-500 font-bold">Conversational memory type</label>
              <div className="relative">
                <button
                  type="button"
                  className="w-full flex items-center justify-between border border-neutral-200 rounded-lg px-2 py-1 text-[11px] font-semibold text-neutral-800 bg-white hover:bg-neutral-50 transition-colors text-left"
                >
                  <span>{comparePeriod}</span>
                  <ChevronDown className="w-3 h-3 text-neutral-500" />
                </button>
              </div>
            </div>

            {/* Input 1 */}
            <div className="flex flex-col gap-0.5">
              <label className="text-[10px] text-neutral-500 font-bold">Injected Token Size</label>
              <div className="flex items-center border border-neutral-200 rounded-lg bg-white overflow-hidden focus-within:border-[#ef4d23]">
                <span className="px-2 text-[10px] font-mono font-bold text-neutral-400 bg-neutral-50/50 border-r border-neutral-100 py-1">
                  #
                </span>
                <input
                  type="number"
                  value={targetsMonth}
                  onChange={(e) => setTargetsMonth(Number(e.target.value))}
                  className="w-full px-2 py-1 text-[11px] font-semibold outline-none text-neutral-800"
                />
              </div>
            </div>

            {/* Input 2 */}
            <div className="flex flex-col gap-0.5">
              <label className="text-[10px] text-neutral-500 font-bold">Response Latent Steps</label>
              <div className="flex items-center border border-neutral-200 rounded-lg bg-white overflow-hidden focus-within:border-[#ef4d23]">
                <span className="px-2 text-[10px] font-mono font-bold text-neutral-400 bg-neutral-50/50 border-r border-neutral-100 py-1">
                  #
                </span>
                <input
                  type="number"
                  value={targetsYear}
                  onChange={(e) => setTargetsYear(Number(e.target.value))}
                  className="w-full px-2 py-1 text-[11px] font-semibold outline-none text-neutral-800"
                />
              </div>
            </div>

            {/* Footer buttons */}
            <div className="mt-auto pt-2 border-t border-neutral-100 flex items-center gap-2">
              <button
                type="button"
                className="bg-[#ef4d23] hover:bg-[#ef4d23]/95 text-white text-[10px] font-bold rounded-lg px-3 py-1 cursor-pointer transition-colors shadow-sm flex items-center gap-1"
              >
                <Sparkles className="w-2.5 h-2.5 text-white" /> Trigger
              </button>
              <button
                type="button"
                className="text-[10px] font-semibold text-neutral-500 hover:text-neutral-800 transition-colors underline cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                className="ml-auto p-0.5 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer border border-neutral-100 rounded-md"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* CARD 3 — STABLE DIFFUSION */}
          <div className="bg-white rounded-2xl p-3.5 border border-neutral-100 flex flex-col justify-between shadow-sm min-h-[260px]">
            {/* Header */}
            <div className="flex justify-between items-center text-[11px] font-semibold text-neutral-500">
              <span className="text-[#ef4d23] flex items-center gap-1">
                <Brain className="w-3.5 h-3.5 text-[#ef4d23]" /> Diffusion
              </span>
              <span>Steps</span>
            </div>

            {/* Metric row */}
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold tracking-tight text-neutral-900">20</span>
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-neutral-100 text-neutral-600 rounded-full text-[9px] font-bold">
                <TrendingUp className="w-2.5 h-2.5 stroke-[2.5]" />
                <span>DDIM</span>
              </span>
            </div>
            <span className="text-[10px] text-neutral-400 font-medium block mt-0.5">Latency: ~1.4s (SDXL)</span>

            {/* Gauge */}
            <div className="mt-2 flex-1 flex flex-col justify-center">
              <Gauge
                value={68}
                color="#9ca3af"
                showLabels={false}
              />
            </div>

            {/* Toggle Switch */}
            <div className="mt-3.5 bg-neutral-100 rounded-full p-0.5 flex items-center justify-between text-[10px] font-bold text-neutral-600">
              <button
                onClick={() => setCard3Active("euler")}
                className={`flex-1 text-center py-1 rounded-full transition-all cursor-pointer ${
                  card3Active === "euler"
                    ? "bg-white text-neutral-900 shadow-sm"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Euler a
              </button>
              <button
                onClick={() => setCard3Active("ddim")}
                className={`flex-1 text-center py-1 rounded-full transition-all cursor-pointer ${
                  card3Active === "ddim"
                    ? "bg-white text-neutral-900 shadow-sm"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                DDIM
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
