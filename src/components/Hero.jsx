import React from 'react';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import profileImage from '../assets/image.png';

export default function Hero({ onNavigate }) {
  const handleScrollTo = (e, sectionId) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#18252A]"
    >
      {/* Clean dark-teal ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_78%_32%,rgba(98,217,212,0.16),transparent_48%),radial-gradient(circle_at_15%_80%,rgba(98,217,212,0.08),transparent_45%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#18252A] to-transparent pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 pt-24 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 max-w-2xl">
            <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#213238] border border-[#34474C] text-xs font-medium text-[#C5D8DA] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#62D9D4]" aria-hidden="true" />
              <span>Available for Frontend Projects</span>
            </div>

            <p className="animate-fade-up text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#62D9D4] mb-3">
              HELLO, I&apos;M
            </p>

            <h1 className="animate-fade-up-delay-1 font-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.06]">
              Zohaib
            </h1>

            <h2 className="animate-fade-up-delay-2 mt-3 text-xl sm:text-2xl font-semibold text-[#C5D8DA]">
              Frontend Developer &amp; Creative Web Designer
            </h2>

            <p className="animate-fade-up-delay-3 mt-5 text-base sm:text-lg text-[#C5D8DA] leading-relaxed max-w-xl">
              I craft modern, responsive, and user-friendly websites with clean interfaces, thoughtful layout structure, and reliable frontend engineering.
            </p>

            <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, 'projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#62D9D4] text-[#18252A] font-semibold text-sm sm:text-base hover:bg-[#7ce5e0] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#34474C] bg-[#213238] text-white font-semibold text-sm sm:text-base hover:border-[#62D9D4] hover:text-[#62D9D4] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62D9D4]"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Crisp, bright, tightly framed portrait showcase */}
          <div className="lg:col-span-5 animate-fade-up-delay-2 flex justify-center lg:justify-end">
            <div className="relative w-72 sm:w-80 lg:w-[370px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#62D9D4]/25 via-[#62D9D4]/5 to-transparent blur-xl pointer-events-none"
              />

              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#62D9D4]/45 bg-[#213238] shadow-2xl shadow-black/50">
                <img
                  src={profileImage}
                  alt="Portrait of Zohaib"
                  className="w-full h-full object-cover object-[56%_18%] scale-[1.24] brightness-[1.06] contrast-[1.05] saturate-[1.08]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#18252A]/95 via-[#18252A]/45 to-transparent"
                />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm font-bold text-white leading-tight">
                      Zohaib
                    </p>
                    <p className="text-xs text-[#62D9D4] font-medium">
                      Frontend Developer
                    </p>
                  </div>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#18252A]/90 border border-[#62D9D4]/40 text-[#C5D8DA]">
                    React &amp; UI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle scroll-down indicator */}
      <a
        href="#about"
        onClick={(e) => handleScrollTo(e, 'about')}
        aria-label="Scroll down to About section"
        className="group absolute bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1.5 text-xs tracking-wider uppercase text-[#C5D8DA] hover:text-[#62D9D4] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62D9D4] rounded"
      >
        <span>Scroll</span>
        <span className="w-8 h-8 rounded-full border border-[#34474C] bg-[#213238]/85 group-hover:border-[#62D9D4] flex items-center justify-center transition-colors">
          <ArrowDown className="w-4 h-4" />
        </span>
      </a>
    </section>
  );
}
