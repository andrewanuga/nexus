import { Activity, Server } from "lucide-react";

const EcosystemMap = () => {
  return (
    <section className="py-32 px-6 border-y border-white/5 overflow-hidden">
      <div className="container mx-auto relative">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black uppercase tracking-tighter italic mb-4">Global Network</h2>
          <p className="text-gray-500 uppercase text-[10px] tracking-widest font-bold">Nodes active in 42 countries and counting</p>
        </div>

        {/* This represents the "Globe" visualization container */}
        <div className="relative aspect-video w-full max-w-5xl mx-auto rounded-[60px] bg-linear-to-b from-indigo-900/10 to-transparent border border-white/5 flex items-center justify-center overflow-hidden">
          {/* Animated "Pings" representing nodes */}
          {[
            { t: "15%", l: "20%" }, { t: "45%", l: "55%" }, { t: "30%", l: "80%" },
            { t: "70%", l: "15%" }, { t: "80%", l: "75%" }, { t: "20%", l: "40%" }
          ].map((pos, i) => (
            <div key={i} className="absolute" style={{ top: pos.t, left: pos.l }}>
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
              </div>
            </div>
          ))}
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.1),transparent_70%)]" />
          
          {/* Dashboard Overlay */}
          <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/60 backdrop-blur-xl rounded-3xl border border-white/10 flex flex-wrap justify-between gap-6">
            <div className="flex items-center gap-4">
              <Activity className="text-green-400" size={20} />
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Network Health</p>
                <p className="text-sm font-black">99.98% OPTIMAL</p>
              </div>
            </div>
            <div className="flex items-center gap-4 border-l border-white/10 pl-6">
              <Server className="text-indigo-400" size={20} />
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Active Validators</p>
                <p className="text-sm font-black">14,202 NODES</p>
              </div>
            </div>
            <button className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-500 transition-colors">
              Node Explorer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcosystemMap