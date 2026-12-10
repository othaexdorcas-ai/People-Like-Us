/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageId, OFFICIAL_TEAM } from '../types.ts';
import { ArrowRight, CheckCircle2, Calendar, Target, Users2, Sparkles, BookOpen } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* =========================================================================
          SECTION 1: HERO
          ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFEFFF] via-[#EFEFFF] to-white pt-16 pb-24 lg:pt-28 lg:pb-32 border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            {/* Brand Kicker with Unboxed Metadata */}
            <div className="inline-flex items-center gap-2 mb-6 text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#000078]">
              <span>PEOPLE LIKE US (PLU)</span>
              <span aria-hidden="true" className="text-[#000078]/40">·</span>
              <span className="text-[#00BFBF]">COMMUNITY OF DATA ANALYSTS</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#000078] tracking-tight leading-[1.15] text-balance mb-8">
              Think Deeper. Solve Real Problems. Grow Together.
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-[#000078]/80 leading-relaxed font-sans font-normal mb-8 max-w-2xl mx-auto">
              People Like Us is a community of data analysts who believe great analysis goes beyond mastering tools. We bring analysts together to develop critical thinking, solve practical problems, share knowledge and grow with confidence.
            </p>

            {/* Brand Motto Callout */}
            <div className="mb-10">
              <span className="text-base sm:text-lg font-serif italic font-semibold text-[#000078] bg-white/80 border border-[#000078]/15 px-5 py-2 rounded-full inline-block shadow-sm">
                "We Think With Data."
              </span>
            </div>

            {/* Prominent CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#000078] bg-[#33FF32] hover:bg-[#28e627] active:bg-[#20cc20] rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000078]"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  onNavigate('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-semibold text-[#000078] bg-white hover:bg-slate-50 border border-[#000078]/20 rounded-lg transition-colors shadow-sm"
              >
                <span>Read Our Story & Values</span>
              </button>
            </div>
          </div>
        </div>

        {/* Decorative subtle background geometry (strictly conforming to palette) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-[#33FF32]/10 via-[#00BFBF]/10 to-transparent blur-3xl rounded-full -z-10"
        />
      </section>

      {/* =========================================================================
          SECTION 2: WHY CHOOSE PLU?
          ========================================================================= */}
      <section className="py-24 bg-white border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#00BFBF] block mb-2">
              The Analytical Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#000078] tracking-tight leading-tight mb-4 text-balance">
              More Than Learning Tools. A Community That Helps You Grow.
            </h2>
            <p className="text-base sm:text-lg text-[#000078]/75 leading-relaxed font-sans">
              Data analysis is changing, and staying relevant requires more than technical knowledge. At PLU, growth becomes easier and more meaningful when you learn alongside people who understand the journey.
            </p>
          </div>

          {/* Three Reasons - Clean, elegant editorial presentation without overused cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Reason 1 */}
            <div className="border border-[#000078]/10 bg-[#EFEFFF]/40 p-8 rounded-xl transition-shadow hover:shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#000078] text-[#33FF32] flex items-center justify-center font-serif font-bold text-xl mb-6">
                01
              </div>
              <h3 className="text-xl font-serif font-bold text-[#000078] mb-3">
                Accountability That Drives Growth
              </h3>
              <p className="text-sm sm:text-base text-[#000078]/80 leading-relaxed font-sans">
                Set clear goals, stay consistent and grow alongside people who encourage your progress.
              </p>
              <div className="mt-6 pt-6 border-t border-[#000078]/10 text-xs text-[#000078]/60 font-medium">
                Structured check-ins · Goal tracking · Peer support
              </div>
            </div>

            {/* Reason 2 */}
            <div className="border border-[#000078]/10 bg-[#EFEFFF]/40 p-8 rounded-xl transition-shadow hover:shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#000078] text-[#00BFBF] flex items-center justify-center font-serif font-bold text-xl mb-6">
                02
              </div>
              <h3 className="text-xl font-serif font-bold text-[#000078] mb-3">
                Real Problems, Meaningful Learning
              </h3>
              <p className="text-sm sm:text-base text-[#000078]/80 leading-relaxed font-sans">
                Work through practical data challenges that develop your analytical thinking and problem-solving abilities.
              </p>
              <div className="mt-6 pt-6 border-t border-[#000078]/10 text-xs text-[#000078]/60 font-medium">
                Messy datasets · Root cause inquiry · Decision framing
              </div>
            </div>

            {/* Reason 3 */}
            <div className="border border-[#000078]/10 bg-[#EFEFFF]/40 p-8 rounded-xl transition-shadow hover:shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#000078] text-white flex items-center justify-center font-serif font-bold text-xl mb-6">
                03
              </div>
              <h3 className="text-xl font-serif font-bold text-[#000078] mb-3">
                A Community That Grows Together
              </h3>
              <p className="text-sm sm:text-base text-[#000078]/80 leading-relaxed font-sans">
                Connect with fellow analysts, exchange ideas, learn from others and contribute your own experience.
              </p>
              <div className="mt-6 pt-6 border-t border-[#000078]/10 text-xs text-[#000078]/60 font-medium">
                Active discussions · Knowledge exchange · Give back
              </div>
            </div>
          </div>

          {/* Genuine 4-Week Activity Cycle Spotlight from Handbook */}
          <div className="mt-16 bg-[#EFEFFF] border border-[#000078]/15 rounded-2xl p-8 lg:p-12">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#000078] block mb-1">
                Community Cadence
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#000078]">
                Our 4-Week Recurring Growth Cycle
              </h3>
              <p className="text-sm text-[#000078]/75 mt-2">
                To keep our community dynamic, engaging, and growth-focused, PLU follows a proven monthly rhythm:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-[#000078]/10">
                <div className="flex items-center gap-2 text-xs font-bold text-[#000078] mb-2 uppercase tracking-wide">
                  <span className="px-2.5 py-1 bg-[#000078] text-[#33FF32] rounded">Weeks 1–2</span>
                  <span>Data Project</span>
                </div>
                <p className="text-sm text-[#000078]/80 leading-relaxed">
                  One stage of the data process, tackled independently and presented with structure, every month.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#000078]/10">
                <div className="flex items-center gap-2 text-xs font-bold text-[#000078] mb-2 uppercase tracking-wide">
                  <span className="px-2.5 py-1 bg-[#000078] text-[#00BFBF] rounded">Week 3</span>
                  <span>Engagement & Learning</span>
                </div>
                <p className="text-sm text-[#000078]/80 leading-relaxed">
                  A rotating discussion where we connect and talk about real data analysis experiences and roadblocks.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#000078]/10">
                <div className="flex items-center gap-2 text-xs font-bold text-[#000078] mb-2 uppercase tracking-wide">
                  <span className="px-2.5 py-1 bg-[#000078] text-white rounded">Week 4</span>
                  <span>Webinar & Workshop</span>
                </div>
                <p className="text-sm text-[#000078]/80 leading-relaxed">
                  A targeted live webinar or workshop session to keep our members sharp, current, and prepared.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: PHOTO SECTION
          ========================================================================= */}
      <section className="py-24 bg-[#EFEFFF] border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#00BFBF] block mb-2">
              Community in Action
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#000078] tracking-tight leading-tight mb-4">
              Learning Is Better Together.
            </h2>
            <p className="text-base sm:text-lg text-[#000078]/80 leading-relaxed font-sans">
              Every conversation, shared experience and practical challenge creates an opportunity to grow.
            </p>
          </div>

          {/* Genuine PLU Photography & Leadership Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Founder Spotlight Card (Genuine photograph from page 3 of handbook) */}
            <div className="lg:col-span-5 bg-white border border-[#000078]/15 rounded-2xl p-8 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#000078] bg-[#000078] shrink-0">
                    <img
                      src="/assets/images/team_victor_abere.png"
                      alt="Victor Aberejesu (ABERE)"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-bold text-[#000078]">
                      Victor Aberejesu (ABERE)
                    </h3>
                    <p className="text-xs text-[#00BFBF] font-semibold uppercase tracking-wider">
                      Founder / Team Lead
                    </p>
                    <p className="text-xs text-[#000078]/60 mt-0.5">Nigeria (NGA)</p>
                  </div>
                </div>

                <blockquote className="border-l-2 border-[#33FF32] pl-4 italic font-serif text-base text-[#000078] leading-relaxed my-4">
                  "PLU is not where you learn tools. It’s a community where you learn how to think with them."
                </blockquote>

                <p className="text-xs text-[#000078]/70 leading-relaxed font-sans mt-4">
                  Victor established PLU with the core principle that technical software is merely the medium—the true value of an analyst lies in asking better questions, understanding context, and producing reliable business judgment.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#000078]/10 flex items-center justify-between text-xs text-[#000078]/70">
                <span>PLU Leadership</span>
                <button
                  onClick={() => {
                    onNavigate('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="font-semibold text-[#000078] hover:text-[#00BFBF] transition-colors inline-flex items-center gap-1"
                >
                  <span>Meet the team</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Team Members Grid - Clean, authentic portraits from handbook page 5 */}
            <div className="lg:col-span-7 bg-white border border-[#000078]/15 rounded-2xl p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#000078]/10">
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#000078]">
                    PLU Team & Program Leadership
                  </h3>
                  <p className="text-xs text-[#000078]/60">
                    Dedicated coordinators across Nigeria, Cameroon, and Rwanda
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-[#EFEFFF] text-[#000078] rounded-md border border-[#000078]/10">
                  8 Leads
                </span>
              </div>

              {/* Grid of team members */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {OFFICIAL_TEAM.map((member) => (
                  <div
                    key={member.name}
                    className="flex flex-col items-center text-center p-3 rounded-lg hover:bg-[#EFEFFF]/60 transition-colors"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-[#000078]/20 bg-[#000078] mb-3 shadow-sm">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = 'none';
                        }}
                      />
                    </div>
                    <span className="text-xs font-bold text-[#000078] line-clamp-1 leading-tight">
                      {member.name.split(' (')[0]}
                    </span>
                    <span className="text-[11px] text-[#000078]/70 line-clamp-2 mt-0.5 leading-snug">
                      {member.role}
                    </span>
                    <span className="text-[10px] text-[#00BFBF] font-semibold mt-1">
                      {member.countryCode}
                    </span>
                  </div>
                ))}
              </div>

              {/* Team activities quote strip */}
              <div className="mt-6 pt-4 border-t border-[#000078]/10 bg-[#EFEFFF]/50 p-4 rounded-xl flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-[#000078] shrink-0" />
                <p className="text-xs text-[#000078]/80 leading-relaxed">
                  <span className="font-semibold text-[#000078]">Practical Learning:</span> Cohorts engage in bi-weekly dataset challenges, peer review sessions, and interactive workshops with verified industry mentors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: CLOSING CTA
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#000078] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#33FF32] block mb-3">
            Join The Community
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-tight mb-6 text-balance">
            Your Growth Doesn't Have to Be a Solo Journey.
          </h2>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed font-sans max-w-2xl mx-auto mb-10">
            Join a community that challenges you to think better, solve meaningful problems and grow alongside others.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#000078] bg-[#33FF32] hover:bg-[#28e627] active:bg-[#20cc20] rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                onNavigate('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 text-sm font-semibold text-white hover:text-[#33FF32] border border-white/30 hover:border-white/60 rounded-lg transition-colors"
            >
              Learn More About PLU
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
