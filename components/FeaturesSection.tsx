'use client';

import { Activity, Target, BarChart3, Calendar, Bell, Users } from 'lucide-react';

const features = [
  {
    icon: Activity,
    title: 'Real-Time Tracking',
    description: 'Track every rep, set, and workout with precision. Get instant feedback on your form and performance.',
    color: 'from-[#00C8FF] to-[#0080FF]',
  },
  {
    icon: Target,
    title: 'Personalized Goals',
    description: 'Set custom fitness goals and let our AI create tailored workout plans that adapt to your progress.',
    color: 'from-[#9600FF] to-[#7000CC]',
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    description: 'Visualize your strength gains, weight changes, and body composition with detailed charts and insights.',
    color: 'from-[#00C8FF] to-[#9600FF]',
  },
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'Intelligent workout scheduling that adapts to your calendar, recovery needs, and energy levels.',
    color: 'from-[#7000CC] to-[#00C8FF]',
  },
  {
    icon: Bell,
    title: 'Motivation System',
    description: 'Stay motivated with smart reminders, achievement badges, and personalized encouragement.',
    color: 'from-[#00C8FF] to-[#9600FF]',
  },
  {
    icon: Users,
    title: 'Community Support',
    description: 'Connect with fellow fitness enthusiasts, share progress, and compete in friendly challenges.',
    color: 'from-[#9600FF] to-[#00C8FF]',
  },
];

export function FeaturesSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#00C8FF]/10 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#9600FF]/10 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6" id="features">
            <span className="text-white">Powerful </span>
            <span className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent">
              Features
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Everything you need to crush your fitness goals and transform your body.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative glass-strong rounded-3xl p-8 hover:scale-105 transition-all duration-300 border border-white/10 hover:border-[#00C8FF]/50"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00C8FF]/0 to-[#9600FF]/0 group-hover:from-[#00C8FF]/10 group-hover:to-[#9600FF]/10 rounded-3xl transition-all duration-300" />

              <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br from-[#00C8FF]/20 to-[#9600FF]/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className={`inline-block p-4 rounded-2xl bg-gradient-to-br ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" strokeWidth={2} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-glow-blue transition-all duration-300">
                  {feature.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00C8FF] to-[#9600FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
