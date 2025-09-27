import { useState } from 'react';
import PhotoModal from '../PhotoModal';
import { Button } from '@/components/ui/button';
import churchImage1 from '@assets/stock_images/beautiful_wedding_ce_c9991bd1.jpg';
import churchImage2 from '@assets/stock_images/beautiful_wedding_ce_5e52335c.jpg';
import churchImage3 from '@assets/stock_images/beautiful_wedding_ce_b0982c6a.jpg';

//todo: remove mock functionality
const mockPhotos = [
  {
    id: '1',
    src: churchImage1,
    title: 'Церковная церемония',
    description: 'Красивая церемония в древней церкви с потрясающим освещением и прекрасными деталями архитектуры.'
  },
  {
    id: '2', 
    src: churchImage2,
    title: 'Священный момент',
    description: 'Момент благословения в торжественной атмосфере храма с золотыми куполами.'
  },
  {
    id: '3',
    src: churchImage3,
    title: 'Церковный интерьер',
    description: 'Величественный интерьер храма с прекрасными деталями и священными иконами.'
  }
];

export default function PhotoModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(mockPhotos[0]);

  const openModal = (photo: any) => {
    setSelectedPhoto(photo);
    setIsOpen(true);
  };

  return (
    <div className="p-8 bg-background min-h-screen">
      <h2 className="text-2xl font-bold text-foreground mb-6">Нажмите на фото для просмотра</h2>
      
      <div className="grid grid-cols-3 gap-4 mb-8">
        {mockPhotos.map((photo, index) => (
          <img
            key={photo.id}
            src={photo.src}
            alt={photo.title}
            className="w-full h-48 object-cover rounded-lg cursor-pointer hover-elevate"
            onClick={() => openModal(photo)}
            data-testid={`photo-thumb-${index}`}
          />
        ))}
      </div>

      <Button onClick={() => setIsOpen(true)} data-testid="open-modal">
        Открыть модальное окно
      </Button>

      <PhotoModal
        photo={selectedPhoto}
        photos={mockPhotos}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        accentColor="hsl(260, 75%, 65%)"
      />
    </div>
  );
}