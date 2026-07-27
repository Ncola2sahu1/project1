import React from 'react';
import { User, Compass, MapPin, QrCode, Wallet, Camera } from 'lucide-react';

interface HeaderProps {
  onOpenAuth: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAuth, onNavigate, activeSection }) => {
  const navItems = [
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'trips', label: 'Trips', icon: MapPin },
    { id: 'pay', label: 'Pay', icon: QrCode },
    { id: 'expense', label: 'Expense', icon: Wallet },
    { id: 'photo', label: 'Photo', icon: Camera }
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
  };

  return (
    <>
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-sky-600/95 backdrop-blur-md text-white transition-all duration-200 border-b border-sky-400/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Top Left: Logo "AskMePlease" */}
          <div 
            onClick={() => handleNavClick('explore')}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-white/10 rounded-xl border border-white/20">
              {/* Origami Paper Plane SVG */}
              <svg viewBox="0 0 100 100" className="w-6 h-6 sm:w-7 sm:h-7 transform -rotate-12 group-hover:scale-110 transition-transform">
                <path d="M10 50 L90 10 L60 90 L45 55 Z" fill="#FFFFFF" opacity="0.9" />
                <path d="M45 55 L90 10 L60 90 Z" fill="#E0F2FE" />
                <path d="M45 55 L35 75 L50 65 Z" fill="#BAE6FD" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-2xl font-black tracking-tight leading-none text-white drop-shadow-sm">
                AskMePlease
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-widest text-sky-100 font-semibold uppercase mt-0.5">
                TRAVEL AROUND THE WORLD
              </span>
            </div>
          </div>

          {/* Top Right: Sign In Button */}
          <div className="flex items-center">
            <button
              id="header-sign-in-btn"
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/40 text-white text-xs sm:text-sm font-medium transition-all active:scale-95 shadow-sm"
            >
              <span>Sign In</span>
              <User className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* Floating Bottom Navigation Bar */}
      <nav 
        aria-label="Bottom Navigation"
        className="fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] sm:w-auto max-w-lg bg-white/95 backdrop-blur-xl border border-sky-100 rounded-full shadow-2xl p-1.5 sm:p-2 transition-all duration-300"
      >
        <div className="flex items-center justify-around sm:justify-center gap-1 sm:gap-3">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                id={`bottom-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md scale-105'
                    : 'text-gray-600 hover:text-sky-600 hover:bg-sky-50'
                }`}
              >
                <Icon className={`w-4 h-4 sm:w-4 sm:h-4 ${isActive ? 'text-white' : 'text-sky-500'}`} />
                <span className="text-[10px] sm:text-xs tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

