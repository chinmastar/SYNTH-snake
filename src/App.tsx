import { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { SONGS } from './constants';
import { Song } from './types';
import { Music, Radio, Gamepad2 } from 'lucide-react';

export default function App() {
  const [currentSong, setCurrentSong] = useState<Song>(SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen lg:h-screen bg-[#050505] text-white selection:bg-[#00FF41] selection:text-black font-sans flex flex-col lg:border-8 lg:border-[#1a1a1a] overflow-x-hidden lg:overflow-hidden text-[10px] sm:text-base">
      
      {/* Top Navigation / Brand Rail */}
      <nav className="flex justify-between items-center px-4 md:px-8 py-4 border-b border-[#00FF41]/20 bg-[#0a0a0a] z-50 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 md:w-10 md:h-10 border-2 border-[#00FF41] rounded-full flex items-center justify-center shadow-[0_0_10px_#00FF41]">
            <div className="w-3 h-3 md:w-4 md:h-4 bg-[#00FF41] animate-pulse rounded-full"></div>
          </div>
          <span className="text-lg md:text-xl font-bold tracking-tighter uppercase italic">Synth<span className="text-[#00FF41]">Snake</span></span>
        </div>
        
        <div className="hidden md:flex gap-8 text-xs font-mono uppercase tracking-widest text-[#00FF41]/60">
          <span>Mode: Hyper-Drive</span>
          <span>Buffer: 100%</span>
          <span>Connection: Secure</span>
        </div>
        
        <div className="md:hidden flex items-center gap-4 text-[#00FF41]">
           <Music size={20} />
           <Gamepad2 size={20} />
        </div>
      </nav>

      {/* Main Content Grid */}
      <main className="flex-1 flex flex-col lg:grid lg:grid-cols-12 gap-0 overflow-y-auto lg:overflow-hidden relative z-10">
        
        {/* Left Sidebar: Playlist & Player Controls */}
        <aside className="order-2 lg:order-1 col-span-4 xl:col-span-3 border-r border-[#00FF41]/20 bg-[#080808] p-6 flex flex-col lg:overflow-y-auto shrink-0 relative z-20">
          <MusicPlayer 
            currentSong={currentSong} 
            onSongChange={setCurrentSong} 
            isPlaying={isPlaying} 
            setIsPlaying={setIsPlaying}
          />
        </aside>

        {/* Center: Snake Game Window */}
        <div className="order-1 lg:order-2 col-span-8 xl:col-span-9 bg-[#000] relative flex flex-col items-center justify-center p-4 min-h-[500px]">
          {/* Global Scanline Effect */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,255,65,0.05)_0%,transparent_100%)] z-10" />
          
          <SnakeGame accentColor={currentSong.color} />
          
          {/* Mobile Guide under game */}
          <div className="mt-8 w-full max-w-sm border border-[#00FF41]/20 bg-[#0a0a0a] p-4 font-mono uppercase text-[9px] text-[#00FF41]/60 tracking-widest leading-relaxed lg:hidden text-center shadow-[0_0_10px_rgba(0,255,65,0.05)]">
            Tap the grid to focus.<br/>
            Swipe or use visual buttons if available. <br/>
            Game reacts to beat drops.
          </div>
        </div>
      </main>
    </div>
  );
}

