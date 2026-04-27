import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { Song } from '../types';
import { SONGS } from '../constants';

interface MusicPlayerProps {
  currentSong: Song;
  onSongChange: (song: Song) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ 
  currentSong, 
  onSongChange,
  isPlaying,
  setIsPlaying
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleSkip = (direction: 'next' | 'prev') => {
    const currentIndex = SONGS.findIndex(s => s.id === currentSong.id);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % SONGS.length;
    } else {
      nextIndex = (currentIndex - 1 + SONGS.length) % SONGS.length;
    }
    onSongChange(SONGS[nextIndex]);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
      setProgress(newProgress);
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-8 bg-transparent">
      
      {/* Audio Archive Section */}
      <div>
        <h2 className="text-[10px] uppercase tracking-[0.3em] text-[#FF00FF] mb-6 font-bold">Audio Archive</h2>
        <div className="flex flex-col gap-3">
          {SONGS.map((song) => {
            const isActive = song.id === currentSong.id;
            return (
              <div
                key={song.id}
                onClick={() => onSongChange(song)}
                className={`p-3 border rounded-sm flex items-center gap-4 cursor-pointer transition-all ${
                  isActive 
                  ? `border-[${song.color}] bg-[${song.color}]/5` 
                  : 'border-transparent hover:border-[#FF00FF]/50'
                }`}
                style={{ borderColor: isActive ? song.color : undefined, backgroundColor: isActive ? `${song.color}11` : undefined }}
              >
                <div 
                  className="w-2 h-2" 
                  style={{ 
                    backgroundColor: isActive ? song.color : '#3f3f46', 
                    boxShadow: isActive ? `0 0 5px ${song.color}` : 'none' 
                  }} 
                />
                <div className="flex-1 flex justify-between items-center">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider">{song.title}</div>
                    <div className="text-[10px] text-zinc-500 uppercase">{song.artist} // 3:42</div>
                  </div>
                  {isActive && isPlaying && (
                    <div className="flex items-end gap-[2px] h-3 opacity-70">
                      <div className="w-0.5 bg-white h-[40%] animate-pulse" />
                      <div className="w-0.5 bg-white h-[100%] animate-pulse [animation-delay:0.2s]" />
                      <div className="w-0.5 bg-white h-[70%] animate-pulse [animation-delay:0.1s]" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Now Visualizing Detail */}
      <div className="mt-4 p-4 border border-dashed border-[#00FF41]/20 rounded-sm">
        <div className="text-[9px] uppercase tracking-widest text-[#00FF41]/70 mb-2">System Status</div>
        <div className="flex justify-between items-end border-b border-[#00FF41]/20 pb-2 mb-2">
          <span className="text-[10px] text-zinc-500 uppercase">Frequency</span>
          <span className="text-xs font-mono text-[#00FF41]">432 Hz</span>
        </div>
        <div className="flex justify-between items-end border-b border-[#00FF41]/20 pb-2 mb-2">
          <span className="text-[10px] text-zinc-500 uppercase">Resonance</span>
          <span className="text-xs font-mono text-[#FF00FF]">Optimum</span>
        </div>
        <div className="flex justify-between items-end">
          <span className="text-[10px] text-zinc-500 uppercase">Sync Link</span>
          <span className="text-xs font-mono text-[#00F0FF]">Established</span>
        </div>
        
        {/* Terminal Text output */}
        <div className="mt-6 opacity-40 text-[9px] font-mono leading-relaxed uppercase text-[#00FF41]">
          SYS_AUDIO_INIT: {currentSong.id}_OK<br/>
          BUFFER_ALLOC: 2048_BLK<br/>
          LATENCY: 0.05ms
        </div>
      </div>

      <div className="flex-1" />

      {/* Internal "Bottom Bar" Controls Block */}
      <div className="bg-[#0a0a0a] border-t-2 border-[#00FF41] px-6 py-6 -mx-6 -mb-6 mt-auto">
        
        {/* Now Playing Header */}
        <div className="flex items-center gap-4 mb-6 relative">
          <div className="w-16 h-16 relative flex-shrink-0">
             <div className="absolute inset-0 border border-[#00FF41] rotate-45 scale-75 opacity-50"></div>
             <img 
               src={currentSong.coverUrl} 
               alt="" 
               className="absolute inset-2 w-12 h-12 object-cover grayscale mix-blend-screen opacity-80" 
             />
          </div>
          <div className="flex flex-col overflow-hidden">
            <h3 className="text-sm font-bold text-[#00F0FF] uppercase tracking-widest truncate">{currentSong.title}</h3>
            <p className="text-[10px] text-zinc-500 uppercase italic truncate">{currentSong.artist}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <button onClick={() => handleSkip('prev')} className="text-zinc-500 hover:text-white transition-colors">
                <SkipBack size={18} fill="currentColor" />
              </button>
              
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-12 h-12 rounded-sm border-2 flex items-center justify-center transition-colors hover:text-black hover:bg-white"
                style={{ borderColor: currentSong.color, color: currentSong.color, boxShadow: `0 0 10px ${currentSong.color}44` }}
              >
                {isPlaying ? (
                  <Pause size={20} fill="currentColor" />
                ) : (
                  <Play size={20} fill="currentColor" className="ml-1" />
                )}
              </button>
              
              <button onClick={() => handleSkip('next')} className="text-zinc-500 hover:text-white transition-colors">
                <SkipForward size={18} fill="currentColor" />
              </button>
            </div>
            
            <div className="flex items-center gap-3 min-w-[80px]">
              <span className="text-[9px] text-zinc-500 font-mono">VOL</span>
              <div className="flex-1 h-1 bg-white/10 relative rounded-none">
                <div className="absolute top-0 left-0 h-full w-[80%] bg-white shadow-[0_0_8px_#ffffff]"></div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-1 w-full">
            <div className="flex justify-between text-[10px] font-mono text-zinc-500">
              <span>00:00</span>
              <span>05:00</span>
            </div>
            <input 
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleProgressChange}
              className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-[#00FF41]"
              style={{
                background: `linear-gradient(to right, ${currentSong.color} ${progress}%, rgba(255,255,255,0.1) ${progress}%)`
              }}
            />
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentSong.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => handleSkip('next')}
      />
    </div>
  );
};
