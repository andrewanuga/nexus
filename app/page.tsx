"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  Shield, Zap, Cpu, Globe, ArrowUpRight, Menu, X, 
  Layers, Lock, BarChartIcon as BarChart, Coins, 
  GitBranch, Users, CheckCircle2, ChevronRight, TrendingUp
} from "lucide-react";
import Governance from "@/components/ui/Governance"
import EcosystemMap from "@/components/ui/EcosystemMap"
import FAQSection from "@/components/ui/FAQSection"

/**
 * ANIMATED BACKGROUND GRID COMPONENT
 */
const GridBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
    <div className="absolute inset-0 bg-[linear-linear(to_right,#80808012_1px,transparent_1px),linear-linear(to_bottom,#80808012_1px,transparent_1px)] bg-size-[40px_40px] mask-[radial-linear(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
  </div>
);

/**
 * TOKENOMICS DATA
 */
const tokenStats = [
  { label: "Circulating Supply", value: "420,000,000 NEX" },
  { label: "Staking APY", value: "12.4%", color: "text-green-400" },
  { label: "Burned (24h)", value: "12,500 NEX", color: "text-orange-400" },
  { label: "Market Cap", value: "$1.2B" },
];

/**
 * MAIN PAGE COMPONENT
 */
export default function UltimateLandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#020202] text-white selection:bg-purple-500/30 overflow-x-hidden font-sans">
      <GridBackground />

      {/* --- PREMIUM NAVBAR --- */}
      <nav className={`fixed top-0 w-full z-100 transition-all duration-500 ${
        isScrolled ? "bg-black/40 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent py-6"
      }`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center overflow-hidden transition-transform group-hover:rotate-12">
              <Layers className="text-white relative z-10" size={22} />
              <div className="absolute inset-0 bg-linear-to-tr from-purple-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">Nexus</span>
          </div>

          <div className="hidden lg:flex items-center gap-10 text-[13px] uppercase tracking-widest font-semibold text-gray-400">
            {["Protocol", "Tokenomics", "Roadmap", "Ecosystem"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-indigo-400 transition-colors">{item}</a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-sm font-bold text-gray-400 hover:text-white transition-colors">Log In</button>
            <button className="px-6 py-2.5 bg-linear-to-r from-indigo-600 to-purple-600 text-white text-xs font-black uppercase tracking-widest rounded-full hover:shadow-[0_0_20px_rgba(79,70,229,0.5)] transition-all">
              Launch DApp
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-40 pb-20 px-6 min-h-[90vh] flex flex-col justify-center">
        <div className="container mx-auto relative z-10">
          <motion.div style={{ opacity }} className="text-center">
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1 border border-indigo-500/30 rounded-full bg-indigo-500/5 text-indigo-400 text-[10px] uppercase tracking-[0.2em] font-bold mb-6"
            >
              Building the internet of value
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.9] mb-8"
            >
              UNSTOPPABLE <br />
              <span className="text-transparent bg-clip-text bg-linear-to-b from-white to-gray-500">LIQUIDITY.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="max-w-xl mx-auto text-gray-500 text-base md:text-lg mb-10 leading-relaxed font-medium"
            >
              The first hyper-scalable settlement layer designed for institutional capital. 
              Trade, stake, and lend with zero friction and total transparency.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <button className="px-10 py-5 bg-white text-black font-black uppercase text-xs tracking-widest rounded-none skew-x-[-10deg] hover:skew-x-0 transition-all duration-300">
                Start Building
              </button>
              <button className="px-10 py-5 bg-transparent border border-white/20 text-white font-black uppercase text-xs tracking-widest rounded-none skew-x-[-10deg] hover:bg-white/5 transition-all">
                View Charts
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- MARKET TICKER (ADDITION 1) --- */}
      <div className="w-full py-4 bg-indigo-600 overflow-hidden whitespace-nowrap flex">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex gap-12 items-center text-[10px] font-black uppercase tracking-tighter text-white/90"
        >
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center">
              <span>BTC $68,432.12 <span className="text-green-300">+2.4%</span></span>
              <span>ETH $3,842.55 <span className="text-red-300">-0.8%</span></span>
              <span>NEXUS $4.12 <span className="text-green-300">+12.1%</span></span>
              <span>SOL $145.22 <span className="text-green-300">+5.2%</span></span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* --- TOKENOMICS SECTION (ADDITION 2) --- */}
      <section id="tokenomics" className="py-32 px-6 bg-linear-to-b from-transparent to-white/2">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-8 italic uppercase">The $NEXUS Economy</h2>
              <p className="text-gray-400 mb-12 text-lg">Designed for long-term sustainability. Our deflationary model ensures that as the network grows, your stake becomes more valuable.</p>
              
              <div className="grid grid-cols-2 gap-4">
                {tokenStats.map((stat, i) => (
                  <div key={i} className="p-6 border border-white/5 bg-white/5 rounded-2xl">
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">{stat.label}</p>
                    <p className={`text-xl font-black ${stat.color || "text-white"}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Visual Token Distribution */}
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="relative border-4 border-white/5 rounded-full p-8">
                <div className="w-full h-full border-4 border-indigo-500/50 rounded-full flex items-center justify-center flex-col">
                  <Coins size={48} className="text-indigo-400 mb-2" />
                  <span className="text-3xl font-black">1.0B</span>
                  <span className="text-[10px] uppercase font-bold text-gray-500">Max Supply</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- COMPARISON TABLE (ADDITION 3) --- */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black uppercase italic tracking-tighter">Comparative Performance</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-6 font-bold text-gray-500 uppercase text-xs">Metric</th>
                  <th className="py-6 font-black text-indigo-400 uppercase text-xs">Nexus Protocol</th>
                  <th className="py-6 font-bold text-gray-500 uppercase text-xs">Legacy L1s</th>
                  <th className="py-6 font-bold text-gray-500 uppercase text-xs">Traditional Banks</th>
                </tr>
              </thead>
              <tbody className="text-sm font-medium">
                <tr className="border-b border-white/5 hover:bg-white/2">
                  <td className="py-6 text-gray-300 italic">TPS (Throughput)</td>
                  <td className="py-6 font-black text-white">100,000+</td>
                  <td className="py-6 text-gray-500">~15 - 2,000</td>
                  <td className="py-6 text-gray-500">~100 (Legacy)</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/2">
                  <td className="py-6 text-gray-300 italic">Settlement Time</td>
                  <td className="py-6 font-black text-white">~400ms</td>
                  <td className="py-6 text-gray-500">2 min - 1 hour</td>
                  <td className="py-6 text-gray-500">3-5 Days</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/2">
                  <td className="py-6 text-gray-300 italic">Avg. Fee</td>
                  <td className="py-6 font-black text-white">&lt;$0.001</td>
                  <td className="py-6 text-gray-500">$5.00 - $50.00</td>
                  <td className="py-6 text-gray-500">$35.00 (Wire)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* --- ROADMAP SECTION (ADDITION 4) --- */}
      <section id="roadmap" className="py-32 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
            <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter">The <br />Path Ahead</h2>
            <p className="max-w-xs text-gray-500 font-bold uppercase text-[10px] tracking-widest leading-loose">
              Our 24-month strategy to onboard the next 100 million users to the decentralized web.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              { q: "Q1 2026", title: "Genesis", items: ["Mainnet Launch", "Nexus Wallet Beta"], active: true },
              { q: "Q2 2026", title: "Expansion", items: ["Multi-chain Bridge", "Staking V2"], active: false },
              { q: "Q3 2026", title: "Intelligence", items: ["AI Trade Routing", "Governance Launch"], active: false },
              { q: "Q4 2026", title: "Ascension", items: ["Physical Debit Cards", "L3 Scaling"], active: false }
            ].map((phase, i) => (
              <div key={i} className={`p-8 rounded-3xl border ${phase.active ? "border-indigo-500 bg-indigo-500/10" : "border-white/5 bg-white/2"} transition-all`}>
                <span className={`text-[10px] font-black uppercase px-2 py-1 rounded ${phase.active ? "bg-indigo-500" : "bg-white/10"}`}>{phase.q}</span>
                <h3 className="text-2xl font-black mt-6 mb-4 italic">{phase.title}</h3>
                <ul className="space-y-3">
                  {phase.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-xs text-gray-400">
                      <CheckCircle2 size={14} className={phase.active ? "text-indigo-400" : "text-gray-700"} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-40 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600/10 -z-10 blur-[100px]" />
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-8xl font-black tracking-tighter mb-10 italic">READY FOR <br /> DECENTRALIZATION?</h2>
          <button className="group relative px-12 py-6 bg-white text-black font-black uppercase text-sm tracking-[0.3em] overflow-hidden transition-all hover:pr-16">
            <span className="relative z-10">Start Trading Now</span>
            <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:right-4 transition-all">
              <ChevronRight size={24} />
            </div>
          </button>
        </div>
      </section>


      <Governance />
      <EcosystemMap />
      <FAQSection />


      {/* --- FOOTER --- */}
      <footer className="pt-20 pb-10 px-6 border-t border-white/5 bg-black">
        <div className="container mx-auto grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Layers className="text-indigo-500" size={32} />
              <span className="text-2xl font-black uppercase tracking-tighter italic">Nexus</span>
            </div>
            <p className="text-gray-500 max-w-sm font-medium">Empowering the world through transparent, secure, and lightning-fast financial infrastructure.</p>
          </div>
          <div>
            <h4 className="text-white font-black uppercase text-[10px] tracking-widest mb-6">Product</h4>
            <div className="flex flex-col gap-4 text-sm text-gray-500 font-bold">
              <a href="#" className="hover:text-white">Exchange</a>
              <a href="#" className="hover:text-white">Nexus Card</a>
              <a href="#" className="hover:text-white">Staking</a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-black uppercase text-[10px] tracking-widest mb-6">Social</h4>
            <div className="flex flex-col gap-4 text-sm text-gray-500 font-bold">
              <a href="#" className="hover:text-white">Twitter / X</a>
              <a href="#" className="hover:text-white">Discord</a>
              <a href="#" className="hover:text-white">Telegram</a>
            </div>
          </div>
        </div>
        <div className="container mx-auto text-[10px] font-bold text-gray-600 uppercase tracking-widest flex flex-col md:flex-row justify-between gap-4">
          <p>© 2026 NEXUS PROTOCOL LABS. ALL SYSTEMS OPERATIONAL.</p>
          <div className="flex gap-6">
            <span>SECURE ENCRYPTION: AES-256</span>
            <span>UPTIME: 99.99%</span>
          </div>
        </div>
      </footer>
    </main>
  );
}