import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound({ onGoHome }) {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="min-h-[75vh] flex items-center justify-center px-5 sm:px-8 pt-28 pb-20"
    >
      <div className="max-w-lg w-full text-center p-8 sm:p-10 rounded-2xl bg-[#213238] border border-[#34474C] shadow-xl shadow-black/20">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#18252A] border border-[#34474C] flex items-center justify-center text-[#62D9D4] mb-5">
          <Compass className="w-7 h-7" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#62D9D4] mb-2">
          404 · PAGE NOT FOUND
        </p>

        <h1
          id="not-found-heading"
          className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
        >
          Route Not Found
        </h1>

        <p className="mt-3 text-sm sm:text-base text-[#C5D8DA] leading-relaxed">
          The page you tried to browse doesn&apos;t exist on this portfolio. Return to the main page to explore Zohaib&apos;s work and services.
        </p>

        <button
          type="button"
          onClick={onGoHome}
          className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#62D9D4] text-[#18252A] font-semibold text-sm hover:bg-[#7ce5e0] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </section>
  );
}
