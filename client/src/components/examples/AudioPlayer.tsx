import { useState } from 'react';
import AudioPlayer from '../AudioPlayer';
import { Button } from '@/components/ui/button';

export default function AudioPlayerExample() {
  const [section, setSection] = useState<'church' | 'wedding' | 'photos'>('church');

  const sections = [
    { key: 'church' as const, label: 'Церковь', color: 'hsl(260 75% 65%)' },
    { key: 'wedding' as const, label: 'Свадьба', color: 'hsl(340 85% 70%)' },
    { key: 'photos' as const, label: 'Фоточки', color: 'hsl(180 70% 60%)' }
  ];

  return (
    <div className="p-8 bg-background min-h-screen">
      <h2 className="text-2xl font-bold text-foreground mb-6">Аудиоплеер</h2>
      
      <div className="flex gap-4 mb-8">
        {sections.map((sect) => (
          <Button
            key={sect.key}
            onClick={() => setSection(sect.key)}
            variant={section === sect.key ? 'default' : 'outline'}
            style={{
              backgroundColor: section === sect.key ? sect.color : 'transparent',
              borderColor: sect.color
            }}
            data-testid={`section-${sect.key}`}
          >
            {sect.label}
          </Button>
        ))}
      </div>

      <p className="text-muted-foreground mb-4">
        Выберите раздел выше, чтобы изменить музыку. Плеер появится в правом нижнем углу.
      </p>

      <AudioPlayer 
        section={section} 
        accentColor={sections.find(s => s.key === section)?.color || 'hsl(260 75% 65%)'} 
      />
    </div>
  );
}