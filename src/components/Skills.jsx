import React from 'react';
import {
  Atom,
  Braces,
  Code2,
  FolderGit2,
  GitBranch,
  Layers,
  Palette,
  Smartphone,
} from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS_DATA } from '../data/skills';

const ICON_MAP = {
  Code2,
  Layers,
  Braces,
  Atom,
  Palette,
  GitBranch,
  FolderGit2,
  Smartphone,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="reveal-section py-20 sm:py-24 px-5 sm:px-8 border-t border-[#34474C]/60"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#62D9D4] mb-2">
            TECHNICAL TOOLKIT
          </p>
          <h2
            id="skills-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Skills
          </h2>
          <p className="mt-3 text-[#C5D8DA] text-base leading-relaxed">
            Core frontend technologies and design practices used to build responsive, maintainable interfaces.
          </p>
        </div>

        <div className="space-y-10">
          {SKILL_CATEGORIES.map((group) => {
            const groupSkills = SKILLS_DATA.filter((skill) => skill.category === group.id);

            return (
              <div key={group.id}>
                <div className="mb-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C5D8DA]">{group.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {groupSkills.map((skill) => {
                    const Icon = ICON_MAP[skill.iconName] || Code2;
                    const clampedLevel = Math.max(0, Math.min(100, Number(skill.level) || 0));

                    return (
                      <article
                        key={skill.id}
                        className="p-5 rounded-xl bg-[#213238] border border-[#34474C] hover:border-[#62D9D4]/70 transition-colors flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-3.5">
                            <span className="inline-flex items-center gap-2.5 text-white font-semibold text-base">
                              <span className="w-9 h-9 rounded-lg bg-[#18252A] border border-[#34474C] flex items-center justify-center text-[#62D9D4] shrink-0">
                                <Icon className="w-4 h-4" />
                              </span>
                              <span>{skill.name}</span>
                            </span>
                          </div>

                          <p className="text-sm text-[#C5D8DA] leading-relaxed">
                            {skill.summary}
                          </p>
                        </div>

                        <div className="mt-5 pt-3.5 border-t border-[#34474C]/70">
                          <div className="flex items-center justify-between text-xs text-[#C5D8DA] mb-2">
                            <span>Proficiency</span>
                            <span className="text-[#62D9D4] font-medium">{clampedLevel}%</span>
                          </div>
                          <div
                            role="progressbar"
                            aria-label={`${skill.name} editable indicator`}
                            aria-valuenow={clampedLevel}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            className="h-1.5 w-full rounded-full bg-[#18252A] overflow-hidden"
                          >
                            <div
                              style={{ width: `${clampedLevel}%` }}
                              className="h-full rounded-full bg-[#62D9D4] transition-all duration-500"
                            />
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}