import { useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";

interface NavbarProps {
  onOpenContact?: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Math coordinates for the 8-petal orange flower logo SVG
  const centerRadius = 10;
  const petals = Array.from({ length: 8 }).map((_, k) => {
    const angle = (k / 8) * Math.PI * 2;
    return {
      cx: 16 + centerRadius * Math.cos(angle),
      cy: 16 + centerRadius * Math.sin(angle)
    };
  });

  return (
    <div className="flex justify-center pt-4 sm:pt-6 px-3 sm:px-4 w-full relative z-30">
      <div className="bg-white/70 backdrop-blur-md rounded-full shadow-md border border-white/50 pl-4 pr-2 py-2 w-full max-w-[760px] flex items-center justify-between relative">
        
        {/* Logo (left, shrink-0) */}
        <div className="flex items-center shrink-0">
          <svg
            className="w-7 h-7 sm:w-8 sm:h-8"
            viewBox="0 0 32 32"
            fill="#ef4d23"
          >
            {/* Center circle */}
            <circle cx="16" cy="16" r="3.5" />
            {/* 8 petals */}
            {petals.map((petal, idx) => (
              <circle key={idx} cx={petal.cx} cy={petal.cy} r={3.5} />
            ))}
          </svg>
        </div>

        {/* Desktop links (hidden md:flex, gap-6, 14px) */}
        <nav className="hidden md:flex items-center gap-6 text-[14px]">
          {/* Home with a 1.5px black dot */}
          <a
            href="#"
            className="flex items-center gap-1.5 text-neutral-800 font-semibold hover:opacity-85 transition-all"
          >
            <span>Home</span>
            <span className="w-[2px] h-[2px] rounded-full bg-black block shrink-0" />
          </a>
          <a
            href="#about"
            className="text-neutral-600 font-medium hover:text-neutral-900 transition-colors"
          >
            About
          </a>
          <a
            href="#skills"
            className="text-neutral-600 font-medium hover:text-neutral-900 transition-colors"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="text-neutral-600 font-medium hover:text-neutral-900 transition-colors"
          >
            Projects
          </a>
          <a
            href="#github"
            className="text-neutral-600 font-medium hover:text-neutral-900 transition-colors"
          >
            GitHub
          </a>
          <button
            onClick={onOpenContact}
            className="text-neutral-600 font-medium hover:text-neutral-900 transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Right cluster (ml-auto) */}
        <div className="flex items-center gap-3.5 ml-auto md:ml-0">

          {/* Contact CTA Button */}
          <button
            onClick={onOpenContact}
            className="group flex items-center justify-between gap-2.5 bg-[#ef4d23] hover:bg-[#ef4d23]/95 text-white font-semibold text-xs uppercase tracking-wider rounded-full pl-4.5 pr-1.5 py-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
          >
            {/* Desktop label */}
            <span className="hidden sm:inline">CONTACT ME</span>
            {/* Mobile label */}
            <span className="sm:hidden">CONTACT</span>
            <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <ChevronRight className="w-3.5 h-3.5 text-white" />
            </span>
          </button>

          {/* Hamburger toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-1.5 text-neutral-700 hover:text-neutral-900 cursor-pointer"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        {isOpen && (
          <div className="absolute top-full left-2 right-2 mt-2 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-4 z-20 flex flex-col gap-3 font-sans">
            <a
              href="#"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-1.5 text-neutral-800 font-semibold py-1 border-b border-neutral-50"
            >
              Home <span className="w-1 h-1 rounded-full bg-black block shrink-0" />
            </a>
            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className="text-neutral-600 font-medium py-1 border-b border-neutral-50"
            >
              About
            </a>
            <a
              href="#skills"
              onClick={() => setIsOpen(false)}
              className="text-neutral-600 font-medium py-1 border-b border-neutral-50"
            >
              Skills
            </a>
            <a
              href="#projects"
              onClick={() => setIsOpen(false)}
              className="text-neutral-600 font-medium py-1 border-b border-neutral-50"
            >
              Projects
            </a>
            <a
              href="#github"
              onClick={() => setIsOpen(false)}
              className="text-neutral-600 font-medium py-1 border-b border-neutral-50"
            >
              GitHub
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                if (onOpenContact) onOpenContact();
              }}
              className="text-left text-neutral-600 font-medium py-1 cursor-pointer"
            >
              Contact
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
