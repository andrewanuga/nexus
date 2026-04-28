"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

const Governance = () => {
  const [voted, setVoted] = useState<string | null>(null);
  
  const proposals = [
    { id: "NIP-42", title: "Expand Liquidity to Polygon zkEVM", votes: "1.2M NEX", status: "Active" },
    { id: "NIP-43", title: "Adjust Staking Rewards to 14% APY", votes: "850K NEX", status: "Ending Soon" }
  ];

  return (
    <section id="governance" className="py-32 px-6 bg-[#080808]">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-6">Community <br />Governance</h2>
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              Nexus is owned by you. Propose changes, vote on upgrades, and shape the future of the protocol. 
              Our governance layer is fully on-chain and transparent.
            </p>
            <div className="flex gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-gray-800 flex items-center justify-center text-[10px] font-bold">U{i}</div>
                ))}
              </div>
              <div className="text-sm font-bold text-gray-400 self-center">+ 14,200 Delegates</div>
            </div>
          </div>

          <div className="space-y-4">
            {proposals.map((prop) => (
              <motion.div 
                key={prop.id}
                whileHover={{ x: 10 }}
                className="p-6 bg-white/3 border border-white/5 rounded-3xl group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{prop.id}</span>
                  <span className="px-2 py-1 rounded-md bg-green-500/10 text-green-400 text-[10px] font-bold uppercase">{prop.status}</span>
                </div>
                <h4 className="text-xl font-bold mb-6 group-hover:text-indigo-400 transition-colors">{prop.title}</h4>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setVoted(prop.id + "-yes")}
                    className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase transition-all ${voted === prop.id + "-yes" ? "bg-green-600 text-white" : "bg-white/5 hover:bg-green-600/20"}`}
                  >
                    Approve
                  </button>
                  <button 
                    onClick={() => setVoted(prop.id + "-no")}
                    className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase transition-all ${voted === prop.id + "-no" ? "bg-red-600 text-white" : "bg-white/5 hover:bg-red-600/20"}`}
                  >
                    Reject
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Governance