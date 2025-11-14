'use client';

import { Monitor, Smartphone, Cpu, Database } from 'lucide-react';

export function ProductSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00C8FF]/10 rounded-full blur-[150px] animate-float" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#9600FF]/10 rounded-full blur-[150px] animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent">
              Product
            </span>
            <span className="text-white"> Showcase</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Experience our platform across all devices with seamless integration and stunning design.
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00C8FF]/5 via-[#9600FF]/5 to-[#00C8FF]/5 rounded-3xl blur-3xl" />

          <div className="relative glass-strong rounded-3xl p-12 border border-[#00C8FF]/30">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-4xl font-bold text-white">
                    Built for the
                    <span className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent"> Modern Era</span>
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    Our platform combines powerful functionality with intuitive design,
                    delivering an experience that's both sophisticated and effortless.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Monitor, label: 'Desktop' },
                    { icon: Smartphone, label: 'Mobile' },
                    { icon: Cpu, label: 'AI-Powered' },
                    { icon: Database, label: 'Cloud-Native' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="glass rounded-2xl p-4 hover:glass-strong transition-all duration-300 hover:scale-105 border border-white/10 hover:border-[#00C8FF]/50"
                    >
                      <item.icon className="w-8 h-8 text-[#00C8FF] mb-3" />
                      <div className="text-white font-semibold">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00C8FF]/30 to-[#9600FF]/30 rounded-3xl blur-2xl animate-pulse-glow" />

                <div className="relative space-y-4">
                  <div className="glass-strong rounded-2xl p-6 border-l-4 border-[#00C8FF] hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-3 h-3 bg-[#00C8FF] rounded-full glow-blue animate-pulse" />
                      <div className="text-white font-semibold">Real-Time Sync</div>
                    </div>
                    <div className="h-2 bg-gradient-to-r from-[#00C8FF] to-transparent rounded-full" />
                  </div>

                  <div className="glass-strong rounded-2xl p-6 border-l-4 border-[#9600FF] hover:scale-105 transition-transform duration-300" style={{ animationDelay: '0.2s' }}>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-3 h-3 bg-[#9600FF] rounded-full glow-purple animate-pulse" style={{ animationDelay: '1s' }} />
                      <div className="text-white font-semibold">Advanced Analytics</div>
                    </div>
                    <div className="h-2 bg-gradient-to-r from-[#9600FF] to-transparent rounded-full" />
                  </div>

                  <div className="glass-strong rounded-2xl p-6 border-l-4 border-[#00C8FF] hover:scale-105 transition-transform duration-300" style={{ animationDelay: '0.4s' }}>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-3 h-3 bg-[#00C8FF] rounded-full glow-blue animate-pulse" style={{ animationDelay: '2s' }} />
                      <div className="text-white font-semibold">Secure Infrastructure</div>
                    </div>
                    <div className="h-2 bg-gradient-to-r from-[#00C8FF] to-transparent rounded-full" />
                  </div>

                  <div className="glass-strong rounded-2xl p-8 bg-gradient-to-br from-[#00C8FF]/10 to-[#9600FF]/10 border border-[#00C8FF]/30 hover:scale-105 transition-transform duration-300">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-[#00C8FF]">99.9%</div>
                        <div className="text-xs text-gray-400">Uptime</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-[#9600FF]">50ms</div>
                        <div className="text-xs text-gray-400">Latency</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-[#00C8FF]">50K+</div>
                        <div className="text-xs text-gray-400">Users</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
