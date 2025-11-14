'use client';

import { ArrowRight, Dumbbell } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      <div className="absolute inset-0 bg-gradient-to-br from-[#00C8FF]/10 via-transparent to-[#9600FF]/10" />

      <div className="absolute top-20 left-20 w-64 h-64 bg-[#00C8FF]/20 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#9600FF]/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '3s' }} />

      <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-[#00C8FF] rounded-full glow-blue animate-pulse" />
      <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-[#9600FF] rounded-full glow-purple animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-[#00C8FF] rounded-full glow-blue animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="mb-12 inline-block">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00C8FF] to-[#9600FF] rounded-full blur-xl opacity-50 animate-pulse-glow" />
            <div className="relative glass-strong rounded-full p-6 inline-block">
              <Dumbbell className="w-16 h-16 text-[#00C8FF]" strokeWidth={2} />
            </div>
          </div>
        </div>

        <h1 className="text-7xl md:text-8xl font-bold mb-6 animate-fade-up" id="home">
          <span className="bg-gradient-to-r from-[#00C8FF] via-white to-[#9600FF] bg-clip-text text-transparent">
            Forge
          </span>
          <br />
          <span className="text-white">AI-Powered Fitness</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Your personal AI fitness coach that adapts to your goals, tracks your progress,
          and transforms your body with intelligent workout plans.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] hover:opacity-90 text-white border-0 text-lg px-8 py-6 rounded-2xl glow-mixed transition-all duration-300 hover:scale-105"
          >
            Get Started
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="glass-strong border-[#00C8FF]/30 hover:border-[#00C8FF] text-white text-lg px-8 py-6 rounded-2xl transition-all duration-300 hover:scale-105 hover:glow-blue"
          >
            Learn More
          </Button>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          {[
            { number: '200+', label: 'Users' },
            { number: '1000+', label: 'Workouts Logged' },
            { number: '24/7', label: 'Availability' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="glass rounded-2xl p-6 hover:glass-strong transition-all duration-300 hover:scale-105 animate-fade-up"
              style={{ animationDelay: `${0.6 + idx * 0.1}s` }}
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400 mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
