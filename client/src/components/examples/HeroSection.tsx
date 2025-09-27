import { useState } from 'react';
import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  const [activeSection, setActiveSection] = useState('church');

  return (
    <HeroSection 
      activeSection={activeSection} 
      onSectionChange={setActiveSection} 
    />
  );
}