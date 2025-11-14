'use client';

import { Users, Mail, Linkedin } from 'lucide-react';

const team = [
  {
    name: 'Darshan Rengarajan',
    role: 'Co-Founder & CEO',
    description: 'Visionary leader driving strategic direction and innovation.',
    gradient: 'from-[#00C8FF] to-[#0080FF]',
  },
  {
    name: 'Pravanram Vijayabarath',
    role: 'Co-Founder, Marketing & Outreach',
    description: 'Building brand presence and fostering community engagement.',
    gradient: 'from-[#9600FF] to-[#7000CC]',
  },
  {
    name: 'Syed Rizvi',
    role: 'Co-Founder & UI/UX Designer',
    description: 'Crafting beautiful, intuitive experiences that users love.',
    gradient: 'from-[#00C8FF] to-[#9600FF]',
  },
  {
    name: 'Josh Pham',
    role: 'Co-Founder & Full-Stack Developer',
    description: 'Engineering robust, scalable solutions that power innovation.',
    gradient: 'from-[#7000CC] to-[#00C8FF]',
  },
];

export function TeamSection() {
  return (
    <section id="team" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#9600FF]/5 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 glass-strong rounded-full px-6 py-3 mb-6">
            <Users className="w-5 h-5 text-[#00C8FF]" />
            <span className="text-gray-300">Our Team</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Meet The </span>
            <span className="bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent">
              Innovators
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A diverse team of passionate individuals united by a common goal:
            transforming the future through technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="group relative"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00C8FF]/20 to-[#9600FF]/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

              <div className="relative glass-strong rounded-3xl p-8 hover:scale-105 transition-all duration-300 border border-white/10 group-hover:border-[#00C8FF]/50 h-full flex flex-col">
                <div className="mb-6">
                  <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${member.gradient} mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300 glow-mixed`}>
                    <span className="text-4xl font-bold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>

                <div className="text-center flex-grow">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-glow-blue transition-all duration-300">
                    {member.name}
                  </h3>
                  <div className={`inline-block text-sm font-semibold bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mb-4`}>
                    {member.role}
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>

                <div className="flex justify-center gap-3 mt-6 pt-6 border-t border-white/10">
                  <button className="glass rounded-xl p-2 hover:bg-[#00C8FF]/20 transition-all duration-300 hover:scale-110">
                    <Mail className="w-4 h-4 text-[#00C8FF]" />
                  </button>
                  <button className="glass rounded-xl p-2 hover:bg-[#9600FF]/20 transition-all duration-300 hover:scale-110">
                    <Linkedin className="w-4 h-4 text-[#9600FF]" />
                  </button>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00C8FF] to-[#9600FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
