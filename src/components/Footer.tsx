/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageId, PLU_CONTACT } from '../types.ts';
import { Logo } from './Logo.tsx';
import { Mail, Phone, MessageSquare, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#000078] text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-12 border-b border-white/15">
          {/* Column 1: Brand & Motto */}
          <div className="space-y-4">
            <Logo variant="inverted" size="md" showMotto={false} />
            <p className="text-sm font-serif italic text-[#33FF32] tracking-wide">
              "We Think With Data."
            </p>
            <p className="text-xs text-white/80 leading-relaxed max-w-sm">
              People Like Us is a family of data analysts who believe that tools are where learning starts, but thinking is where real growth happens.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/90 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="text-white/75 hover:text-[#33FF32] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="text-white/75 hover:text-[#33FF32] transition-colors"
                >
                  About People Like Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="text-white/75 hover:text-[#33FF32] transition-colors"
                >
                  Contact & Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Community Values */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/90 mb-4">
              Core Values
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li className="flex items-start gap-2">
                <span className="text-[#33FF32] font-semibold">Growth:</span>
                <span>Keep learning, no matter our level.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00BFBF] font-semibold">Depth:</span>
                <span>Think beyond tools, understand first.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#33FF32] font-semibold">Impact:</span>
                <span>Work that leads to real decisions.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-white font-semibold">Collaboration:</span>
                <span>Learn, work, look out for each other.</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Official Contact Placeholders */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/90 mb-4">
              Community Inquiries
            </h3>
            <div className="space-y-3 text-xs text-white/80">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#00BFBF] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">Email Inquiries</span>
                  <span className="text-white/80 text-[11px]">info@peoplelikeus.org</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#33FF32] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">Telephone</span>
                  <a
                    href={`tel:${PLU_CONTACT.phoneTel}`}
                    className="text-white hover:text-[#33FF32] transition-colors font-mono text-xs block"
                  >
                    {PLU_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#33FF32] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">WhatsApp Community</span>
                  <a
                    href={PLU_CONTACT.whatsappClickToChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#33FF32] transition-colors font-mono text-xs block"
                  >
                    {PLU_CONTACT.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00BFBF] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">Pan-African Hubs</span>
                  <span className="text-white/80 text-[11px]">{PLU_CONTACT.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© {currentYear} People Like Us (PLU). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => handleNavClick('about')}
              className="hover:text-white transition-colors"
            >
              Story & Values
            </button>
            <span aria-hidden="true" className="text-white/30">·</span>
            <button
              onClick={() => handleNavClick('contact')}
              className="hover:text-white transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
