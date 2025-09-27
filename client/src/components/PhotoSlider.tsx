import { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';

interface Photo {
  id: string;
  src: string;
  title: string;
  description: string;
}

interface PhotoSliderProps {
  photos: Photo[];
  title: string;
  sliderType: 'grid' | 'carousel' | 'masonry' | 'staggered' | 'fullwidth';
  accentColor: string;
  onPhotoClick: (photo: Photo) => void;
}

export default function PhotoSlider({ photos, title, sliderType, accentColor, onPhotoClick }: PhotoSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const renderGrid = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {photos.slice(0, 6).map((photo, index) => (
        <div 
          key={photo.id} 
          className="relative group cursor-pointer hover-elevate rounded-lg overflow-hidden aspect-square"
          onClick={() => onPhotoClick(photo)}
          data-testid={`photo-grid-${index}`}
        >
          <img 
            src={photo.src} 
            alt={photo.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
            <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      ))}
    </div>
  );

  const renderCarousel = () => (
    <div className="relative">
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {photos.map((photo, index) => (
            <div 
              key={photo.id} 
              className="w-full flex-shrink-0 relative group cursor-pointer"
              onClick={() => onPhotoClick(photo)}
              data-testid={`photo-carousel-${index}`}
            >
              <img 
                src={photo.src} 
                alt={photo.title}
                className="w-full h-64 md:h-80 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center rounded-lg">
                <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover-elevate"
        data-testid="carousel-prev"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover-elevate"
        data-testid="carousel-next"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );

  const renderMasonry = () => (
    <div className="columns-2 md:columns-3 gap-4 space-y-4">
      {photos.map((photo, index) => (
        <div 
          key={photo.id} 
          className="relative group cursor-pointer hover-elevate rounded-lg overflow-hidden break-inside-avoid mb-4"
          style={{ height: `${200 + Math.random() * 100}px` }}
          onClick={() => onPhotoClick(photo)}
          data-testid={`photo-masonry-${index}`}
        >
          <img 
            src={photo.src} 
            alt={photo.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
            <Eye className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      ))}
    </div>
  );

  const renderStaggered = () => (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="flex-1 space-y-4">
        {photos.slice(0, 3).map((photo, index) => (
          <div 
            key={photo.id}
            className="relative group cursor-pointer hover-elevate rounded-lg overflow-hidden"
            onClick={() => onPhotoClick(photo)}
            data-testid={`photo-staggered-${index}`}
          >
            <img 
              src={photo.src} 
              alt={photo.title}
              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
              <Eye className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex-1 space-y-4 md:mt-8">
        {photos.slice(3, 6).map((photo, index) => (
          <div 
            key={photo.id}
            className="relative group cursor-pointer hover-elevate rounded-lg overflow-hidden"
            onClick={() => onPhotoClick(photo)}
            data-testid={`photo-staggered-${index + 3}`}
          >
            <img 
              src={photo.src} 
              alt={photo.title}
              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
              <Eye className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderFullWidth = () => (
    <div className="relative h-96 rounded-lg overflow-hidden group cursor-pointer hover-elevate">
      <img 
        src={photos[currentIndex]?.src} 
        alt={photos[currentIndex]?.title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        onClick={() => onPhotoClick(photos[currentIndex])}
        data-testid="photo-fullwidth"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
        <Eye className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {photos.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex(index);
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-white' : 'bg-white/50'
            }`}
            data-testid={`fullwidth-dot-${index}`}
          />
        ))}
      </div>
    </div>
  );

  const renderSlider = () => {
    switch (sliderType) {
      case 'grid': return renderGrid();
      case 'carousel': return renderCarousel();
      case 'masonry': return renderMasonry();
      case 'staggered': return renderStaggered();
      case 'fullwidth': return renderFullWidth();
      default: return renderGrid();
    }
  };

  return (
    <div className="mb-12">
      <h3 
        className="text-2xl font-bold mb-6 pb-2 border-b-2 inline-block"
        style={{ 
          color: accentColor,
          borderColor: accentColor 
        }}
      >
        {title}
      </h3>
      {renderSlider()}
    </div>
  );
}