import React from 'react';
import { TimeLeft } from '../types';

interface CountdownDisplayProps {
  timeLeft: TimeLeft;
}

const TimeUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center mx-2 sm:mx-4">
    <div className="relative">
      <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 shadow-2xl">
        <span className="text-3xl sm:text-5xl md:text-6xl font-bold font-mono text-white">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      {/* Decorative dots */}
      <div className="absolute -top-1 -right-1 w-2 h-2 bg-pink-500 rounded-full animate-pulse"></div>
      <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-75"></div>
    </div>
    <span className="mt-3 text-xs sm:text-sm md:text-base text-gray-300 uppercase tracking-widest font-semibold">
      {label}
    </span>
  </div>
);

export const CountdownDisplay: React.FC<CountdownDisplayProps> = ({ timeLeft }) => {
  return (
    <div className="flex flex-wrap justify-center items-center py-8">
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <span className="text-4xl text-white/50 pb-8">:</span>
      <TimeUnit value={timeLeft.minutes} label="Minutes" />
      <span className="text-4xl text-white/50 pb-8">:</span>
      <TimeUnit value={timeLeft.seconds} label="Seconds" />
    </div>
  );
};