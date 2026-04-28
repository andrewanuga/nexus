"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    { q: "Is Nexus a Layer 1 or Layer 2?", a: "Nexus operates as a high-performance Layer 2 settlement engine on Ethereum, utilizing ZK-Rollup technology for infinite scalability." },
    { q: "How do I earn staking rewards?", a: "Stake your $NEXUS tokens in the governance dashboard to earn a share of protocol revenue and voting power." },
    { q: "What makes Nexus quantum-proof?", a: "We utilize Lamport signatures and lattice-based cryptography to ensure assets remain secure even against future quantum computing threats." }
  ];

  return (
    <section className="py-32 px-6">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl font-black italic uppercase mb-12 text-center tracking-tighter">Knowledge Base</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/5 bg-white/2 rounded-2xl overflow-hidden">
              <button 
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full p-6 flex justify-between items-center text-left hover:bg-white/3 transition-colors"
              >
                <span className="font-bold text-gray-200">{faq.q}</span>
                <ChevronDown className={`transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-500 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection