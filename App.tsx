import React, { useState, useEffect } from 'react';
import { SurpriseReveal } from './components/SurpriseReveal';
import { DrawToUnlock } from './components/DrawToUnlock';
import { generateMidnightMessage } from './services/geminiService';
import { SurpriseMessage } from './types';

const TARGET_NAME = "CHINNI";

// --- USER PHOTOS ---
const GALLERY_IMAGES = [
  // Image 1
  "https://i.ibb.co/rfLvKrQf/Whats-App-Image-2025-02-18-at-00-11-28-154df299.jpg", 
  // Image 2
  "https://i.ibb.co/CKCtXwDv/Whats-App-Image-2025-02-18-at-00-11-28-154df299.jpg"
];

const App: React.FC = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [surpriseMessage, setSurpriseMessage] = useState<SurpriseMessage | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize data
  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const msg = await generateMidnightMessage(TARGET_NAME);
        setSurpriseMessage(msg);
      } catch (e) {
        console.error("Message load failed", e);
      }
      setIsLoaded(true);
    };
    fetchMessage();
  }, []);

  // Handle Confetti Effect with cleanup
  useEffect(() => {
    let interval: any;
    
    if (isUnlocked) {
      const duration = 15 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          clearInterval(interval);
          return;
        }

        const particleCount = 50 * (timeLeft / duration);
        if (window.confetti) {
          try {
            window.confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            window.confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
          } catch (e) {
            // Ignore confetti errors if DOM is busy
          }
        }
      }, 250);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isUnlocked]);

  const handleUnlock = () => {
    setIsUnlocked(true);
  };

  return (
    <div className={`min-h-screen w-full overflow-hidden relative transition-colors duration-1000 ease-in-out ${isUnlocked ? 'bg-rose-50' : 'bg-slate-900'} selection:bg-pink-500 selection:text-white`}>
      
      {/* Background Layer 1: Dark (Fades out when unlocked) */}
      <div className={`absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 transition-opacity duration-1000 z-0 ${isUnlocked ? 'opacity-0' : 'opacity-100'}`}>
        {/* Stars */}
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
      </div>

      {/* Background Layer 2: Bright Pastel (Fades in when unlocked) */}
      <div className={`absolute inset-0 bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-purple-100 to-pink-100 animate-gradient-xy transition-opacity duration-1000 z-0 ${isUnlocked ? 'opacity-100' : 'opacity-0'}`}>
         {/* Bright Bloom orbs */}
         <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-yellow-200 rounded-full blur-[100px] opacity-60 animate-blob"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-pink-200 rounded-full blur-[100px] opacity-60 animate-blob animation-delay-2000"></div>
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full p-4">
        
        {!isUnlocked ? (
          <div className="text-center transition-all duration-500 transform translate-y-0 opacity-100 w-full max-w-lg">
            <div className="mb-8 animate-fade-in-up">
               <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-sm font-medium tracking-wider text-pink-300 mb-4 backdrop-blur-sm">
                 LOCKED SURPRISE
               </span>
               <h1 
                 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight text-white drop-shadow-lg"
               >
                 A Surprise for {TARGET_NAME}
               </h1>
               <p className="text-lg text-gray-300 font-serif italic mb-8">
                 Draw the first letter of her name to open...
               </p>
            </div>

            <DrawToUnlock onUnlock={handleUnlock} />
            
            {/* Loading Indicator */}
            {!isLoaded && (
               <div className="mt-8 flex items-center justify-center space-x-2 text-sm text-gray-400">
                  <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce delay-75"></div>
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-150"></div>
                  <span>Preparing magic...</span>
               </div>
            )}
          </div>
        ) : (
          <SurpriseReveal message={surpriseMessage} name={TARGET_NAME} images={GALLERY_IMAGES} />
        )}
      </main>
      
      <footer className={`absolute bottom-4 w-full text-center text-xs z-20 transition-colors duration-1000 ${isUnlocked ? 'text-gray-400' : 'text-white/20'}`}>
        Made with ❤️ for {TARGET_NAME}
      </footer>
    </div>
  );
};

export default App;
