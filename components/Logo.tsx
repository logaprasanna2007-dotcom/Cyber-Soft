
import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeMap = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-48 h-48'
  };

  return (
    <div className={`relative flex items-center justify-center rounded-full ${sizeMap[size]} ${className}`}>
      {/* Background Glow */}
      <div className="absolute inset-0 rounded-full bg-cyan-500/10 animate-pulse blur-xl"></div>
      
      <svg 
        viewBox="0 0 200 200" 
        className="relative z-10 w-full h-full drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Black Frame */}
        <circle cx="100" cy="100" r="98" fill="#020617" />
        <circle cx="100" cy="100" r="94" stroke="#0891b2" strokeWidth="2" strokeDasharray="10 5" className="animate-[spin_30s_linear_infinite]" />
        
        {/* Grey/Silver Middle Ring */}
        <circle cx="100" cy="100" r="85" fill="#e2e8f0" />
        
        {/* Dark Text Band */}
        <path d="M100 25 A75 75 0 0 1 100 175 A75 75 0 0 1 100 25" fill="none" stroke="#0f172a" strokeWidth="26" />
        
        {/* Inner Silver Ring */}
        <circle cx="100" cy="100" r="58" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
        
        {/* Central Black Core */}
        <circle cx="100" cy="100" r="50" fill="#020617" stroke="#06b6d4" strokeWidth="2" />
        
        {/* White Diamond/Nib Symbol */}
        <path d="M100 65 L125 90 L100 115 L75 90 Z" fill="#ffffff" />
        <path d="M100 120 L115 135 L100 150 L85 135 Z" fill="#06b6d4" opacity="0.8" />
        
        {/* Branding Text */}
        <text x="50%" y="20" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900" fontFamily="monospace" letterSpacing="4">SONA</text>
        
        {/* BCA / CYS sides */}
        <text x="40" y="105" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="monospace">BCA</text>
        <text x="160" y="105" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="monospace">CYS</text>
        
        {/* Bottom Curved Text Placeholder Representation */}
        <text x="50%" y="188" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="bold" letterSpacing="1">TECHVISTA | CYBERNOVA</text>
        
        {/* Star elements */}
        <circle cx="45" cy="65" r="3" fill="#0f172a" />
        <circle cx="155" cy="65" r="3" fill="#0f172a" />
      </svg>
      
      {/* Tech line detail */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-cyan-500/20 pointer-events-none"></div>
    </div>
  );
};

export default Logo;
