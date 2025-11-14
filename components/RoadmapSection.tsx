'use client';

import { CheckCircle2, Circle, Clock, Rocket } from 'lucide-react';

const roadmapPhases = [
  {
    quarter: 'Q1 2026',
    status: 'in-progress',
    title: 'Foundation Launch',
    items: [
      'Core workout tracking and logging',
      'Basic exercise library and tutorials',
      'Mobile-responsive web app',
      'User profiles and progress tracking',
    ],
  },
  {
    quarter: 'Q2 2026',
    status: 'planned',
    title: 'Enhanced Features',
    items: [
      'Custom workout plan builder',
      'Progress photos and measurements',
      'Basic nutrition tracking',
      'Social sharing and friend connections',
    ],
  },
  {
    quarter: 'Q3 2026',
    status: 'planned',
    title: 'AI Integration',
    items: [
      'AI-powered workout recommendations',
      'Form analysis using computer vision',
      'Smart rest timer and notifications',
      'Integration with fitness trackers',
    ],
  },
  {
    quarter: 'Q4 2026',
    status: 'planned',
    title: 'Community & Growth',
    items: [
      'Community challenges and leaderboards',
      'Native mobile apps (iOS & Android)',
      'Advanced analytics and insights',
      'Premium coaching features',
    ],
  },
];

export function RoadmapSection() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-6 h-6 text-[#00C8FF]" />;
      case 'in-progress':
        return <Clock className="w-6 h-6 text-[#00C8FF] animate-pulse" />;
      default:
        return <Circle className="w-6 h-6 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-[#00C8FF] bg-[#00C8FF]/10';
      case 'in-progress':
        return 'border-[#00C8FF] bg-[#00C8FF]/10';
      default:
        return 'border-gray-600 bg-gray-600/10';
    }
  };

  return (
    <section className="relative py-32 px-6" id="roadmap">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#9600FF]/10 rounded-full blur-[150px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00C8FF]/10 rounded-full blur-[150px] animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 glass-strong rounded-full px-6 py-3 mb-6">
            <Rocket className="w-5 h-5 text-[#9600FF]" />
            <span className="text-gray-300 font-semibold">Product Roadmap</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">The </span>
            <span className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent">
              Future
            </span>
            <span className="text-white"> of Fitness</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Our vision extends beyond today. Here's what's coming next as we continue
            to revolutionize the fitness experience.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00C8FF] via-[#9600FF] to-gray-600" />

          <div className="space-y-12">
            {roadmapPhases.map((phase, idx) => (
              <div
                key={idx}
                className={`relative ${
                  idx % 2 === 0 ? 'md:pr-[50%] md:pl-0' : 'md:pl-[50%] md:pr-0'
                } pl-20 md:pl-20`}
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                <div
                  className={`absolute left-[1.4rem] md:left-[calc(50%-0.6rem)] top-8 w-5 h-5 rounded-full border-4 ${getStatusColor(
                    phase.status
                  )} z-10`}
                />

                <div className="glass-strong rounded-3xl p-8 border border-white/10 hover:border-[#00C8FF]/50 transition-all duration-300 hover:scale-105 group">
                  <div className="flex items-center gap-4 mb-4">
                    {getStatusIcon(phase.status)}
                    <div>
                      <div className="text-sm font-semibold text-[#00C8FF]">
                        {phase.quarter}
                      </div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-glow-blue transition-all duration-300">
                        {phase.title}
                      </h3>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {phase.items.map((item, itemIdx) => (
                      <li
                        key={itemIdx}
                        className="flex items-start gap-3 text-gray-400"
                      >
                        <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#00C8FF] to-[#9600FF] mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {phase.status === 'in-progress' && (
                    <div className="mt-6 glass rounded-full h-2 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#00C8FF] to-[#9600FF] w-[60%] animate-pulse" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center glass-strong rounded-3xl p-12 border border-[#9600FF]/30">
          <h3 className="text-3xl font-bold text-white mb-4">
            Have Ideas?{' '}
            <span className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent">
              We're Listening
            </span>
          </h3>
          <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
            Your feedback shapes our roadmap. Join our community and help us build
            the future of fitness technology together.
          </p>
          <button className="glass-strong px-8 py-4 rounded-2xl text-white border-2 border-[#00C8FF]/50 hover:border-[#00C8FF] transition-all duration-300 hover:scale-105 hover:glow-blue font-semibold">
            Submit Feature Request
          </button>
        </div>
      </div>
    </section>
  );
}
