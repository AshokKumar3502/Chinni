import React, { useState, useEffect } from 'react';
import { SurpriseMessage } from '../types';

interface SurpriseRevealProps {
  message: SurpriseMessage | null;
  name: string;
  images: string[];
}

const MEMORIES = [
  {
    id: 1,
    icon: "🍫",
    title: "The Chocolate Crime Scene",
    text: "First time I gave her a chocolate…\nHOD: 'Both of you, come to my cabin.'\nGod: 'Perfect. Story starts now.' 😄",
    color: "from-orange-400 to-pink-500"
  },
  {
    id: 2,
    icon: "🔒",
    title: "Lockdown Startup",
    text: "Our friendship started with WhatsApp chats.\nCorona: 'I closed the world so you both can open your hearts.'",
    color: "from-blue-400 to-teal-400"
  },
  {
    id: 3,
    icon: "🎭",
    title: "The Social Media Prank",
    text: "Chinni once acted like an unknown person and pranked me…\nI told her own story back to her.\nShe: 'Nice recap, author. Continue.'",
    color: "from-purple-400 to-indigo-500"
  },
  {
    id: 4,
    icon: "📞",
    title: "God’s Conference Call",
    text: "We talked about God for hours.\nMeanwhile God:\n'These two joined a theology course without even registering.'",
    color: "from-yellow-400 to-orange-500"
  },
  {
    id: 5,
    icon: "⏳",
    title: "Two-Year Gap Drama",
    text: "Life took us apart for 2 years.\nDestiny: 'Calm down, episode 2 coming soon.'",
    color: "from-gray-400 to-slate-500"
  },
  {
    id: 6,
    icon: "💼",
    title: "Job Struggle Comedy",
    text: "Chinni got job first.\nMe: empty pocket, empty heart, empty wallet.\nChinni: 'Don’t worry Ashok… I’ll fill the dialogue, God will fill the offer letter.'",
    color: "from-red-400 to-pink-600"
  },
  {
    id: 7,
    icon: "⛪",
    title: "The Angel’s Ultimatum",
    text: "When we visited church together, she prayed for my job so sincerely…\nEven the angels were like:\n‘Give this boy a job quickly… or this girl won’t stop!’ 😄",
    color: "from-sky-400 to-blue-600"
  },
  {
    id: 8,
    icon: "🏢",
    title: "Same Location Job",
    text: "We both got jobs in the same location.\nHR probably thought we were a combo offer.",
    color: "from-emerald-400 to-green-600"
  },
  {
    id: 9,
    icon: "💪",
    title: "Friendship Level: Unbreakable",
    text: "If I fall, she lifts me.\nIf I overthink, she scolds me.\nIf I’m sad, she threatens me with motivation. 😂",
    color: "from-violet-400 to-fuchsia-600"
  },
  {
    id: 10,
    icon: "📖",
    title: "My Personal Biographer",
    text: "She knows me better than I know myself…\nEven if I forget my own story,\nshe’ll narrate it back with corrections. ❤️😂",
    color: "from-rose-400 to-red-500"
  }
];

export const SurpriseReveal: React.FC<SurpriseRevealProps> = ({ message, name, images }) => {
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);

  // Steps Calculation
  const MESSAGE_STEP = MEMORIES.length + 1;
  const GALLERY_STEP = MEMORIES.length + 2;
  const FOOTER_STEP = MEMORIES.length + 3;

  const handleNext = () => {
    setExiting(true);
    setTimeout(() => {
      setStep(prev => prev + 1);
      setExiting(false);
    }, 400);
  };

  const handleReplay = () => {
     setExiting(true);
     setTimeout(() => {
       setStep(0);
       setExiting(false);
     }, 400);
  }

  // Common Card Style for Bright Glassmorphism
  const cardClass = `
    relative bg-white/60 backdrop-blur-2xl border border-white/80 shadow-[0_20px_60px_-15px_rgba(255,105,180,0.3)] 
    rounded-[2.5rem] p-8 md:p-12 max-w-2xl w-full mx-6 
    transition-all duration-500 
    ${exiting ? 'opacity-0 scale-110 blur-sm' : 'animate-card-enter opacity-100 scale-100 blur-0'}
  `;

  // Button Style
  const buttonClass = `
    relative group overflow-hidden rounded-full py-4 px-10 
    bg-gradient-to-r from-violet-500 to-fuchsia-500 
    text-white font-bold tracking-wider shadow-xl 
    hover:scale-105 active:scale-95 transition-all duration-300
  `;

  const renderContent = () => {
    // --- HERO SECTION ---
    if (step === 0) {
      return (
        <div className={`flex flex-col items-center text-center ${exiting ? 'opacity-0 translate-y-10' : 'animate-card-enter'}`}>
           <div className="mb-6 relative">
              <div className="absolute inset-0 bg-yellow-300 blur-2xl opacity-60 animate-pulse rounded-full"></div>
              <span className="relative inline-block py-2 px-6 rounded-full bg-white border border-white shadow-lg text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 font-bold tracking-[0.2em] text-sm uppercase">
                The Story of Us
              </span>
           </div>
           
           <h1 className="text-5xl md:text-8xl font-serif font-black mb-4 leading-tight text-gray-800 drop-shadow-sm">
             A Journey Made <br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-shimmer-text">
               For Best Friends
             </span>
           </h1>
           
           <h2 className="text-xl md:text-3xl text-gray-600 font-serif italic mb-12 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
             Ashok & Chinni
             <span className="block text-base not-italic font-sans text-gray-400 mt-3 font-medium">
               From B.Tech Classrooms to Here
             </span>
           </h2>

           <button onClick={handleNext} className={buttonClass}>
             <span className="relative z-10 flex items-center gap-2">
               Start Our Journey <span>✨</span>
             </span>
             <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
           </button>
        </div>
      );
    }

    // --- MEMORIES SECTION ---
    if (step >= 1 && step <= MEMORIES.length) {
      const memory = MEMORIES[step - 1];
      return (
        <div className={cardClass} key={`memory-${memory.id}`}>
          {/* Decorative Number */}
          <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-white to-pink-50 rounded-full flex items-center justify-center shadow-lg border-4 border-white animate-float z-20">
             <span className="text-2xl font-black text-pink-300">#{memory.id}</span>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className={`w-28 h-28 rounded-[2rem] bg-gradient-to-br ${memory.color} flex items-center justify-center text-5xl shadow-xl shadow-pink-500/20 mb-8 animate-pop-in`}>
              <span className="drop-shadow-sm filter contrast-125">{memory.icon}</span>
            </div>
            
            <h3 className="text-2xl md:text-4xl font-serif font-bold text-gray-800 mb-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              {memory.title}
            </h3>
            
            <div className="w-full max-w-xs h-1 bg-gray-100 rounded-full mb-8 overflow-hidden animate-fade-in-up" style={{ animationDelay: '200ms' }}>
               <div className={`h-full bg-gradient-to-r ${memory.color} w-full animate-shimmer-text`}></div>
            </div>

            <p className="text-lg md:text-2xl text-gray-600 leading-relaxed font-medium whitespace-pre-line mb-10 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              {memory.text}
            </p>

            <button onClick={handleNext} className="text-gray-400 hover:text-pink-500 transition-colors flex flex-col items-center gap-1 group">
              <span className="text-sm font-bold tracking-widest uppercase">Next Memory</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
          </div>
        </div>
      );
    }

    // --- MESSAGE SECTION ---
    if (step === MESSAGE_STEP) {
       return (
         <div className={cardClass}>
           <div className="flex flex-col items-center text-center">
             <div className="mb-6 p-4 bg-red-50 rounded-full text-red-500 animate-pulse">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
               </svg>
             </div>
             
             <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-6">
               A Note From My Heart
             </h2>

             <div className="relative bg-white/50 p-8 rounded-2xl border border-white/60 shadow-inner mb-8 w-full">
               <svg className="absolute top-4 left-4 h-8 w-8 text-pink-200 transform -scale-x-100" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9C9.00012 13.1784 11.2355 11.054 14 11V7C9.39572 7 6.00012 11.214 6 16V21H14.017ZM21 21L21 18C21 16.8954 20.1046 16 19 16H15.9829C15.983 13.1784 18.2184 11.054 21 11V7C16.3957 7 13 11.214 13 16V21H21Z"/></svg>
               <p className="text-lg md:text-xl text-gray-700 leading-relaxed italic font-serif">
                 "Chinni, you were with me when life tested me the most.
                 From B.Tech classrooms, chocolate moments, lockdown talks,
                 funny pranks, tears, prayers, and destiny reunions…
                 <br/><br/>
                 <strong className="text-pink-600 not-italic">Thank you for being God’s unexpected blessing in my journey.</strong>"
               </p>
             </div>

             {message && (
                <div className="text-sm text-gray-500 max-w-md mx-auto border-t border-gray-200 pt-6 mt-2">
                   <p className="font-semibold text-purple-600 mb-1">{message.title}</p>
                   <p>{message.body}</p>
                </div>
             )}

             <button onClick={handleNext} className={`${buttonClass} mt-8`}>
                See Us Together <span className="ml-2">📸</span>
             </button>
           </div>
         </div>
       )
    }

    // --- GALLERY SECTION ---
    if (step === GALLERY_STEP) {
      return (
        <div className={cardClass}>
           <div className="flex flex-col items-center">
             <h2 className="text-3xl font-serif font-bold text-gray-800 mb-8">Us Through Time</h2>
             
             {/* 2-Image Grid Layout */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-8">
                {images.map((img, idx) => (
                  <div key={idx} className="relative group aspect-square rounded-3xl overflow-hidden shadow-lg border-4 border-white transform hover:scale-[1.02] transition-all">
                    <img 
                      src={img} 
                      alt={`Memory ${idx + 1}`} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                ))}
             </div>

             <button onClick={handleNext} className={buttonClass}>
                One Last Thing...
             </button>
           </div>
        </div>
      )
    }

    // --- FOOTER / FINAL ---
    if (step >= FOOTER_STEP) {
      return (
        <div className="flex flex-col items-center text-center animate-card-enter">
           <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-800 mb-8 leading-snug">
             "Some friendships are made by people. <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-indigo-500">
               Ours was made by God.
             </span>"
           </h1>
           
           <div className="flex gap-4 mt-8">
             <button onClick={handleReplay} className="px-8 py-3 rounded-full bg-white text-gray-600 font-semibold shadow-lg hover:bg-gray-50 transition-colors border border-gray-100">
               Replay Journey
             </button>
           </div>
        </div>
      )
    }

    return null;
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[60vh] perspective-1000">
       {renderContent()}
    </div>
  );
};