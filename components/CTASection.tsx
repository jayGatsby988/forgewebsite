'use client';

import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="relative py-32 px-6">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00C8FF]/20 via-[#9600FF]/20 to-[#00C8FF]/20 blur-[150px] animate-pulse-glow" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="relative glass-strong rounded-[3rem] p-16 border-2 border-[#00C8FF]/30 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00C8FF]/10 rounded-full blur-[100px] animate-float" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#9600FF]/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />

          <div className="absolute top-10 right-10 opacity-20">
            <Sparkles className="w-32 h-32 text-[#00C8FF]" strokeWidth={1} />
          </div>
          <div className="absolute bottom-10 left-10 opacity-20">
            <Sparkles className="w-24 h-24 text-[#9600FF]" strokeWidth={1} />
          </div>

          <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-2 glass rounded-full px-6 py-2 mb-8">
              <div className="w-2 h-2 bg-[#00C8FF] rounded-full animate-pulse glow-blue" />
              <span className="text-sm text-gray-300">Limited Time Offer</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-white">Start Your </span>
              <span className="bg-gradient-to-r from-[#00C8FF] via-white to-[#9600FF] bg-clip-text text-transparent">
                Transformation
              </span>
              <br />
              <span className="text-white">Today</span>
            </h2>

            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join thousands of athletes who are already crushing their goals with
              AI-powered fitness guidance.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] hover:opacity-90 text-white border-0 text-lg px-10 py-7 rounded-2xl glow-mixed transition-all duration-300 hover:scale-110 font-semibold"
              >
                Get Started Now
                <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass-strong border-2 border-[#00C8FF]/50 hover:border-[#00C8FF] text-white text-lg px-10 py-7 rounded-2xl transition-all duration-300 hover:scale-110 hover:glow-blue font-semibold"
              >
                Schedule Demo
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#00C8FF] rounded-full glow-blue" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#9600FF] rounded-full glow-purple" />
                <span>Free 14-day trial</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#00C8FF] rounded-full glow-blue" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-[#00C8FF] via-[#9600FF] to-[#00C8FF] opacity-50" />
        </div>
      </div>
    </section>
  );
}
