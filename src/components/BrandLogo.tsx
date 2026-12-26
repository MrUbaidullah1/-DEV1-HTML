import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const [logoSrc, setLogoSrc] = useState<string | null>(null);

  // Load custom logo from localStorage on mount and register a listener for real-time updates
  useEffect(() => {
    const loadLogo = () => {
      const stored = localStorage.getItem('dev1_html_custom_logo_v1');
      setLogoSrc(stored || null);
    };

    loadLogo();

    // Custom event listener to synchronize logo changes instantly across pages
    window.addEventListener('dev1_logo_changed', loadLogo);
    return () => {
      window.removeEventListener('dev1_logo_changed', loadLogo);
    };
  }, []);

  // Responsive dimension classes
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
    xl: 'w-36 h-36 border-4 border-slate-700/20',
  };

  return (
    <motion.div
      initial={{ scale: 0.92, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      className={`relative mx-auto flex items-center justify-center rounded-full select-none ${sizeClasses[size]} ${className}`}
    >
      {/* Background glow behind logo */}
      <div 
        className="absolute inset-0 rounded-full bg-sky-500/20 blur-xl animate-pulse pointer-events-none" 
        style={{ animationDuration: '4s' }}
      />

      {logoSrc ? (
        // Custom interactive uploaded logo image
        <img
          src={logoSrc}
          alt="Dev1 HTML Custom Logo"
          referrerPolicy="no-referrer"
          className="w-full h-full rounded-full object-cover border-2 border-slate-100/10 shadow-lg shadow-sky-500/20"
        />
      ) : (
        // Premium default Official Ubaidu Tech / Dev1 HTML SVG Logo
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(14,165,233,0.35)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Outer metallic shine linear gradients */}
            <linearGradient id="metalBezel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="25%" stopColor="#8A9BA8" />
              <stop offset="50%" stopColor="#2C3E50" />
              <stop offset="75%" stopColor="#8A9BA8" />
              <stop offset="100%" stopColor="#34495E" />
            </linearGradient>

            <radialGradient id="innerEclipse" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#15304b" />
              <stop offset="60%" stopColor="#0B1D2E" />
              <stop offset="100%" stopColor="#03080F" />
            </radialGradient>

            {/* Glowing neon filters */}
            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            
            <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComponentTransfer in="blur" result="glow">
                <feFuncA type="linear" slope="0.8" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer Highly Polish Metal Dial bezel ring */}
          <circle cx="100" cy="100" r="96" fill="url(#metalBezel)" />
          <circle cx="100" cy="100" r="94" fill="#010203" />
          <circle cx="100" cy="100" r="92" fill="url(#metalBezel)" />
          
          {/* Inner Dark Blue Dial Space */}
          <circle cx="100" cy="100" r="84" fill="url(#innerEclipse)" />
          
          {/* Subtle concentric inner neon track ring */}
          <circle cx="100" cy="100" r="76" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.15" strokeDasharray="6 3" />
          <circle cx="100" cy="100" r="72" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.4" />

          {/* Glowing Vector Brain Design Pattern (Matches Ubaidutech Logo) */}
          <g filter="url(#cyanGlow)" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.95">
            {/* Left Hemisphere stylized lobes paths */}
            <path d="M100 78 C88 78, 80 73, 80 65 C80 58, 86 52, 92 52 C96 52, 98 54, 100 58" />
            <path d="M80 65 C70 65, 62 70, 62 78 C62 86, 70 91, 78 91 C86 91, 94 86, 96 78" />
            <path d="M68 83 C58 85, 54 94, 54 100 C54 107, 62 112, 72 110" />
            
            {/* Right Hemisphere stylized lobes paths */}
            <path d="M100 78 C112 78, 120 73, 120 65 C120 58, 114 52, 108 52 C104 52, 102 54, 100 58" />
            <path d="M120 65 C130 65, 138 70, 138 78 C138 86, 130 91, 122 91 C114 91, 106 86, 104 78" />
            <path d="M132 83 C142 85, 146 94, 146 100 C146 107, 138 112, 128 110" />
          </g>

          {/* Central Logo Typography Brand Name */}
          {/* "UBAIDU" main core font style */}
          <text
            x="100"
            y="110"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="30"
            fontWeight="900"
            fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
            letterSpacing="0.5"
          >
            UBAIDU
          </text>

          {/* "TECH" electric style */}
          <text
            x="100"
            y="136"
            textAnchor="middle"
            fill="#38BDF8"
            fontSize="18"
            fontWeight="900"
            fontFamily="'Space Grotesk', 'Fira Code', 'Inter', monospace"
            letterSpacing="4"
            filter="url(#cyanGlow)"
          >
            TECH
          </text>

          {/* Lightbulb filaments or connectors representing glowing ideas */}
          <path
            d="M90 148 L90 155 Q100 162, 110 155 L110 148 Z"
            fill="#0E7490"
            stroke="#38BDF8"
            strokeWidth="1.5"
            opacity="0.8"
            filter="url(#cyanGlow)"
          />
          
          <path
            d="M93 158 A7 7 0 0 0 107 158"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#cyanGlow)"
          />
        </svg>
      )}
    </motion.div>
  );
}
