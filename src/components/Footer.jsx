import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { InstagramIcon, TiktokIcon, WhatsappIcon } from './SocialIcons';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigate }) {

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#18252A] border-t border-[#34474C] pt-14 pb-10 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#34474C]/70">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              className="font-display text-2xl font-extrabold tracking-wider text-white hover:text-[#62D9D4] transition-colors inline-block"
            >
              ZOHAIB<span className="text-[#62D9D4]">.</span>
            </a>
            <p className="mt-3 text-sm text-[#C5D8DA] leading-relaxed max-w-sm">
              Frontend Developer &amp; Creative Web Designer building responsive, accessible, and clean web interfaces.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#62D9D4] mb-3">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className="text-[#C5D8DA] hover:text-[#62D9D4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#62D9D4] mb-3">
                Connect
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://wa.me/923156531547"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp 03156531547"
                  title="WhatsApp: 03156531547"
                  className="w-10 h-10 rounded-lg bg-[#213238] border border-[#34474C] hover:border-[#62D9D4] text-[#C5D8DA] hover:text-[#62D9D4] flex items-center justify-center transition-colors"
                >
                  <WhatsappIcon className="w-4 h-4" />
                </a>

                <a
                  href="https://www.tiktok.com/@zebi.gujjar81?_r=1&_t=ZS-9C5G5LExemU"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok @zebi.gujjar"
                  title="TikTok: @zebi.gujjar"
                  className="w-10 h-10 rounded-lg bg-[#213238] border border-[#34474C] hover:border-[#62D9D4] text-[#C5D8DA] hover:text-[#62D9D4] flex items-center justify-center transition-colors"
                >
                  <TiktokIcon className="w-4 h-4" />
                </a>

                <a
                  href="https://www.instagram.com/gujjar555657/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @gujjar555657"
                  title="Instagram: @gujjar555657"
                  className="w-10 h-10 rounded-lg bg-[#213238] border border-[#34474C] hover:border-[#62D9D4] text-[#C5D8DA] hover:text-[#62D9D4] flex items-center justify-center transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  aria-label="Jump to contact form"
                  title="Send a message"
                  className="w-10 h-10 rounded-lg bg-[#213238] border border-[#34474C] hover:border-[#62D9D4] text-[#C5D8DA] hover:text-[#62D9D4] flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#213238] border border-[#34474C] hover:border-[#62D9D4] text-xs font-semibold text-white hover:text-[#62D9D4] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#C5D8DA]">
          <p>&copy; {CURRENT_YEAR} Zohaib. All rights reserved.</p>
          <p>Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}