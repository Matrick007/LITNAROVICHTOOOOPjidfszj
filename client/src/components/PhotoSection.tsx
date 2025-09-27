import { useState } from 'react';
import PhotoSlider from './PhotoSlider';
import PhotoModal from './PhotoModal';
import AudioPlayer from './AudioPlayer';
import churchImage1 from '@assets/stock_images/beautiful_wedding_ce_c9991bd1.jpg';
import churchImage2 from '@assets/stock_images/beautiful_wedding_ce_5e52335c.jpg';
import churchImage3 from '@assets/stock_images/beautiful_wedding_ce_b0982c6a.jpg';
import weddingImage1 from '@assets/stock_images/romantic_wedding_cou_e4c66593.jpg';
import weddingImage2 from '@assets/stock_images/romantic_wedding_cou_71e1a231.jpg';
import weddingImage3 from '@assets/stock_images/romantic_wedding_cou_f53beef5.jpg';
import lifestyleImage1 from '@assets/stock_images/beautiful_lifestyle__c3904b95.jpg';
import lifestyleImage2 from '@assets/stock_images/beautiful_lifestyle__0a756b6a.jpg';
import lifestyleImage3 from '@assets/stock_images/beautiful_lifestyle__09bbbef5.jpg';

interface Photo {
  id: string;
  src: string;
  title: string;
  description: string;
}

interface PhotoSectionProps {
  section: 'church' | 'wedding' | 'photos';
}

export default function PhotoSection({ section }: PhotoSectionProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Todo: remove mock functionality
  const photoData = {
    church: {
      title: 'Церковь - Духовные моменты',
      accentColor: 'hsl(260, 75%, 65%)',
      photos: [
        { id: 'c1', src: churchImage1, title: 'Священная церемония', description: 'Торжественная церемония в древней церкви с прекрасным освещением и атмосферой благоговения.' },
        { id: 'c2', src: churchImage2, title: 'Молитвенный момент', description: 'Момент тихой молитвы в красивом храме с золотыми куполами и иконами.' },
        { id: 'c3', src: churchImage3, title: 'Церковная архитектура', description: 'Величественная архитектура храма с детализированными фресками и священными образами.' },
        { id: 'c4', src: churchImage1, title: 'Благословение', description: 'Священный момент благословения в торжественной обстановке.' },
        { id: 'c5', src: churchImage2, title: 'Духовное единение', description: 'Момент духовного единения и молитвы в прекрасном храме.' },
        { id: 'c6', src: churchImage3, title: 'Святая традиция', description: 'Продолжение древних традиций в современном мире.' }
      ]
    },
    wedding: {
      title: 'Свадьба - Романтические мгновения',
      accentColor: 'hsl(340, 85%, 70%)', 
      photos: [
        { id: 'w1', src: weddingImage1, title: 'Первый танец', description: 'Романтический первый танец молодоженов под звездным небом.' },
        { id: 'w2', src: weddingImage2, title: 'Свадебная церемония', description: 'Трогательная церемония бракосочетания в окружении близких.' },
        { id: 'w3', src: weddingImage3, title: 'Момент счастья', description: 'Искренний момент радости и счастья в самый важный день.' },
        { id: 'w4', src: weddingImage1, title: 'Клятвы любви', description: 'Искренние клятвы любви перед алтарем.' },
        { id: 'w5', src: weddingImage2, title: 'Свадебный поцелуй', description: 'Первый поцелуй как муж и жена.' },
        { id: 'w6', src: weddingImage3, title: 'Празднование', description: 'Радостное празднование с семьей и друзьями.' }
      ]
    },
    photos: {
      title: 'Фоточки - Жизненные моменты',
      accentColor: 'hsl(180, 70%, 60%)',
      photos: [
        { id: 'p1', src: lifestyleImage1, title: 'Естественная красота', description: 'Захватывающий момент естественной красоты и грации.' },
        { id: 'p2', src: lifestyleImage2, title: 'Жизненная радость', description: 'Искренняя радость и смех в повседневной жизни.' },
        { id: 'p3', src: lifestyleImage3, title: 'Художественный портрет', description: 'Творческий портрет с прекрасной игрой света и тени.' },
        { id: 'p4', src: lifestyleImage1, title: 'Спонтанность', description: 'Спонтанный момент, запечатленный навсегда.' },
        { id: 'p5', src: lifestyleImage2, title: 'Эмоции', description: 'Чистые эмоции в их самом прекрасном виде.' },
        { id: 'p6', src: lifestyleImage3, title: 'Стиль жизни', description: 'Элегантный стиль жизни в каждой детали.' }
      ]
    }
  };

  const currentData = photoData[section];
  const sliderTypes: ('grid' | 'carousel' | 'masonry' | 'staggered' | 'fullwidth')[] = ['grid', 'carousel', 'masonry', 'staggered', 'fullwidth'];

  const handlePhotoClick = (photo: Photo) => {
    setSelectedPhoto(photo);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPhoto(null);
  };

  // Create 5 different sliders with different layouts
  const sliders = sliderTypes.map((type, index) => {
    const startIndex = index * 1;
    const sliderPhotos = currentData.photos.slice(startIndex, startIndex + 6);
    
    const sliderTitles = {
      grid: `${currentData.title} - Галерея`,
      carousel: `${currentData.title} - Карусель`, 
      masonry: `${currentData.title} - Мозаика`,
      staggered: `${currentData.title} - Каскад`,
      fullwidth: `${currentData.title} - Полноэкранные`
    };

    return (
      <PhotoSlider
        key={`${section}-${type}`}
        photos={sliderPhotos}
        title={sliderTitles[type]}
        sliderType={type}
        accentColor={currentData.accentColor}
        onPhotoClick={handlePhotoClick}
      />
    );
  });

  return (
    <section className="min-h-screen py-16 px-4 md:px-8" data-testid={`section-${section}`}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-bold font-serif mb-4"
            style={{ color: currentData.accentColor }}
          >
            {currentData.title.split(' - ')[0]}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {section === 'church' && 'Священные и торжественные моменты, запечатленные в стенах древних храмов'}
            {section === 'wedding' && 'Самые прекрасные и романтические моменты особенного дня'}
            {section === 'photos' && 'Искренние эмоции и красота повседневной жизни'}
          </p>
        </div>

        {/* Photo Sliders */}
        <div className="space-y-16">
          {sliders}
        </div>
      </div>

      {/* Photo Modal */}
      <PhotoModal
        photo={selectedPhoto}
        photos={currentData.photos}
        isOpen={isModalOpen}
        onClose={closeModal}
        accentColor={currentData.accentColor}
      />

      {/* Audio Player */}
      <AudioPlayer 
        section={section}
        accentColor={currentData.accentColor}
      />
    </section>
  );
}