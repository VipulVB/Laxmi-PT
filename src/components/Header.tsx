import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Calendar, Menu, X, Award, ShieldAlert } from 'lucide-react';
import { TUITION_CONTACT } from '../data';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Why Us', href: '#why-us' },
    { name: 'CBSE Board', href: '#cbse-dept' },
    { name: 'JEE/NEET Foundation', href: '#competitive-foundation' },
    { name: 'Our Approach', href: '#our-approach' },
    { name: 'Courses', href: '#courses' },
    { name: 'Enquire', href: '#enquiry-section' },
  ];

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-navy/95 backdrop-blur-md shadow-lg py-3 border-b border-brand-gold-dark/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group" id="logo-anchor">
            <div className="relative w-10 h-10 bg-gradient-to-tr from-brand-gold to-brand-gold-dark rounded-xl flex items-center justify-center text-brand-navy shadow-md transition-transform group-hover:scale-105">
              <Award className="w-6 h-6 text-brand-navy" strokeWidth={2.5} />
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-brand-gold to-brand-gold-light rounded-xl blur-sm opacity-30 group-hover:opacity-65 transition-opacity -z-10"></div>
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

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-brand-cream/90 hover:text-brand-gold transition-colors font-sans hover:underline hover:decoration-brand-gold hover:underline-offset-4"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA actions */}
          <div className="hidden sm:flex items-center gap-4" id="desktop-cta">
            <a
              href={`tel:${TUITION_CONTACT.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 text-xs font-mono text-brand-gold-light hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>{TUITION_CONTACT.phone}</span>
            </a>
            
            <a
              href="#enquiry-section"
              className="relative inline-flex items-center gap-2 bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-navy font-bold text-xs px-5 py-2.5 rounded-full shadow-md hover:from-white hover:to-brand-cream transition-all hover:shadow-lg hover:scale-105 active:scale-95 group font-sans"
            >
              <Calendar className="w-4 h-4" />
              <span>Enquire Now</span>
              <span className="absolute top-0 right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-saffron opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-saffron"></span>
              </span>
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden items-center gap-3" id="mobile-controls">
            <a
              href="#enquiry-section"
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-navy px-3.5 py-1.5 rounded-full text-xs font-bold leading-none shadow-md"
            >
              Enquire
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-cream hover:text-brand-gold p-1"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-navy border-b border-brand-gold-dark/30 shadow-2xl relative overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-base font-medium text-brand-cream hover:text-brand-gold py-2 transition-colors border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <a
                  href={`tel:${TUITION_CONTACT.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 text-sm font-mono text-brand-gold"
                >
                  <Phone className="w-5 h-5 text-brand-gold animate-pulse" />
                  <span>Call: {TUITION_CONTACT.phone}</span>
                </a>
                <a
                  href="#enquiry-section"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-navy font-bold py-3 rounded-xl block shadow-lg"
                >
                  Book Free Consultation Call
                </a>
              </div>
              <div className="text-center pt-2">
                <span className="inline-flex items-center gap-1.5 text-xxs font-mono text-brand-saffron bg-brand-saffron/10 px-2.5 py-1 rounded-full">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Only 20 seats per batch limit is strictly observed.
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
