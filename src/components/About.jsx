import React from 'react';
import { BookOpen, Code, Lightbulb, MonitorSmartphone } from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'Creative Problem Solving',
    description: 'Breaking layout and interaction challenges into clear, practical solutions.',
    icon: Lightbulb,
  },
  {
    title: 'Responsive Design',
    description: 'Adapting interfaces smoothly across mobile phones, tablets, and wide screens.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Clean Code',
    description: 'Writing organized, readable, and maintainable components without clutter.',
    icon: Code,
  },
  {
    title: 'Continuous Learning',
    description: 'Steadily refining frontend skills by studying modern patterns and building projects.',
    icon: BookOpen,
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="reveal-section py-20 sm:py-24 px-5 sm:px-8 border-t border-[#34474C]/60"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#62D9D4] mb-2">
            PROFILE &amp; APPROACH
          </p>
          <h2
            id="about-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            About Me
          </h2>

          <div className="mt-6 space-y-4 text-[#C5D8DA] text-base leading-relaxed">
            <p>
              I&apos;m Zohaib, a frontend developer focused on turning visual ideas into clean, responsive, and intuitive web experiences. I enjoy working at the intersection of interface design and practical frontend code.
            </p>
            <p>
              My interest in modern web technologies centers on building interfaces that feel fast, structured, and easy for real people to use—whether presenting a brand story or organizing everyday workflows.
            </p>
            <p>
              I place strong value on steady growth: learning new techniques, improving code clarity, and building practical projects that sharpen real-world problem-solving skills.
            </p>
          </div>

          <div className="mt-7 p-4 rounded-xl bg-[#213238] border border-[#34474C] text-sm text-[#C5D8DA]">
            <span className="font-semibold text-white">Core Focus:</span>{' '}
            Building responsive, accessible interfaces with semantic HTML5, modern CSS, Tailwind CSS, and React.js.
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HIGHLIGHTS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="p-5 rounded-xl bg-[#213238] border border-[#34474C] hover:border-[#62D9D4]/70 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#18252A] border border-[#34474C] flex items-center justify-center text-[#62D9D4] mb-4">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#C5D8DA] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}