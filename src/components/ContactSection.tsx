import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE_META } from '../data/siteData';

interface ContactSectionProps {
  defaultInterest?: string;
}

export default function ContactSection({
  defaultInterest = 'Developers & Builders',
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(defaultInterest);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-ivory">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-sand bg-ivory-soft shadow-sm">
          {/* Left Warm Ivory Enquiry Area (matching 10_contact_and_footer.png) */}
          <div className="lg:col-span-8 p-8 sm:p-12 lg:p-14 relative">
            {/* Subtle Botanical Leaf Watermark */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 180"
              className="hidden sm:block absolute right-4 bottom-0 w-44 h-44 text-sand/70 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M165 175 C135 125, 110 85, 45 45 C75 95, 105 135, 165 175 Z" />
              <path d="M165 175 C140 110, 145 60, 120 15 C115 65, 125 120, 165 175 Z" />
              <path d="M165 175 C105 150, 60 140, 15 110 C60 115, 115 135, 165 175 Z" />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start relative z-10">
              {/* Left Info */}
              <div className="md:col-span-5">
                <h2 className="font-serif text-[40px] sm:text-[46px] text-forest leading-[1.08]">
                  Let’s Build
                  <br />
                  Something Together.
                </h2>
                <p className="font-sans text-[18px] text-olive-deep mt-4 leading-relaxed">
                  Get in touch with us for enquiries, partnerships or more information.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-ivory border border-sand flex items-center justify-center shrink-0 text-forest">
                      <Phone className="w-4 h-4" />
                    </div>
                    <p className="font-sans text-[16px] text-forest/90 pt-1.5">
                      {SITE_META.contactPlaceholders.phone}
                    </p>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-ivory border border-sand flex items-center justify-center shrink-0 text-forest">
                      <Mail className="w-4 h-4" />
                    </div>
                    <p className="font-sans text-[16px] text-forest/90 pt-1.5">
                      {SITE_META.contactPlaceholders.email}
                    </p>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-ivory border border-sand flex items-center justify-center shrink-0 text-forest">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <p className="font-sans text-[16px] text-forest/90 pt-1.5">
                      {SITE_META.contactPlaceholders.office}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Pill-Input Form */}
              <div className="md:col-span-7 md:border-l md:border-sand md:pl-8">
                {submitted ? (
                  <div className="rounded-2xl border border-sage bg-ivory p-8">
                    <div className="inline-flex items-center gap-3 text-forest mb-3">
                      <CheckCircle2 className="w-7 h-7" />
                      <h3 className="font-serif text-[32px] text-forest">Enquiry Prepared</h3>
                    </div>
                    <p className="font-sans text-[18px] text-forest/85 leading-relaxed">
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
                      className="mt-6 px-6 py-3 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[17px] font-medium cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="contact-full-name" className="sr-only">
                        Full Name
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full Name *"
                        className="w-full px-5 py-3.5 rounded-xl bg-ivory border border-sand text-[17px] text-forest placeholder:text-olive-deep/75 focus:border-forest focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-email" className="sr-only">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email Address *"
                          className="w-full px-5 py-3.5 rounded-xl bg-ivory border border-sand text-[17px] text-forest placeholder:text-olive-deep/75 focus:border-forest focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="sr-only">
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Phone Number"
                          className="w-full px-5 py-3.5 rounded-xl bg-ivory border border-sand text-[17px] text-forest placeholder:text-olive-deep/75 focus:border-forest focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-interest" className="sr-only">
                        Interested In
                      </label>
                      <select
                        id="contact-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full px-5 py-3.5 rounded-xl bg-ivory border border-sand text-[17px] text-forest focus:border-forest focus:outline-none cursor-pointer"
                      >
                        <option value="Developers & Builders">Developers &amp; Builders</option>
                        <option value="Contracting & Construction">Contracting &amp; Construction</option>
                        <option value="CASA NXT · Home Stay">CASA NXT · Home Stay (CASA 01)</option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="sr-only">
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Your Message"
                        className="w-full px-5 py-3.5 rounded-xl bg-ivory border border-sand text-[17px] text-forest placeholder:text-olive-deep/75 focus:border-forest focus:outline-none resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-forest text-ivory hover:bg-forest-light transition-colors text-[18px] font-medium cursor-pointer"
                    >
                      <span>Submit Enquiry</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Right Forest Green Brand Card (matching 10_contact_and_footer.png) */}
          <div className="lg:col-span-4 bg-forest text-ivory p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <div className="inline-flex flex-col leading-none">
                <span className="font-serif text-[32px] font-semibold tracking-[0.06em] text-ivory uppercase">
                  Malavi
                </span>
                <span className="font-sans text-[15px] tracking-[0.26em] text-champagne uppercase mt-1">
                  Group
                </span>
              </div>

              <p className="font-serif italic text-[26px] text-ivory/95 mt-6 leading-snug">
                Building Spaces.
                <br />
                Creating Experiences.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-ivory/20">
              <p className="font-sans text-[16px] text-sand/90 leading-relaxed">
                {SITE_META.contactPlaceholders.whatsappNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
