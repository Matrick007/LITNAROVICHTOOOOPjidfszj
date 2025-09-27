import PhotoSlider from '../PhotoSlider';
import churchImage1 from '@assets/stock_images/beautiful_wedding_ce_c9991bd1.jpg';
import churchImage2 from '@assets/stock_images/beautiful_wedding_ce_5e52335c.jpg';
import churchImage3 from '@assets/stock_images/beautiful_wedding_ce_b0982c6a.jpg';

//todo: remove mock functionality
const mockPhotos = [
  {
    id: '1',
    src: churchImage1,
    title: 'Церковная церемония',
    description: 'Красивая церемония в древней церкви с потрясающим освещением'
  },
  {
    id: '2', 
    src: churchImage2,
    title: 'Священный момент',
    description: 'Момент благословения в торжественной атмосфере'
  },
  {
    id: '3',
    src: churchImage3,
    title: 'Церковный интерьер',
    description: 'Величественный интерьер храма с прекрасными деталями'
  }
];

export default function PhotoSliderExample() {
  const handlePhotoClick = (photo: any) => {
    console.log('Photo clicked:', photo.title);
  };

  return (
    <div className="p-8 bg-background min-h-screen">
      <PhotoSlider
        photos={mockPhotos}
        title="Церковь - Священные моменты"
        sliderType="grid"
        accentColor="hsl(260, 75%, 65%)"
        onPhotoClick={handlePhotoClick}
      />
    </div>
  );
}