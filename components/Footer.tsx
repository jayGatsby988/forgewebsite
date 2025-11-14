'use client';

import { Github, Twitter, Linkedin, Mail, Heart, Dumbbell } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-20 px-6 border-t border-white/10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#00C8FF]/5" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00C8FF] to-[#9600FF] rounded-xl flex items-center justify-center glow-mixed">
                <Dumbbell className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#00C8FF] to-[#9600FF] bg-clip-text text-transparent">
                Forge
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Your AI-powered fitness companion. Transform your body, elevate your performance,
              and achieve goals you never thought possible.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {['About', 'Features', 'Team', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-[#00C8FF] transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {['Documentation', 'Support', 'Privacy', 'Terms'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-[#9600FF] transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
              <span>by the Forge Team</span>
            </div>

            <div className="flex items-center gap-4">
              {[
                { icon: Github, href: '#', color: 'hover:text-[#00C8FF]' },
                { icon: Twitter, href: '#', color: 'hover:text-[#00C8FF]' },
                { icon: Linkedin, href: '#', color: 'hover:text-[#9600FF]' },
                { icon: Mail, href: '#', color: 'hover:text-[#9600FF]' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className={`glass rounded-xl p-3 text-gray-400 ${social.color} transition-all duration-300 hover:scale-110 hover:glow-blue`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <div className="text-gray-400 text-sm">
              © {currentYear} Forge. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
