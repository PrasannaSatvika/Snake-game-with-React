import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#00ffff] font-sans selection:bg-[#ff00ff]/30 overflow-hidden relative">
      {/* Static Noise Overlay */}
      <div className="fixed inset-0 static-overlay pointer-events-none z-50" />
      <div className="fixed inset-0 crt-lines pointer-events-none z-50" />

      <main className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center gap-12">
        <motion.header 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center space-y-4"
        >
          <div className="relative inline-block">
            <h1 
              data-text="SYSTEM_SNAKE"
              className="text-4xl md:text-6xl font-black tracking-tighter animate-tear text-[#ff00ff] drop-shadow-[4px_0_0_#00ffff]"
            >
              SYSTEM_SNAKE
            </h1>
          </div>
          <p className="text-[#00ffff] font-mono text-[10px] tracking-[0.5em] uppercase opacity-70">
            [ STATUS: UNSTABLE // CORE_LOAD: 98% // BEATS: ACTIVE ]
          </p>
        </motion.header>

        <div className="flex flex-col lg:flex-row items-start justify-center gap-8 w-full max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-shrink-0 border-4 border-[#ff00ff] p-2 bg-black shadow-[10px_10px_0_0_#00ffff]"
          >
            <SnakeGame />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full max-w-md space-y-8"
          >
            <div className="p-6 bg-black border-2 border-[#00ffff] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-[#ff00ff] animate-pulse" />
              <h2 className="text-xs font-bold mb-4 flex items-center gap-2 text-[#ff00ff]">
                &gt; KERNEL_LOG
              </h2>
              <div className="space-y-2 font-mono text-[10px] text-[#00ffff]/60">
                <p className="animate-pulse">INITIALIZING_NEURAL_LINK...</p>
                <p>DECRYPTING_AUDIO_STREAM_0x1A4...</p>
                <p className="text-[#ff00ff]">WARNING: BUFFER_OVERFLOW_DETECTED</p>
                <p>SYNC_ESTABLISHED_WITH_SNAKE_CORE</p>
              </div>
            </div>

            <div className="border-4 border-[#00ffff] p-2 bg-black shadow-[10px_10px_0_0_#ff00ff]">
              <MusicPlayer />
            </div>

            <div className="text-[#ff00ff] text-[8px] font-mono uppercase tracking-widest text-right opacity-50">
              // MACHINE_ID: 764617748999 // SESSION: 0xDEADBEEF
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
