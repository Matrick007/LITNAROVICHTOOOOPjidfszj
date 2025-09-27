import { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import PhotoSection from '@/components/PhotoSection';

export default function Home() {
  const [activeSection, setActiveSection] = useState<'church' | 'wedding' | 'photos'>('church');

  const handleSectionChange = (section: 'church' | 'wedding' | 'photos') => {
    setActiveSection(section);
    
    // Smooth scroll to section
    const element = document.getElementById(`section-${section}`);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <HeroSection 
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />
      
      {/* Photo Sections */}
      <div id="section-church" className={activeSection === 'church' ? 'block' : 'hidden'}>
        <PhotoSection section="church" />
      </div>
      
      <div id="section-wedding" className={activeSection === 'wedding' ? 'block' : 'hidden'}>
        <PhotoSection section="wedding" />
      </div>
      
      <div id="section-photos" className={activeSection === 'photos' ? 'block' : 'hidden'}>
        <PhotoSection section="photos" />
      </div>
    </div>
  );
}