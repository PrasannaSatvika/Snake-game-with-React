import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'Cyber Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400'
  },
  {
    id: '2',
    title: 'Midnight Pulse',
    artist: 'Digital Echo',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/pulse/400/400'
  },
  {
    id: '3',
    title: 'Glitch Horizon',
    artist: 'AI Voyager',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/glitch/400/400'
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Audio play blocked', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full bg-black p-4">
      <div className="flex items-center gap-4 mb-4">
        <motion.div 
          animate={isPlaying ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="relative w-16 h-16 flex-shrink-0 border-2 border-[#ff00ff]"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover grayscale contrast-150"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="flex-1 min-w-0">
          <h3 className="text-[#00ffff] font-bold text-xs truncate uppercase">
            {currentTrack.title}
          </h3>
          <p className="text-[#ff00ff] text-[10px] truncate font-mono">
            BY::{currentTrack.artist}
          </p>
          <div className="flex items-center gap-2 mt-1 text-[#00ffff]/40 text-[8px] font-mono uppercase">
            [ AUDIO_STREAM_ACTIVE ]
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Progress Bar */}
        <div className="relative h-1 w-full bg-[#ff00ff]/20 overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-[#00ffff]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={handlePrev}
              className="text-[#00ffff] hover:text-[#ff00ff] transition-colors"
            >
              <SkipBack size={16} />
            </button>
            
            <button 
              onClick={togglePlay}
              className="w-10 h-10 flex items-center justify-center bg-[#ff00ff] text-black hover:bg-[#00ffff] transition-colors"
            >
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            </button>

            <button 
              onClick={handleNext}
              className="text-[#00ffff] hover:text-[#ff00ff] transition-colors"
            >
              <SkipForward size={16} />
            </button>
          </div>

          <div className="flex items-center gap-2 text-[#00ffff]/60">
            <Volume2 size={16} />
            <div className="w-12 h-0.5 bg-[#00ffff]/20">
              <div className="w-3/4 h-full bg-[#00ffff]" />
            </div>
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
    </div>
  );
};
