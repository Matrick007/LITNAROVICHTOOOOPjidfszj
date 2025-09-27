import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  section: 'church' | 'wedding' | 'photos';
  accentColor: string;
}

export default function AudioPlayer({ section, accentColor }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Todo: remove mock functionality - replace with real audio URLs
  const audioSources = {
    church: '/audio/church-music.mp3', // Classical church music
    wedding: '/audio/wedding-music.mp3', // Romantic wedding music
    photos: '/audio/ambient-music.mp3' // Ambient photo viewing music
  };

  const sectionTitles = {
    church: 'Церковная музыка',
    wedding: 'Свадебная мелодия', 
    photos: 'Фоновая музыка'
  };

  useEffect(() => {
    // Auto-start music when section changes
    if (audioRef.current) {
      audioRef.current.volume = volume;
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      }
    }
  }, [section]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const handleEnded = () => {
        setIsPlaying(false);
      };
      
      audio.addEventListener('ended', handleEnded);
      return () => audio.removeEventListener('ended', handleEnded);
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 bg-card/90 backdrop-blur-sm border border-card-border rounded-xl p-4 shadow-lg z-40 min-w-64">
      {/* Hidden audio element */}
      <audio 
        ref={audioRef}
        src={audioSources[section]}
        loop
        preload="metadata"
      />
      
      {/* Player Header */}
      <div className="mb-3">
        <h4 
          className="font-medium text-sm"
          style={{ color: accentColor }}
          data-testid="audio-title"
        >
          {sectionTitles[section]}
        </h4>
        <p className="text-xs text-muted-foreground">
          {section === 'church' && 'Духовная музыка'}
          {section === 'wedding' && 'Романтические мелодии'}  
          {section === 'photos' && 'Атмосферные звуки'}
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="p-2 rounded-full hover-elevate transition-all duration-200"
          style={{ backgroundColor: accentColor }}
          data-testid="audio-play-pause"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-white" />
          ) : (
            <Play className="w-4 h-4 text-white ml-0.5" />
          )}
        </button>

        {/* Volume Control */}
        <div className="flex-1 flex items-center gap-2">
          <button
            onClick={toggleMute}
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="audio-mute"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
          
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="flex-1 h-1 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, ${accentColor} 0%, ${accentColor} ${(isMuted ? 0 : volume) * 100}%, rgb(156 163 175) ${(isMuted ? 0 : volume) * 100}%, rgb(156 163 175) 100%)`
            }}
            data-testid="audio-volume"
          />
        </div>
      </div>

      {/* Playing Indicator */}
      {isPlaying && (
        <div className="mt-3 flex items-center justify-center gap-1">
          <div className="w-1 h-3 bg-current animate-pulse" style={{ color: accentColor }} />
          <div className="w-1 h-4 bg-current animate-pulse delay-75" style={{ color: accentColor }} />
          <div className="w-1 h-3 bg-current animate-pulse delay-150" style={{ color: accentColor }} />
          <span className="ml-2 text-xs text-muted-foreground">
            Воспроизводится...
          </span>
        </div>
      )}
    </div>
  );
}