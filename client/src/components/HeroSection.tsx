import { useState } from 'react';
import heroVideo from '@assets/stock_images/cinematic_wedding_vi_280ffc3e.jpg';

interface HeroSectionProps {
  onSectionChange: (section: 'church' | 'wedding' | 'photos') => void;
  activeSection: string;
}

export default function HeroSection({ onSectionChange, activeSection }: HeroSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Video/Image with Dark Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroVideo} 
          alt="Wedding background"
          className="w-full h-full object-cover"
          data-testid="hero-background-image"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
          Прекрасные Моменты
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl">
          Коллекция самых важных и красивых мгновений нашей жизни
        </p>
        
        {/* Navigation Tabs with Glassmorphism */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-2 border border-white/20">
          <nav className="flex gap-2" data-testid="nav-tabs">
            {[
              { key: 'church', label: 'Церковь', color: 'hsl(260 75% 65%)' },
              { key: 'wedding', label: 'Свадьба', color: 'hsl(340 85% 70%)' },
              { key: 'photos', label: 'Фоточки', color: 'hsl(180 70% 60%)' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => onSectionChange(tab.key as any)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 hover-elevate ${
                  activeSection === tab.key 
                    ? 'text-white shadow-lg' 
                    : 'text-white/80 hover:text-white'
                }`}
                style={{
                  backgroundColor: activeSection === tab.key ? tab.color : 'transparent',
                  borderBottom: activeSection === tab.key ? `3px solid ${tab.color}` : 'none'
                }}
                data-testid={`nav-${tab.key}`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}