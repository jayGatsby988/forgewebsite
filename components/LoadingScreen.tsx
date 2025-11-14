'use client';

import { useEffect, useState } from 'react';
import { Dumbbell } from 'lucide-react';

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0F]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00C8FF]/20 rounded-full blur-[150px] animate-pulse-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#9600FF]/20 rounded-full blur-[150px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00C8FF] to-[#9600FF] rounded-full blur-3xl opacity-50 animate-pulse-glow" />
          <div className="relative glass-strong rounded-full p-8 inline-block animate-float">
            <Dumbbell className="w-20 h-20 text-[#00C8FF]" strokeWidth={2} />
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-6">
          <span className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent">
            Loading Excellence
          </span>
        </h2>

        <div className="w-64 mx-auto">
          <div className="glass rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#00C8FF] to-[#9600FF] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-gray-400 text-sm mt-3">{progress}%</p>
        </div>
      </div>
    </div>
  );
}
