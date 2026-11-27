import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Hair Color / Consultation');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF6F0] min-h-screen">
      <section className="bg-[#1F1814] text-[#FAF6F0] py-14 sm:py-20 border-b border-[#B68D40]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            Get in Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold">
            Contact &amp; <span className="italic font-normal text-[#C9A45C]">Consultations</span>
          </h1>
          <p className="text-sm sm:text-base text-[#FAF6F0]/75 max-w-2xl">
            Reach our reception desk directly by phone or WhatsApp for bridal trials, hair color
            consultations, or academy inquiries.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#1F1814]/12 bg-white/85 p-6 editorial-shadow space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1814]">Direct Channels</h2>

              <a
                href={SALON_INFO.contact.phoneHref}
                className="flex items-start gap-3.5 rounded-xl border border-[#1F1814]/10 bg-[#FAF6F0] p-4 hover:border-[#B68D40] transition-colors"
              >
                <Phone className="h-5 w-5 text-[#B68D40] mt-0.5" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#4D6B5B] font-semibold">
                    Phone Reception
                  </div>
                  <div className="text-base font-semibold text-[#1F1814] mt-0.5">
                    {SALON_INFO.contact.phoneDisplay}
                  </div>
                  <div className="text-xs text-[#1F1814]/60">Tue – Sun, 10:30 AM – 7:30 PM</div>
                </div>
              </a>

              <a
                href={SALON_INFO.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-xl border border-[#4D6B5B]/30 bg-[#4D6B5B]/10 p-4 hover:bg-[#4D6B5B]/15 transition-colors"
              >
                <MessageCircle className="h-5 w-5 text-[#4D6B5B] mt-0.5" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#4D6B5B] font-semibold">
                    WhatsApp Desk (Verified Maps Link)
                  </div>
                  <div className="text-base font-semibold text-[#1F1814] mt-0.5">
                    Message on WhatsApp
                  </div>
                  <div className="text-xs text-[#1F1814]/65">
                    Quickest for sharing hair reference photos or bridal dates
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-xl border border-dashed border-[#B68D40]/45 bg-[#FAF6F0] p-4">
                <Mail className="h-5 w-5 text-[#B68D40] mt-0.5" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#B68D40] font-semibold">
                    Email (Placeholder — Edit in Data)
                  </div>
                  <div className="text-sm font-medium text-[#1F1814] mt-0.5">
                    {SALON_INFO.contact.emailPlaceholder}
                  </div>
                  <div className="text-xs text-[#1F1814]/55">
                    No email was published on Google Maps; replace with your official salon inbox.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 text-xs text-[#1F1814]/75">
                <MapPin className="h-4 w-4 text-[#B68D40] shrink-0 mt-0.5" />
                <span>
                  {SALON_INFO.address.line1}, {SALON_INFO.address.line2}, {SALON_INFO.address.area}
                </span>
              </div>
            </div>
          </div>

          {/* Demo Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#1F1814]/12 bg-white/90 p-6 sm:p-8 editorial-shadow">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto h-12 w-12 rounded-full bg-[#4D6B5B]/15 text-[#4D6B5B] flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="font-serif text-3xl font-semibold text-[#1F1814]">
                    Inquiry Recorded (Demo)
                  </h2>
                  <p className="text-sm text-[#1F1814]/75 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{name}</strong>. Because this static demo has no backend mail
                    server, please also tap WhatsApp or call{' '}
                    <strong>{SALON_INFO.contact.phoneDisplay}</strong> for live confirmation.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={SALON_INFO.contact.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#4D6B5B] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="rounded-full border border-[#1F1814]/20 px-5 py-2.5 text-xs font-semibold text-[#1F1814]"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1814]">
                      Send a Consultation Note
                    </h2>
                    <p className="mt-1 text-xs text-[#1F1814]/60">
                      Demo contact form (static frontend only — for instant reply use WhatsApp or
                      call).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F1814]/70 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ayesha Patel"
                        className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF6F0] px-4 py-2.5 text-sm focus:border-[#B68D40] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F1814]/70 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98..."
                        className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF6F0] px-4 py-2.5 text-sm focus:border-[#B68D40] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F1814]/70 mb-1.5">
                      Inquiry Topic
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF6F0] px-4 py-2.5 text-sm focus:border-[#B68D40] focus:outline-none"
                    >
                      <option>Hair Color / Consultation</option>
                      <option>Bridal &amp; Wedding Family Booking</option>
                      <option>Keratin / Smoothening Touch-up</option>
                      <option>Nails with Batul &amp; Team</option>
                      <option>Kut &amp; Make Academy Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F1814]/70 mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share preferred dates, hair history, or event timings..."
                      className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF6F0] px-4 py-2.5 text-sm focus:border-[#B68D40] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1F1814] px-7 py-3 text-sm font-semibold text-[#FAF6F0] hover:bg-[#342821] transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4 text-[#C9A45C]" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
