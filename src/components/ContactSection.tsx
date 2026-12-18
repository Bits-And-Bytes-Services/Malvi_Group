import { useEffect, useState, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Building2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { SITE_META } from '../data/siteData';

interface ContactSectionProps {
  defaultInterest?: string;
  defaultMessage?: string;
}

export default function ContactSection({
  defaultInterest = 'Developers & Builders',
  defaultMessage = '',
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(defaultInterest);
  const [message, setMessage] = useState(defaultMessage);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setInterest(defaultInterest);
  }, [defaultInterest]);

  useEffect(() => {
    if (defaultMessage) {
      setMessage(defaultMessage);
    }
  }, [defaultMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-10 md:py-14 bg-ivory">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-sand bg-ivory-soft shadow-sm">
          {/* Left Warm Ivory Enquiry Area */}
          <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 relative">
            {/* Subtle Botanical Leaf Watermark */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 180"
              className="hidden sm:block absolute right-4 bottom-0 w-36 h-36 text-sand/70 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M165 175 C135 125, 110 85, 45 45 C75 95, 105 135, 165 175 Z" />
              <path d="M165 175 C140 110, 145 60, 120 15 C115 65, 125 120, 165 175 Z" />
              <path d="M165 175 C105 150, 60 140, 15 110 C60 115, 115 135, 165 175 Z" />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-start relative z-10">
              {/* Left Info Column */}
              <div className="md:col-span-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory border border-sand text-[10.5px] uppercase tracking-[0.16em] text-champagne font-semibold mb-3">
                  <Sparkles className="w-3 h-3" />
                  <span>Direct Desk</span>
                </div>

                <h2 className="font-serif text-[32px] sm:text-[36px] text-forest leading-[1.06]">
                  Let’s Build
                  <br />
                  Something <span className="italic text-champagne font-normal">Together.</span>
                </h2>
                <p className="font-sans text-[14.5px] text-olive-deep mt-2.5 leading-relaxed">
                  Share your requirements for developments, contracting, or CASA NXT stays.
                </p>

                <div className="mt-5 space-y-2.5">
                  <div className="p-3 rounded-xl bg-ivory border border-sand/90 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-ivory-soft border border-sand flex items-center justify-center shrink-0 text-champagne">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-olive-deep font-semibold">
                        Registered Office
                      </p>
                      <p className="font-sans text-[13px] text-forest/90 mt-0.5 leading-snug">
                        {SITE_META.contactPlaceholders.office}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-ivory border border-sand/90 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-ivory-soft border border-sand flex items-center justify-center shrink-0 text-champagne">
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-olive-deep font-semibold">
                        Phone
                      </p>
                      <p className="font-sans text-[13px] text-forest/85 mt-0.5">
                        {SITE_META.contactPlaceholders.phone}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-ivory border border-sand/90 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-ivory-soft border border-sand flex items-center justify-center shrink-0 text-champagne">
                      <Mail className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-olive-deep font-semibold">
                        Email
                      </p>
                      <p className="font-sans text-[13px] text-forest/85 mt-0.5">
                        {SITE_META.contactPlaceholders.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Form */}
              <div className="md:col-span-7 md:border-l md:border-sand md:pl-7">
                {submitted ? (
                  <div className="rounded-2xl border border-champagne/60 bg-ivory p-8 shadow-xs">
                    <div className="inline-flex items-center gap-3 text-forest mb-3">
                      <CheckCircle2 className="w-7 h-7 text-champagne" />
                      <h3 className="font-serif text-[32px] text-forest">Enquiry Prepared</h3>
                    </div>
                    <p className="font-sans text-[17px] text-forest/85 leading-relaxed">
                      Thank you, <strong>{fullName}</strong>. Your enquiry for{' '}
                      <strong>{interest}</strong> has been captured in this preview.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setEmail('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="mt-6 px-6 py-3 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[16px] font-medium cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="contact-full-name"
                          className="block font-sans text-[11px] uppercase tracking-[0.14em] text-olive-deep font-semibold mb-1"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-full-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Aarav Deshmukh"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-sand text-[14.5px] text-forest placeholder:text-olive-deep/55 focus:border-forest focus:ring-2 focus:ring-champagne/25 focus:outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block font-sans text-[11px] uppercase tracking-[0.14em] text-olive-deep font-semibold mb-1"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-sand text-[14.5px] text-forest placeholder:text-olive-deep/55 focus:border-forest focus:ring-2 focus:ring-champagne/25 focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-sans text-[11px] uppercase tracking-[0.14em] text-olive-deep font-semibold mb-1"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-sand text-[14.5px] text-forest placeholder:text-olive-deep/55 focus:border-forest focus:ring-2 focus:ring-champagne/25 focus:outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-interest"
                          className="block font-sans text-[11px] uppercase tracking-[0.14em] text-olive-deep font-semibold mb-1"
                        >
                          Interested In
                        </label>
                        <select
                          id="contact-interest"
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-sand text-[14.5px] text-forest focus:border-forest focus:ring-2 focus:ring-champagne/25 focus:outline-none cursor-pointer transition-all"
                        >
                          <option value="Developers & Builders">Developers &amp; Builders</option>
                          <option value="Contracting & Construction">Contracting &amp; Construction</option>
                          <option value="CASA NXT · Home Stay">CASA NXT · Home Stay (CASA 01)</option>
                          <option value="General Enquiry">General Enquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-sans text-[11px] uppercase tracking-[0.14em] text-olive-deep font-semibold mb-1"
                      >
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your preferred project, location, or timeline..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-sand text-[14.5px] text-forest placeholder:text-olive-deep/55 focus:border-forest focus:ring-2 focus:ring-champagne/25 focus:outline-none resize-y transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-2.5 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[14.5px] font-semibold cursor-pointer shadow-sm"
                    >
                      <span>Submit Enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Right Warm Brown Brand Card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-[#7A5638] via-[#67462C] to-[#4E341F] text-ivory p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle Architectural Arch Watermark */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              className="absolute -right-10 -bottom-10 w-44 h-44 text-ivory/10 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M30 220 V110 A80 80 0 0 1 190 110 V220" />
              <path d="M60 220 V115 A50 50 0 0 1 160 115 V220" />
            </svg>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ivory/10 border border-ivory/20 text-[10.5px] uppercase tracking-[0.16em] text-[#E9D7A5] font-semibold mb-4">
                <Building2 className="w-3 h-3" />
                <span>Est. {SITE_META.establishedYear} · {SITE_META.founder}</span>
              </div>

              <div className="inline-flex flex-col leading-none">
                <span className="font-serif text-[30px] font-semibold tracking-[0.06em] text-ivory uppercase">
                  Malvi
                </span>
                <span className="font-sans text-[13px] tracking-[0.28em] text-[#E9D7A5] uppercase mt-1">
                  Group
                </span>
              </div>

              <p className="font-serif italic text-[20px] text-ivory/95 mt-4 leading-snug">
                Building Spaces.
                <br />
                Creating Experiences.
              </p>

              {/* Operating Cities */}
              <div className="mt-5 pt-4 border-t border-ivory/15 space-y-2">
                <p className="font-sans text-[10.5px] uppercase tracking-[0.18em] text-[#E9D7A5] font-semibold">
                  Operating Regions
                </p>
                {SITE_META.operatingCities.map((city) => (
                  <div
                    key={city.name}
                    className="flex items-center justify-between gap-2 text-[13px]"
                  >
                    <span className="text-ivory/90 font-medium">{city.name}</span>
                    <span className="px-2 py-0.5 rounded-full bg-ivory/10 border border-ivory/15 text-[#E9D7A5] text-[10.5px]">
                      {city.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-ivory/20 space-y-2">
              <div className="flex items-center gap-2 text-[12.5px] text-ivory/90">
                <Clock className="w-3.5 h-3.5 text-[#E9D7A5] shrink-0" />
                <span>Mon – Sat · 10:00 AM – 6:30 PM IST</span>
              </div>
              <p className="font-sans text-[12.5px] text-ivory/75 leading-relaxed">
                {SITE_META.contactPlaceholders.whatsappNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
