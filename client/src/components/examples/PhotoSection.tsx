import { useState } from 'react';
import PhotoSection from '../PhotoSection';
import { Button } from '@/components/ui/button';

export default function PhotoSectionExample() {
  const [section, setSection] = useState<'church' | 'wedding' | 'photos'>('church');

  const sections = [
    { key: 'church' as const, label: 'Церковь', color: 'hsl(260 75% 65%)' },
    { key: 'wedding' as const, label: 'Свадьба', color: 'hsl(340 85% 70%)' },
    { key: 'photos' as const, label: 'Фоточки', color: 'hsl(180 70% 60%)' }
  ];

  return (
    <div className="bg-background">
      {/* Section Switcher */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur-sm border border-card-border rounded-xl p-2 z-50">
        <div className="flex gap-2">
          {sections.map((sect) => (
            <Button
              key={sect.key}
              onClick={() => setSection(sect.key)}
              size="sm"
              variant={section === sect.key ? 'default' : 'ghost'}
              style={{
                backgroundColor: section === sect.key ? sect.color : 'transparent',
                color: section === sect.key ? 'white' : undefined
              }}
              data-testid={`section-switch-${sect.key}`}
            >
              {sect.label}
            </Button>
          ))}
        </div>
      </div>

      <PhotoSection section={section} />
    </div>
  );
}