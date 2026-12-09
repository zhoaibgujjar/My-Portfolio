import React from 'react';
import { Atom, Globe, Layout, PanelsTopLeft, Smartphone } from 'lucide-react';

const SERVICES_LIST = [
  {
    title: 'Website Development',
    description:
      'Complete multi-section websites built with semantic markup, clear navigation, and reliable frontend structure.',
    icon: Globe,
  },
  {
    title: 'Responsive Web Design',
    description:
      'Layouts engineered to adapt cleanly across desktop monitors, tablets, and mobile screens.',
    icon: Smartphone,
  },
  {
    title: 'React.js Development',
    description:
      'Modular React interfaces with reusable components, interactive states, and clean client-side logic.',
    icon: Atom,
  },
  {
    title: 'Landing Page Design',
    description:
      'Focused landing pages structured to present offers clearly and guide visitors toward key actions.',
    icon: PanelsTopLeft,
  },
  {
    title: 'Website UI Development',
    description:
      'Polished user interfaces translating visual layouts into consistent spacing, typography, and controls.',
    icon: Layout,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="reveal-section py-20 sm:py-24 px-5 sm:px-8 border-t border-[#34474C]/60"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#62D9D4] mb-2">
            HOW I CAN HELP
          </p>
          <h2
            id="services-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Services
          </h2>
          <p className="mt-3 text-[#C5D8DA] text-base leading-relaxed">
            Frontend development and interface design services tailored for clarity, responsiveness, and maintainable code.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES_LIST.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="p-6 rounded-xl bg-[#213238] border border-[#34474C] hover:border-[#62D9D4]/75 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-[#18252A] border border-[#34474C] flex items-center justify-center text-[#62D9D4] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#C5D8DA] leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}