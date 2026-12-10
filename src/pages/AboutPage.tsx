/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageId, OFFICIAL_TEAM, OFFICIAL_VALUES, CODE_OF_CONDUCT } from '../types.ts';
import { ArrowRight, CheckCircle2, Shield, Compass, Lightbulb, Users, Target } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* =========================================================================
          SECTION 1: INTRODUCTION
          ========================================================================= */}
      <section className="bg-[#EFEFFF] pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#00BFBF] block mb-3">
              Who We Are
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#000078] tracking-tight leading-[1.15] mb-6">
              About People Like Us
            </h1>
            <p className="text-xl sm:text-2xl font-serif italic text-[#000078]/85 leading-relaxed">
              "A community built on the belief that tools are where we start, but thinking is where we grow."
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: THE PLU STORY
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Story Text Column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#000078] block">
                The Origins
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#000078] tracking-tight">
                The Story Behind PLU
              </h2>

              {/* Exact four-sentence story from specification */}
              <div className="space-y-4 text-base sm:text-lg text-[#000078]/80 leading-relaxed font-sans">
                <p>
                  People Like Us was created from a simple belief: great data analysts do more than work with tools; they know how to think, question and solve problems.
                </p>
                <p>
                  Founded by Victor Aberejesu (ABERE), PLU brings data analysts together to learn, share experiences and tackle real-world challenges.
                </p>
                <p>
                  It provides a supportive environment where members at every level can develop their skills, strengthen their judgment and grow through collaboration.
                </p>
                <p>
                  At PLU, growth is a shared journey, and nobody has to figure it out alone.
                </p>
              </div>

              {/* Verified Motto Callout */}
              <div className="pt-4 border-t border-[#000078]/10 flex items-center gap-3">
                <span className="text-sm font-serif font-semibold text-[#000078]">
                  Community Principle:
                </span>
                <span className="text-sm font-sans font-medium text-[#00BFBF]">
                  We Think With Data.
                </span>
              </div>
            </div>

            {/* Genuine Founder Portrait Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#EFEFFF] border border-[#000078]/15 rounded-2xl p-8 shadow-sm">
                <div className="aspect-square max-w-[280px] mx-auto rounded-full overflow-hidden border-4 border-white shadow-md bg-[#000078] mb-6">
                  <img
                    src="/assets/images/team_victor_abere.png"
                    alt="Victor Aberejesu (ABERE) - Founder"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-serif font-bold text-[#000078]">
                    Victor Aberejesu (ABERE)
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#00BFBF] mt-1">
                    Founder / Team Lead · Nigeria
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#000078]/10 bg-white/70 p-4 rounded-xl">
                    <blockquote className="font-serif italic text-sm text-[#000078] leading-relaxed">
                      "PLU is not where you learn tools. It’s a community where you learn how to think with them."
                    </blockquote>
                    <span className="block text-[11px] font-sans font-semibold text-[#000078]/70 mt-2">
                      — Victor Aberejesu (ABERE), Founder
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: WHAT WE STAND FOR (VALUES)
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#EFEFFF] border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#00BFBF] block mb-2">
              Our Compass
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#000078] tracking-tight">
              What Makes Us, Us.
            </h2>
            <p className="text-base text-[#000078]/75 mt-3">
              The four foundational values guiding every interaction, project, and challenge at PLU.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {OFFICIAL_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white border border-[#000078]/10 rounded-xl p-8 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-[#000078]/50">
                      0{idx + 1}
                    </span>
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: val.color }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#000078] mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm font-medium text-[#000078] italic mb-4 leading-snug">
                    "{val.tagline}"
                  </p>
                  <p className="text-xs text-[#000078]/70 leading-relaxed font-sans">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4 & 5: MISSION & VISION
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Mission */}
            <div className="bg-[#EFEFFF]/60 border border-[#000078]/15 rounded-2xl p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#000078] text-[#33FF32] flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#000078]">
                  Our Mission
                </h2>
              </div>

              <p className="text-sm text-[#000078]/75 mb-6">
                How we turn purpose into daily action for data analysts worldwide:
              </p>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#33FF32] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#000078]/85 leading-relaxed">
                    Replace routine tasks with real, messy problems and use thinking frameworks to sharpen judgment, not just technique.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#33FF32] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#000078]/85 leading-relaxed">
                    Keep members connected to developments in the field through webinars, workshops and conversations about data and AI.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#33FF32] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#000078]/85 leading-relaxed">
                    Bring analysts at every level together through mentorship, challenges and shared work.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#33FF32] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#000078]/85 leading-relaxed">
                    Maintain a standard of excellence where growth is demonstrated.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#33FF32] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#000078]/85 leading-relaxed">
                    Build a community where members are supported and never left to figure things out alone.
                  </span>
                </li>
              </ul>
            </div>

            {/* Vision */}
            <div className="bg-[#000078] text-white rounded-2xl p-8 lg:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-white/10 text-[#00BFBF] flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Our Vision
                </h2>
              </div>

              <p className="text-sm text-white/75 mb-6">
                The future we are actively constructing for the analytics discipline:
              </p>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00BFBF] shrink-0 mt-0.5" />
                  <span className="text-sm text-white/90 leading-relaxed">
                    To become known as the home of deep thinkers and problem solvers in data analysis.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00BFBF] shrink-0 mt-0.5" />
                  <span className="text-sm text-white/90 leading-relaxed">
                    To redefine what it means to be a data analyst, valuing thinking, clarity and real impact above tools alone.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00BFBF] shrink-0 mt-0.5" />
                  <span className="text-sm text-white/90 leading-relaxed">
                    To make continuous learning and growth a shared way of life.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00BFBF] shrink-0 mt-0.5" />
                  <span className="text-sm text-white/90 leading-relaxed">
                    To raise data analysts trusted to solve real problems inside leading organizations, across every industry.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00BFBF] shrink-0 mt-0.5" />
                  <span className="text-sm text-white/90 leading-relaxed">
                    To set a standard of excellence that members carry with them wherever they go.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: OFFICIAL TEAM LEADERSHIP
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#EFEFFF] border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#00BFBF] block mb-2">
              Leadership Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#000078] tracking-tight">
              Meet Our Team
            </h2>
            <p className="text-base text-[#000078]/75 mt-3">
              The committed stewards guiding programs, documentation, quality assurance, and community operations across Africa.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OFFICIAL_TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white border border-[#000078]/10 rounded-xl p-6 flex flex-col justify-between hover:shadow-sm transition-shadow"
              >
                <div>
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#000078] bg-[#000078] mb-4 shadow-sm">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-base font-serif font-bold text-[#000078]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#00BFBF] uppercase tracking-wider mt-0.5">
                    {member.role}
                  </p>
                  <p className="text-[11px] text-[#000078]/60 mt-0.5">
                    {member.country} ({member.countryCode})
                  </p>
                  {member.bio && (
                    <p className="text-xs text-[#000078]/75 mt-3 leading-relaxed">
                      {member.bio}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: CODE OF CONDUCT
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#000078] block mb-2">
              Community Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#000078] tracking-tight">
              Code of Conduct
            </h2>
            <p className="text-base text-[#000078]/75 mt-3">
              How we work, communicate, and support one another as a family of analysts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CODE_OF_CONDUCT.map((rule, idx) => (
              <div
                key={rule.title}
                className="border border-[#000078]/10 bg-[#EFEFFF]/40 p-6 rounded-xl"
              >
                <div className="text-xs font-mono font-bold text-[#000078]/40 mb-2">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-serif font-bold text-[#000078] mb-2">
                  {rule.title}
                </h3>
                <p className="text-sm text-[#000078]/80 leading-relaxed font-sans">
                  {rule.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#000078] bg-[#33FF32] hover:bg-[#28e627] rounded-lg shadow-md transition-all"
            >
              <span>Connect With People Like Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
