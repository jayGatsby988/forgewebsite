'use client';

import { Brain, Sparkles, Zap, Bot } from 'lucide-react';

const aiFeatures = [
  {
    icon: Brain,
    title: 'Intelligent Form Analysis',
    description: 'Advanced computer vision analyzes your exercise form in real-time, providing instant corrections to prevent injuries and maximize gains.',
    gradient: 'from-[#00C8FF] to-[#0080FF]',
    stats: '99.2% Accuracy',
  },
  {
    icon: Sparkles,
    title: 'Adaptive Workout Plans',
    description: 'Machine learning algorithms continuously optimize your workout routine based on performance data, recovery patterns, and progress velocity.',
    gradient: 'from-[#9600FF] to-[#7000CC]',
    stats: 'Real-time Adaptation',
  },
  {
    icon: Zap,
    title: 'Smart Recovery Prediction',
    description: 'AI analyzes sleep quality, heart rate variability, and muscle fatigue to predict optimal workout timing and intensity levels.',
    gradient: 'from-[#00C8FF] to-[#9600FF]',
    stats: '24/7 Monitoring',
  },
  {
    icon: Bot,
    title: 'Natural Language Coach',
    description: 'Chat with your AI coach using natural language. Ask questions, get nutrition advice, and receive motivational support anytime.',
    gradient: 'from-[#7000CC] to-[#00C8FF]',
    stats: 'Instant Responses',
  },
];

export function AIFeaturesSection() {
  return (
    <section className="relative py-32 px-6" id="ai">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00C8FF]/5 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 glass-strong rounded-full px-6 py-3 mb-6 glow-mixed">
            <Brain className="w-5 h-5 text-[#00C8FF]" />
            <span className="text-gray-300 font-semibold">Powered by AI</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent">
              AI-Driven
            </span>
            <span className="text-white"> Intelligence</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Cutting-edge artificial intelligence transforms your fitness journey with
            personalized insights and real-time optimization.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {aiFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="group relative"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00C8FF]/20 to-[#9600FF]/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

              <div className="relative glass-strong rounded-3xl p-8 hover:scale-105 transition-all duration-300 border border-white/10 group-hover:border-[#00C8FF]/50 h-full">
                <div className="flex items-start gap-6">
                  <div className={`flex-shrink-0 p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-10 h-10 text-white" strokeWidth={2} />
                  </div>

                  <div className="flex-grow">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-2xl font-bold text-white group-hover:text-glow-blue transition-all duration-300">
                        {feature.title}
                      </h3>
                      <div className={`text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${feature.gradient} text-white`}>
                        {feature.stats}
                      </div>
                    </div>

                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00C8FF] to-[#9600FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 glass-strong rounded-3xl p-12 border border-[#00C8FF]/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00C8FF]/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#9600FF]/10 rounded-full blur-[100px]" />

          <div className="relative z-10 text-center">
            <h3 className="text-3xl font-bold mb-4">
              <span className="text-white">Machine Learning That </span>
              <span className="bg-gradient-to-r from-[#00C8FF] to-[#0080FF] bg-clip-text text-transparent">Learns You</span>
            </h3>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-8">
              Our neural networks are trained on millions of workouts, continuously learning
              from your unique patterns to deliver increasingly personalized recommendations.
            </p>

            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              {[
                { value: '1000+', label: 'Training Sessions' },
                { value: '200+', label: 'Users Analyzed' },
                { value: '85%', label: 'Goal Achievement' },
              ].map((stat, idx) => (
                <div key={idx} className="glass rounded-2xl p-6">
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#00C8FF] to-[#0080FF] bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
