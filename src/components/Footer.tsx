import { Award, Heart, Phone, Mail, MapPin } from 'lucide-react';
import { TUITION_CONTACT } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-brand-gold-dark/30 overflow-hidden" id="footer-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/5">
          
          {/* Logo / Brand panel */}
          <div className="md:col-span-5 space-y-5 text-left">
            <a href="#" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-brand-gold to-brand-gold-dark rounded-xl flex items-center justify-center text-brand-navy shadow-md">
                <Award className="w-6 h-6 text-brand-navy" strokeWidth={2.5} />
              </div>
              <div>
                <span className="block text-lg font-bold font-display tracking-tight text-white">
                  LAXMI
                </span>
                <span className="block text-xxs font-mono uppercase tracking-widest text-brand-gold font-semibold">
                  Private Tuition
                </span>
              </div>
            </a>
            <p className="text-sm font-bold font-display text-brand-teal text-brand-gold-light tracking-wide italic">
              “Less Quantity. More Quality.”
            </p>
            <p className="text-xs text-brand-cream/70 leading-relaxed font-sans max-w-sm">
              We pledge to lock limits to 20 students per batch, delivering rigorous, custom personal instruction for math, science, and scholastic competitive boards.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-brand-cream/80 font-sans">
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-brand-gold transition-colors">
                  Why Us
                </a>
              </li>
              <li>
                <a href="#cbse-dept" className="hover:text-brand-gold transition-colors">
                  CBSE Department
                </a>
              </li>
              <li>
                <a href="#competitive-foundation" className="hover:text-brand-gold transition-colors">
                  JEE/NEET Foundation
                </a>
              </li>
              <li>
                <a href="#enquiry-section" className="hover:text-brand-gold transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts information */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold">
              Office Communication Details
            </h4>
            <ul className="space-y-3.5 text-xs text-brand-cream/80 font-sans">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>{TUITION_CONTACT.address}</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a href={`tel:${TUITION_CONTACT.phone.replace(/\s+/g, '')}`} className="hover:text-brand-gold transition-colors">
                  {TUITION_CONTACT.phone}
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <a href={`mailto:${TUITION_CONTACT.email}`} className="hover:text-brand-gold transition-colors">
                  {TUITION_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Row: Copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xxxxs sm:text-xxs font-mono text-brand-cream/40">
          <div>
            <span>© {currentYear} Laxmi Private Tuition. All rights reserved. </span>
          </div>
          
          <div className="flex items-center gap-1">
            <span>Premium Academic Preservation in alignment with National Education Policy (NEP) 2020. Made with</span>
            <Heart className="w-3.5 h-3.5 text-brand-saffron fill-current" />
            <span>for confidence building.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
