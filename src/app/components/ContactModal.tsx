import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Send, X, CheckCircle2, Loader2 } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const apiKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "";

      if (!apiKey) {
        // Fallback to mailto if API key is not yet configured
        const mailtoUrl = `mailto:deepikadeepika2k24@gmail.com?subject=Inquiry from ${encodeURIComponent(
          name
        )}&body=${encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;
        window.location.href = mailtoUrl;
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setName("");
          setEmail("");
          setMessage("");
          onClose();
        }, 2500);
        return;
      }

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: apiKey,
          name: name,
          email: email,
          message: message,
          subject: `Portfolio Inquiry from ${name}`,
          from_name: name
        })
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setName("");
          setEmail("");
          setMessage("");
          onClose();
        }, 3000);
      } else {
        setError(data.message || "Failed to send message. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again or email directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-md cursor-pointer"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 15 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative z-10 w-full max-w-[620px] bg-[#121621] text-white rounded-2xl sm:rounded-3xl border border-neutral-700/60 shadow-2xl p-5 sm:p-7 overflow-hidden font-sans"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40 animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-heading text-white">
              Message Sent Successfully!
            </h3>
            <p className="text-sm text-neutral-300 max-w-sm mx-auto leading-relaxed">
              Thank you for reaching out! Your message has been sent directly to Deepika's inbox.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Top Row: Name and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  disabled={isSubmitting}
                  className="w-full bg-[#1c2230] text-white placeholder-neutral-400 border border-neutral-700/70 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-neutral-500 transition-all disabled:opacity-50"
                />
              </div>

              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  disabled={isSubmitting}
                  className="w-full bg-[#1c2230] text-white placeholder-neutral-400 border border-neutral-700/70 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-neutral-500 transition-all disabled:opacity-50"
                />
              </div>
            </div>

            {/* Middle Row: Message Textarea */}
            <div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder="Describe your message or inquiry for Deepika..."
                disabled={isSubmitting}
                className="w-full bg-[#1c2230] text-white placeholder-neutral-400 border border-neutral-700/70 rounded-xl p-4 text-sm focus:outline-none focus:border-neutral-500 transition-all resize-none disabled:opacity-50"
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 font-medium px-1">{error}</p>
            )}

            {/* Bottom Row: Email info & action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <a
                href="mailto:deepikadeepika2k24@gmail.com"
                className="flex items-center gap-2 text-xs font-semibold text-[#00c4ee] hover:text-[#3cd5f7] transition-colors self-start sm:self-center"
              >
                <Mail className="w-4 h-4 text-[#00c4ee] shrink-0" />
                <span>deepikadeepika2k24@gmail.com</span>
              </a>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-full border border-neutral-700 text-neutral-200 hover:text-white hover:bg-white/10 text-xs sm:text-sm font-semibold transition-all cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-full bg-white hover:bg-neutral-200 text-neutral-950 text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md active:scale-95 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span>Sending...</span>
                      <Loader2 className="w-4 h-4 text-neutral-900 animate-spin" />
                    </>
                  ) : (
                    <>
                      <span>Send Email</span>
                      <Send className="w-4 h-4 text-neutral-900" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
