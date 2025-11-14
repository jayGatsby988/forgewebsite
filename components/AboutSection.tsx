'use client';

import { Target, Lightbulb, Rocket, Users } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00C8FF]/5 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">About </span>
            <span className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent">
              Our Vision
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We're a team of fitness enthusiasts, AI engineers, and designers united by
            one goal: making fitness accessible and effective for everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="glass-strong rounded-3xl p-8 hover:scale-105 transition-all duration-300 border-l-4 border-[#00C8FF]">
              <div className="flex items-start gap-4">
                <div className="glass rounded-2xl p-4 glow-blue">
                  <Target className="w-8 h-8 text-[#00C8FF]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Our Mission</h3>
                  <p className="text-gray-400 leading-relaxed">
                    To democratize personal training through AI, making world-class fitness
                    guidance accessible to everyone, regardless of location or budget.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-strong rounded-3xl p-8 hover:scale-105 transition-all duration-300 border-l-4 border-[#9600FF]">
              <div className="flex items-start gap-4">
                <div className="glass rounded-2xl p-4 glow-purple">
                  <Lightbulb className="w-8 h-8 text-[#9600FF]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Science-Backed</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Every feature is built on peer-reviewed exercise science and validated by
                    certified trainers to ensure safe, effective results.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00C8FF]/20 to-[#9600FF]/20 rounded-3xl blur-3xl" />
            <div className="relative glass-strong rounded-3xl p-12">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 glass rounded-2xl hover:scale-110 transition-all duration-300">
                  <Rocket className="w-12 h-12 text-[#00C8FF] mx-auto mb-4" />
                  <div className="text-3xl font-bold text-white mb-2">2+</div>
                  <div className="text-sm text-gray-400">Years Innovating</div>
                </div>
                <div className="text-center p-6 glass rounded-2xl hover:scale-110 transition-all duration-300">
                  <Users className="w-12 h-12 text-[#9600FF] mx-auto mb-4" />
                  <div className="text-3xl font-bold text-white mb-2">50K+</div>
                  <div className="text-sm text-gray-400">Lives Changed</div>
                </div>
                <div className="col-span-2 text-center p-8 glass rounded-2xl hover:scale-105 transition-all duration-300 bg-gradient-to-r from-[#00C8FF]/10 to-[#9600FF]/10">
                  <p className="text-lg text-gray-300 italic">
                    "Transforming bodies through intelligent technology"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
