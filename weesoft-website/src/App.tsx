import { useState, useEffect } from 'react';

function App() {
  const [visibleLines, setVisibleLines] = useState(0);
  

  const terminalLines = [
    "$ craig --init",
    "→ Chargement des modules cognitifs... ✓",
    "→ Initialisation du moteur graphique... ✓",
    "→ Agent prêt.",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines((prev) => (prev < terminalLines.length ? prev + 1 : prev));
    }, 700);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center relative overflow-hidden">
      {/* Fond à points */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:60px_60px] opacity-70" />

      <div className="relative z-10 w-full max-w-[620px] px-6 text-center font-mono" id ="main-content">
        
        {/* Robot pixel art */}
        <div className="flex justify-center mb-6">
          <div className="bg-white ">
            <img src="/craig-logo.svg" alt="Craig Robot" width="110" height="110" />
          </div>
        </div>

        {/* Titre principal */}
        <h1 className="text-[62px] leading-none font-black text-gray-900 tracking-[-2px] mb-2">
          C.R.A.I.G
        </h1>

        {/* Sous-titre */}
        <p className="text-gray-500 text-[15px] tracking-[3.5px] uppercase font-medium mb-14">
          COGNITIVE REASONING AGENT FOR INTELLIGENT GRAPHICAL
        </p>

        {/* Terminal stylé */}
        <div className="bg-[#0a0a0a] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl mb-14 mx-auto max-w-md">
          <div className="bg-[#1f1f1f] px-5 py-3 flex items-center gap-2 border-b border-gray-800">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-gray-400 text-xs font-mono ml-3">craig@terminal</span>
          </div>

          <div className="p-8 text-left font-mono text-emerald-400 text-[15px] leading-relaxed min-h-[170px]">
            {terminalLines.map((line, i) => (
              <div key={i} className={i < visibleLines ? "opacity-100" : "opacity-0"}>
                {line}
              </div>
            ))}
            {visibleLines >= terminalLines.length && (
              <div className="flex items-center gap-1.5 mt-3">
                <span className="text-emerald-500">$</span>
                <span className="animate-pulse">█</span>
              </div>
            )}
          </div>
        </div>

        {/* Boutons */}
        <div className="flex flex-wrap justify-center gap-1">
          {["PERCEPTION", "ADMINISTRATION", "MONITORING", "SETTINGS"].map((text) => (
            <button
              key={text}
              className="px-4 py-3.5 bg-white border border-gray-200 hover:border-gray-300 rounded-2xl text-sm font-semibold text-gray-700 transition-all active:scale-95 shadow-sm"
            >
              {text}
            </button>
          ))}
        </div>

        {/* Version */}
        <p className="mt-10 text-gray-400 text-xs tracking-widest">
          V1.0.0 — SYSTÈME OPÉRATIONNEL
        </p>
      </div>

      
    </div>
  );
}

export default App;