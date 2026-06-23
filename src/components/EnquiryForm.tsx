import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Phone, MessageCircle, MapPin, Clock, CheckCircle2, Inbox, Users, Trash2, Calendar, Sparkles } from 'lucide-react';
import { TUITION_CONTACT } from '../data';
import { Enquiry } from '../types';

export default function EnquiryForm() {
  // Local state persistence
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('Grade 8');
  const [board, setBoard] = useState<'CBSE' | 'ICSE' | 'State Board' | 'Other'>('CBSE');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [message, setMessage] = useState('');
  
  // Validation, error and success states
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [recentSubmit, setRecentSubmit] = useState<Enquiry | null>(null);
  const [showCRM, setShowCRM] = useState(false); // Toggle local CRM ledger

  // Load local persistent inquiries
  useEffect(() => {
    try {
      const stored = localStorage.getItem('laxmi_enquiries');
      if (stored) {
        setEnquiries(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed loading enquiries from localStorage', e);
    }
  }, []);

  // Form Validation
  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!studentName.trim()) {
      errs.studentName = 'Student name is required';
    } else if (studentName.trim().length < 2) {
      errs.studentName = 'Please enter a valid student name';
    }

    if (!parentName.trim()) {
      errs.parentName = 'Parent name is required';
    } else if (parentName.trim().length < 2) {
      errs.parentName = 'Please enter a valid parent name';
    }

    const phoneRegex = /^[+]?[0-9\s-]{10,14}$/;
    if (!parentPhone.trim()) {
      errs.parentPhone = 'Parent phone number is required';
    } else if (!phoneRegex.test(parentPhone.replace(/\s+/g, ''))) {
      errs.parentPhone = 'Please enter a valid 10-digit phone number';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Submit Submission Route
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newEnquiry: Enquiry = {
      id: 'enq-' + Date.now(),
      studentName: studentName.trim(),
      studentClass,
      board,
      parentName: parentName.trim(),
      parentPhone: parentPhone.trim(),
      message: message.trim() || 'No specific messages written',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'Pending',
      preferredTime: 'Morning (9 AM - 12 PM)',
      selectedCourse: `${board} Tuition - ${studentClass}`
    };

    // Update state and persistent local database
    const updated = [newEnquiry, ...enquiries];
    setEnquiries(updated);
    localStorage.setItem('laxmi_enquiries', JSON.stringify(updated));

    // Open success visual triggers
    setRecentSubmit(newEnquiry);
    setIsSuccess(true);

    // Reset inputs
    setStudentName('');
    setParentName('');
    setParentPhone('');
    setMessage('');
    setErrors({});
  };

  // Deletion logic for CRM view
  const handleDeleteEnquiry = (id: string) => {
    const filtered = enquiries.filter(item => item.id !== id);
    setEnquiries(filtered);
    localStorage.setItem('laxmi_enquiries', JSON.stringify(filtered));
  };

  // Pre-fill a WhatsApp string to convert directly on click
  const getWhatsAppURL = (enq: Enquiry) => {
    const baseText = `Hi Laxmi Private Tuition, I would like to enquire about admissions for my child.

*Student Name:* ${enq.studentName}
*Grade/Class:* ${enq.studentClass}
*Board:* ${enq.board}
*Parent Name:* ${enq.parentName}
*Phone:* ${enq.parentPhone}
*Particular Query:* ${enq.message}

Please schedule a free diagnostic counselling call for us. Thank you!`;
    
    return `https://wa.me/${TUITION_CONTACT.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(baseText)}`;
  };

  return (
    <section className="py-20 bg-transparent relative z-10" id="enquiry-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8B6E0D] bg-[#F4EBD0] px-4 py-1.5 rounded-full">
            Connect With Tutors
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif leading-[1.15] text-brand-navy tracking-tight">
            Give Your Child the Attention They Deserve
          </h2>
          <div className="w-20 h-0.5 bg-brand-gold mx-auto mt-4 rounded-full"></div>
          <p className="text-zinc-650 font-sans max-w-xl mx-auto text-sm sm:text-base leading-relaxed pt-2">
            Limited seats are available because every batch has only 20 students. Reach out now to lock in baseline slots and academic reviews.
          </p>
        </motion.div>

        {/* Hot Actions Quick Links Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-14" id="cta-urgency-strip">
          <a
            href={`https://wa.me/${TUITION_CONTACT.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi Laxmi Private Tuition, I would like to schedule a free diagnostic consultation for my child.')}`}
            className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-2xl shadow-md transition-all hover:scale-103 group font-sans text-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="w-5 h-5 text-white fill-current animate-pulse" />
            <span>Enquire on WhatsApp</span>
          </a>

          <a
            href={`tel:${TUITION_CONTACT.phone.replace(/\s+/g, '')}`}
            className="flex items-center justify-center gap-3 bg-brand-navy hover:bg-brand-navy-light text-white font-bold py-4 px-6 rounded-2xl shadow-md transition-all hover:scale-103 group font-sans text-sm"
          >
            <Phone className="w-5 h-5 text-brand-gold animate-bounce" />
            <span>Call Now: {TUITION_CONTACT.phone}</span>
          </a>
        </div>

        {/* Split Grid: contact details details left, Dynamic Form right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Detailed Address Location & Timings (Left) */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6 text-left">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-brand-navy tracking-tight">
              Admissions Office
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed font-sans max-w-sm">
              We highly encourage parents to schedule a direct counselling slot to look at our classroom design, books, daily reading portfolios, and practice models in person.
            </p>

            <div className="space-y-5 pt-4">
              
              {/* Location Card with Embedded Interactive Google Map */}
              <div className="rounded-2xl bg-brand-beige border border-[#E8E1D5] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-4 p-4 border-b border-[#E8E1D5]">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-gold to-brand-gold-dark flex items-center justify-center text-brand-navy shrink-0 shadow">
                    <MapPin className="w-5 h-5 text-brand-navy" />
                  </div>
                  <div>
                    <span className="block text-xxs font-mono font-bold text-brand-gold-dark uppercase tracking-widest leading-none mb-1.5">
                      Our Location
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-brand-navy leading-normal font-sans mb-1.5">
                      {TUITION_CONTACT.address}
                    </p>
                    <a 
                      href={TUITION_CONTACT.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xxs font-mono font-bold text-[#8B6E0D] hover:text-brand-navy transition-colors border-b border-dashed border-[#8B6E0D] hover:border-brand-navy"
                    >
                      Get Directions on Google Maps ➜
                    </a>
                  </div>
                </div>
                
                {/* Embedded HTML Iframe for accurate location map */}
                <div className="relative w-full h-[220px] bg-zinc-100">
                  <iframe 
                    title="Laxmi Private Tuition Office Location Map"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(TUITION_CONTACT.address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`} 
                    className="absolute inset-0 w-full h-full border-0 grayscale-[15%] contrast-[110%] brightness-[95%] hover:grayscale-0 transition-all duration-500"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Timing Card */}
              <div className="flex gap-4 p-4 rounded-2xl bg-brand-beige border border-[#E8E1D5]">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-gold to-brand-gold-dark flex items-center justify-center text-brand-navy shrink-0 shadow">
                  <Clock className="w-5 h-5 text-brand-navy" />
                </div>
                <div>
                  <span className="block text-xxs font-mono font-bold text-brand-gold-dark uppercase tracking-widest leading-none mb-1.5">
                    Class & Consultation Hours
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-brand-navy leading-normal font-sans">
                    {TUITION_CONTACT.timings}
                  </p>
                </div>
              </div>

              {/* Strict ceiling visual card */}
              <div className="p-5 rounded-2xl bg-brand-navy text-white border border-brand-gold/15 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full filter blur-xl"></div>
                <div className="flex gap-3 items-center">
                  <Users className="w-5 h-5 text-brand-gold shrink-0 animate-pulse" />
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold">
                    Batch Ceiling Notice
                  </span>
                </div>
                <p className="text-xs text-brand-cream/80 font-sans mt-2 leading-relaxed">
                  Every level maintains exactly one single general core batch of 20 students. Restricting capacity preserves the elite score metrics we provide.
                </p>
              </div>

            </div>
          </div>

          {/* Core Enquiry Form (Right) */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className="bg-brand-beige p-6 sm:p-8 rounded-3xl border border-[#E8E1D5] shadow-md">
              
              {/* Form State machine: Success message vs Form Inputs */}
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-5 text-left" id="tuition-enquiry-form">
                  <div className="border-b border-[#E8E1D5] pb-4">
                    <span className="text-xxxxs font-mono font-bold uppercase tracking-widest text-[#8B6E0D]">
                      Direct Callback Form
                    </span>
                    <h3 className="text-lg font-bold font-serif text-brand-navy">
                      Admission Enquiry Ledger
                    </h3>
                  </div>

                  {/* Input Row 1: Student Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-bold text-brand-navy uppercase tracking-wider">
                        Student Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter full name"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/50 ${
                          errors.studentName ? 'border-red-400' : 'border-zinc-200'
                        }`}
                      />
                      {errors.studentName && (
                        <p className="text-xxxxs text-red-500 font-mono font-semibold">{errors.studentName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-bold text-brand-navy uppercase tracking-wider">
                        Active Class/Grade
                      </label>
                      <select
                        value={studentClass}
                        onChange={(e) => setStudentClass(e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                      >
                        <option value="Grade 6">Grade 6th (Middle School)</option>
                        <option value="Grade 7">Grade 7th (Middle School)</option>
                        <option value="Grade 8">Grade 8th (Foundation Entry)</option>
                        <option value="Grade 9">Grade 9th (CBSE Board Track)</option>
                        <option value="Grade 10">Grade 10th (CBSE Board Target)</option>
                        <option value="Advanced Foundation">Grade 11/12 Foundation Specialty</option>
                      </select>
                    </div>
                  </div>

                  {/* Input Row 2: Parent Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-bold text-brand-navy uppercase tracking-wider">
                        Parent / Guardian Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter parent's full name"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/50 ${
                          errors.parentName ? 'border-red-400' : 'border-zinc-200'
                        }`}
                      />
                      {errors.parentName && (
                        <p className="text-xxxxs text-red-500 font-mono font-semibold">{errors.parentName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-bold text-brand-navy uppercase tracking-wider">
                        Primary Phone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. 70216 58799"
                        value={parentPhone}
                        onChange={(e) => setParentPhone(e.target.value)}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/50 ${
                          errors.parentPhone ? 'border-red-400' : 'border-zinc-200'
                        }`}
                      />
                      {errors.parentPhone && (
                        <p className="text-xxxxs text-red-500 font-mono font-semibold">{errors.parentPhone}</p>
                      )}
                    </div>
                  </div>

                  {/* Syllabus / Board Selection */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono font-bold text-brand-navy uppercase tracking-wider">
                      Current Board Affiliation
                    </label>
                    <div className="grid grid-cols-4 gap-2.5">
                      {(['CBSE', 'ICSE', 'State Board', 'Other'] as const).map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBoard(b)}
                          className={`py-2 text-xxs font-bold rounded-lg border transition-all ${
                            board === b
                              ? 'bg-brand-navy border-brand-navy text-white font-extrabold shadow-sm'
                              : 'bg-white border-zinc-200 text-brand-navy hover:bg-zinc-50'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message Form Box */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono font-bold text-brand-navy uppercase tracking-wider">
                      Tell Us About Your Child’s Current Study Challenges (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Struggling with grade-8 trigonometry shadows, needs help with mathematics previous papers..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-navy hover:from-white hover:to-brand-cream font-bold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.01] flex items-center justify-center gap-2 font-sans group uppercase tracking-wider text-xs"
                  >
                    <span>Send Admission Enquiry</span>
                    <Send className="w-4 h-4 text-brand-navy group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="text-center">
                    <span className="text-5xs font-mono text-zinc-400">
                      *By submitting, you authorize senior academic counselors to schedule a single callback. No spam guaranteed.
                    </span>
                  </div>
                </form>
              ) : (
                // Success Modal representation
                <div className="space-y-6 text-center py-6" id="enquiry-success-receipt">
                  <div className="w-14 h-14 bg-green-500/10 border border-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto shadow animate-bounce">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-zinc-940">
                      Enquiry Logged Locally!
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 font-sans max-w-sm mx-auto leading-relaxed">
                      Thank you! Your academic diagnostic callback metadata is securely saved in this local browser inbox session.
                    </p>
                  </div>

                  {recentSubmit && (
                    <div className="bg-white border border-brand-gold/15 rounded-2xl p-4 text-left space-y-3.5 divide-y divide-zinc-150 max-w-sm mx-auto">
                      <div className="pb-2.5">
                        <span className="text-xxxxs font-mono text-zinc-400 block uppercase mb-1">
                          Admission Code: {recentSubmit.id}
                        </span>
                        <h4 className="text-sm font-bold font-display text-brand-navy">
                          Registration Receipt Review
                        </h4>
                      </div>
                      
                      <div className="pt-2.5 text-xxs space-y-1 font-sans text-zinc-600">
                        <p><strong className="text-brand-navy font-semibold">Student Name:</strong> {recentSubmit.studentName}</p>
                        <p><strong className="text-brand-navy font-semibold">Class Target:</strong> {recentSubmit.studentClass} ({recentSubmit.board})</p>
                        <p><strong className="text-brand-navy font-semibold">Parent Contact:</strong> {recentSubmit.parentName} ({recentSubmit.parentPhone})</p>
                        <p><strong className="text-brand-navy font-semibold">Saved Query:</strong> {recentSubmit.message}</p>
                      </div>

                      <div className="pt-3 flex gap-2.5">
                        <a
                          href={getWhatsAppURL(recentSubmit)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 px-4 rounded-xl text-xxs font-mono tracking-wider flex items-center justify-center gap-1.5 transition-all"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-current" />
                          <span>Submit via WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 flex flex-col sm:flex-row gap-3 items-center justify-center max-w-xs mx-auto">
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="w-full text-center bg-brand-navy text-white text-xs font-mono font-bold py-2.5 px-4 rounded-lg block border border-transparent shadow hover:bg-brand-navy-light"
                    >
                      Fill Another Form
                    </button>
                    <button
                      onClick={() => {
                        setIsSuccess(false);
                        setShowCRM(true);
                      }}
                      className="w-full text-center text-brand-navy text-xs font-mono font-bold py-2.5 px-4 rounded-lg bg-zinc-100 hover:bg-zinc-200 block border border-zinc-200"
                    >
                      View Live Ledger
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

        {/* Dynamic local persistent CRM section panel */}
        <div className="mt-20 max-w-5xl mx-auto border-t border-zinc-100 pt-16">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div className="text-left">
              <span className="text-xxs font-mono font-bold uppercase tracking-widest text-brand-gold">
                Tuition Admissions Desk
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-brand-navy tracking-tight">
                Session Enquiry Ledger ({enquiries.length})
              </h3>
              <p className="text-xxs sm:text-xs text-zinc-500 font-sans mt-0.5">
                Local diagnostic inbox stored securely inside your browser's persistent state. Try filing an enquiry above and see it save in real-time.
              </p>
            </div>
            
            <button
              onClick={() => setShowCRM(!showCRM)}
              className="px-5 py-2.5 bg-brand-navy text-white hover:bg-brand-navy-light border border-brand-gold/20 rounded-xl text-xs font-mono font-semibold shadow-md shrink-0 flex items-center gap-2 transition-all active:scale-95"
            >
              <Inbox className="w-4 h-4 text-brand-gold animate-bounce" />
              <span>{showCRM ? 'Hide Admissions Ledger' : 'View Admissions Ledger'}</span>
            </button>
          </div>

          {/* CRM display drawer container */}
          {showCRM && (
            <div className="bg-brand-beige border border-brand-cream/80 shadow-inner rounded-3xl p-6 text-left" id="crm-admissions-desk">
              {enquiries.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mx-auto text-zinc-400">
                    <Inbox className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-zinc-400 font-display">
                      No local enquiries logged in this session
                    </p>
                    <p className="text-xxs text-zinc-400 max-w-xs mx-auto leading-relaxed">
                      Use the "Admission Enquiry Ledger" form above or connect directly on WhatsApp to add an active admission counseling case.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                  {enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="bg-white border border-zinc-150-1 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
                    >
                      <div className="space-y-2 text-left">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xxs font-mono font-bold text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded">
                            {enq.createdAt}
                          </span>
                          <span className="text-xxs font-mono font-extrabold text-[#E27232] bg-[#E27232]/5 px-2.5 py-0.5 rounded-full border border-[#E27232]/10 capitalize">
                            Status: Callback Scheduled
                          </span>
                        </div>
                        
                        <div className="space-y-1">
                          <h4 className="text-sm sm:text-base font-extrabold font-display text-brand-navy">
                            {enq.studentName} <span className="font-sans font-normal text-xs text-zinc-500">({enq.studentClass} • {enq.board})</span>
                          </h4>
                          <p className="text-xxs sm:text-xs text-zinc-650 font-sans leading-relaxed">
                            <strong className="text-brand-navy">Parent:</strong> {enq.parentName} ({enq.parentPhone}) | <strong className="text-brand-navy">Query:</strong> {enq.message}
                          </p>
                        </div>
                      </div>

                      {/* CRM Case Actions */}
                      <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto shrink-0 border-t sm:border-0 pt-3.5 sm:pt-0">
                        <a
                          href={getWhatsAppURL(enq)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-none text-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-3.5 rounded-lg text-xxs font-mono flex items-center justify-center gap-1.5"
                          title="Generate instant WhatsApp redirect with child details"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-current" />
                          <span>WhatsApp</span>
                        </a>

                        <button
                          onClick={() => handleDeleteEnquiry(enq.id)}
                          className="p-2 bg-red-50 hover:bg-red-100 hover:text-red-700 text-red-500 rounded-lg transition-colors border border-red-100 cursor-pointer"
                          title="Archive Case"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
