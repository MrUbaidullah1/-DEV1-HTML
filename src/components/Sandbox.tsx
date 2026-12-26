import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, RotateCw, Globe, Wifi, Eye } from 'lucide-react';

interface SandboxProps {
  code: string;
  onBack: () => void;
  language: 'en' | 'ha' | 'ar';
}

const TEXTS = {
  en: {
    back: 'Back to Editor',
    reload: 'Refresh',
    preview: 'Preview',
    address: 'sandbox://dev1-html/index.html'
  },
  ha: {
    back: 'Koma kan Mayaki',
    reload: 'Sake Lodawa',
    preview: 'Gwaji',
    address: 'sandbox://dev1-html/index.html'
  },
  ar: {
    back: 'العودة للمحرر',
    reload: 'تحديث',
    preview: 'معاينة مباشرة',
    address: 'sandbox://dev1-html/index.html'
  }
};

export default function Sandbox({ code, onBack, language }: SandboxProps) {
  const [iframeKey, setIframeKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const t = TEXTS[language] || TEXTS.en;

  const handleReload = () => {
    setLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [iframeKey]);

  return (
    <div className="flex flex-col h-screen w-screen bg-[#010203] text-white overflow-hidden relative">
      
      {/* Top Professional Browser Header */}
      <div className="bg-[#0A0D10] border-b border-white/10 px-4 py-3 flex items-center justify-between select-none z-20 h-14">
        
        {/* Row 1: Back to Editor & Title Preview */}
        <div className="flex items-center gap-3">
          <button
            id="btn-back-to-editor"
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:text-white text-slate-300 rounded-lg text-xs font-bold transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.back}</span>
          </button>

          <span className="hidden sm:inline-block text-xs font-mono text-slate-700">|</span>

          <span className="text-xs font-black tracking-widest uppercase text-[#60A5FA] flex items-center gap-1.5">
            <Eye className="w-4 h-4" />
            <span>{t.preview}</span>
          </span>
        </div>

        {/* Address Bar Emulator (Desktop and Tablets) */}
        <div className="hidden md:flex flex-1 mx-8 items-center gap-2 bg-black/40 border border-white/5 rounded-lg px-3 py-1.5 font-mono text-xs text-slate-400 justify-center max-w-lg">
          <Globe className="w-3.5 h-3.5 text-slate-500" />
          <span className="truncate text-[11px] text-slate-400">{t.address}</span>
        </div>

        {/* Action Button: Refresh */}
        <div className="flex items-center gap-2">
          <button
            id="btn-refresh-sandbox"
            onClick={handleReload}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 text-slate-200 hover:text-[#60A5FA] rounded-lg text-xs font-bold transition-all cursor-pointer"
            title={t.reload}
          >
            <RotateCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#60A5FA]' : ''}`} />
            <span>{t.reload}</span>
          </button>
        </div>
      </div>

      {/* Main Sandbox Iframe wrapper filled to occupy full remaining height */}
      <div className="flex-1 relative bg-white flex flex-col overflow-hidden w-full">
        
        {loading && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm z-30 flex flex-col items-center justify-center space-y-3 p-4">
            <div className="w-8 h-8 border-4 border-[#60A5FA] border-t-transparent rounded-full animate-spin" />
            <span className="text-[10px] font-mono text-[#60A5FA] uppercase tracking-widest animate-pulse">
              Compiling virtual layout DOM...
            </span>
          </div>
        )}

        <iframe
          key={iframeKey}
          srcDoc={code}
          title="Dev1 Live Preview Sandbox"
          sandbox="allow-scripts allow-modals allow-popups"
          className="w-full flex-1 border-none bg-white text-black"
          onLoad={() => setLoading(false)}
        />
      </div>

      {/* Simulated Developer Log overlay status bottom bar */}
      <div className="bg-[#0A0D10] border-t border-white/5 px-4 py-2 font-mono text-[9px] text-slate-500 flex justify-between items-center select-none h-8">
        <div className="flex items-center gap-1">
          <Wifi className="w-3 h-3 text-emerald-500 animate-pulse" />
          <span className="uppercase font-bold tracking-wider text-emerald-500">Live Virtual Server Active</span>
        </div>
        <span>HTML5 Standard Sandbox</span>
      </div>
    </div>
  );
}
