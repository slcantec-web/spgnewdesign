import React, { useEffect, useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/tailoringData';
import { EnquiryRecord } from '../types';
import { submitServerEnquiry } from '../services/apiSync';
import { Reveal } from './Reveal';

interface EnquirySectionProps {
  initialService?: string;
}

const OTHER = 'Something else';

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-[#E8CFD7] focus:border-[#9B2C5A] focus:ring-1 focus:ring-[#9B2C5A] bg-white text-[#1F1720] text-sm outline-none transition-all placeholder:text-[#A8949F]';

export const EnquirySection: React.FC<EnquirySectionProps> = ({ initialService }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const record: EnquiryRecord = {
      id: 'enq_' + Date.now(),
      name: name.trim(),
      phone: phone.trim(),
      service,
      message: message.trim() || 'No specific notes',
      createdAt: new Date().toISOString(),
    };

    try {
      const existing: EnquiryRecord[] = JSON.parse(localStorage.getItem('spg_enquiries') || '[]');
      existing.unshift(record);
      localStorage.setItem('spg_enquiries', JSON.stringify(existing.slice(0, 100)));
    } catch (err) {
      console.error('Storage error', err);
    }
    submitServerEnquiry(record).catch(() => {});

    const waText =
      `*New Tailoring Enquiry – S.P. Garment*\n\n` +
      `*Name:* ${record.name}\n` +
      `*Phone:* ${record.phone}\n` +
      `*Service:* ${service}\n` +
      `*Details:* ${message.trim() || 'Enquiry about pricing and measurements'}\n\n` +
      `_Sent from the S.P. Garment website_`;

    window.open(`https://wa.me/${STUDIO_INFO.whatsappRaw}?text=${encodeURIComponent(waText)}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="enquiry" className="py-16 md:py-24 page-pattern-soft">
      <div className="max-w-2xl mx-auto px-5">
        <Reveal>
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl text-[#1F1720]">Send an enquiry</h2>
            <p className="mt-3 text-[#5E4F5A]">
              Tell us what you&apos;d like made. We&apos;ll reply on WhatsApp or by phone with the price and timeline.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="bg-white rounded-3xl border border-[#F1E2E7] p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-2xl text-[#1F1720]">Message sent to WhatsApp</h3>
                <p className="mt-2 text-sm text-[#5E4F5A]">
                  Thank you, {name}. If WhatsApp didn&apos;t open, please try again.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-5 py-2.5 rounded-full border border-[#9B2C5A] text-[#9B2C5A] hover:bg-[#9B2C5A] hover:text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="f-name" className="block text-sm font-medium text-[#1F1720] mb-1.5">
                      Name
                    </label>
                    <input
                      id="f-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="f-phone" className="block text-sm font-medium text-[#1F1720] mb-1.5">
                      Phone
                    </label>
                    <input
                      id="f-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="07X XXX XXXX"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="f-service" className="block text-sm font-medium text-[#1F1720] mb-1.5">
                    What do you need?
                  </label>
                  <select
                    id="f-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={`${inputClass} cursor-pointer`}
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value={OTHER}>{OTHER}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="f-message" className="block text-sm font-medium text-[#1F1720] mb-1.5">
                    Details <span className="text-[#A8949F] font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="f-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Design, sleeve style, date you need it by..."
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#9B2C5A] hover:bg-[#821F49] text-white font-medium transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send via WhatsApp
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
