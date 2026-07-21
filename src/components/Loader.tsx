import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Cpu } from "lucide-react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 6;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
      className="fixed inset-0 z-50 bg-[#050816] flex flex-col items-center justify-center text-white"
    >
      <div className="space-y-8 max-w-sm w-full px-6 text-center">
        {/* Animated Particles Icon */}
        <div className="flex justify-center relative">
          {/* Pulsing glow background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-brand-primary/10 blur-xl rounded-full" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
            className="w-16 h-16 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-xl flex items-center justify-center text-brand-secondary shadow-[0_0_25px_rgba(34,211,238,0.15)] relative z-10"
          >
            <Cpu className="w-7 h-7 text-brand-secondary animate-pulse" />
          </motion.div>
        </div>

        {/* Branding */}
        <div className="space-y-2">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-heading font-extrabold tracking-wider uppercase text-white"
          >
            Deepika
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[10px] font-mono tracking-widest text-brand-accent uppercase"
          >
            AI & Machine Learning Engineer
          </motion.p>
        </div>

        {/* Loader Progress Bar */}
        <div className="space-y-2 pt-4">
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent rounded-full transition-all duration-100 ease-out"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[9px] font-mono text-white/40">
            <span>SYNAPSE CONNECTION ENGINE</span>
            <span>{Math.min(progress, 100)}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
