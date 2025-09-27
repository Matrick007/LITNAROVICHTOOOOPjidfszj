import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Photo {
  id: string;
  src: string;
  title: string;
  description: string;
}

interface PhotoModalProps {
  photo: Photo | null;
  photos: Photo[];
  isOpen: boolean;
  onClose: () => void;
  accentColor: string;
}

export default function PhotoModal({ photo, photos, isOpen, onClose, accentColor }: PhotoModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (photo && photos) {
      const index = photos.findIndex(p => p.id === photo.id);
      setCurrentIndex(index >= 0 ? index : 0);
    }
  }, [photo, photos]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          navigatePhoto(-1);
          break;
        case 'ArrowRight':
          navigatePhoto(1);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, photos.length]);

  const navigatePhoto = (direction: number) => {
    const newIndex = (currentIndex + direction + photos.length) % photos.length;
    setCurrentIndex(newIndex);
  };

  if (!isOpen || !photo) return null;

  const currentPhoto = photos[currentIndex] || photo;

  return (
    <div 
      className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      data-testid="photo-modal"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover-elevate z-10"
        data-testid="modal-close"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Navigation Buttons */}
      {photos.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigatePhoto(-1);
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover-elevate z-10"
            data-testid="modal-prev"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigatePhoto(1);
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover-elevate z-10"
            data-testid="modal-next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Modal Content */}
      <div 
        className="max-w-7xl max-h-full w-full flex flex-col lg:flex-row gap-8 items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="flex-1 max-h-[80vh]">
          <img
            src={currentPhoto.src}
            alt={currentPhoto.title}
            className="w-full h-full object-contain rounded-lg"
            data-testid="modal-image"
          />
        </div>

        {/* Details Panel */}
        <div className="lg:w-96 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
          <h2 
            className="text-2xl font-bold mb-4"
            style={{ color: accentColor }}
            data-testid="modal-title"
          >
            {currentPhoto.title}
          </h2>
          <p className="text-white/90 text-lg leading-relaxed mb-6" data-testid="modal-description">
            {currentPhoto.description}
          </p>

          {/* Photo Counter */}
          <div className="flex justify-between items-center text-white/70">
            <span data-testid="modal-counter">
              {currentIndex + 1} из {photos.length}
            </span>
            
            {/* Photo Indicators */}
            {photos.length > 1 && (
              <div className="flex gap-2">
                {photos.slice(0, 5).map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'bg-white' : 'bg-white/30'
                    }`}
                  />
                ))}
                {photos.length > 5 && currentIndex >= 5 && (
                  <span className="text-xs">...</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Touch/Swipe Instructions */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm">
        <span className="hidden md:inline">Используйте ← → для навигации, ESC для закрытия</span>
        <span className="md:hidden">Свайпните для навигации</span>
      </div>
    </div>
  );
}