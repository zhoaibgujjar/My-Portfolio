import React, { useState } from 'react';
import { CheckCircle2, Info, MapPin, Send } from 'lucide-react';
import { InstagramIcon, TiktokIcon, WhatsappIcon } from './SocialIcons';

const WHATSAPP_URL = 'https://wa.me/923156531547';
const TIKTOK_URL = 'https://www.tiktok.com/@zebi.gujjar81?_r=1&_t=ZS-9C5G5LExemU';
const INSTAGRAM_URL = 'https://www.instagram.com/gujjar555657/';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedPreview, setSubmittedPreview] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please add a subject.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Please write a short message.';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPreview(null);
      return;
    }

    setErrors({});
    setSubmittedPreview({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    });
    setFormData(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="reveal-section py-20 sm:py-24 px-5 sm:px-8 border-t border-[#34474C]/60"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#62D9D4] mb-2">
            GET IN TOUCH
          </p>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Let&apos;s Work Together
          </h2>
          <p className="mt-3 text-[#C5D8DA] text-base leading-relaxed">
            Have a website idea, frontend task, or project inquiry? Send a note below and I&apos;ll get back to you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#213238] border border-[#34474C]">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-white mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3 rounded-lg bg-[#18252A] border text-white placeholder-[#C5D8DA]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#62D9D4] ${
                      errors.name ? 'border-rose-400' : 'border-[#34474C]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-white mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 rounded-lg bg-[#18252A] border text-white placeholder-[#C5D8DA]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#62D9D4] ${
                      errors.email ? 'border-rose-400' : 'border-[#34474C]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-white mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Website or frontend project topic"
                  className={`w-full px-4 py-3 rounded-lg bg-[#18252A] border text-white placeholder-[#C5D8DA]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#62D9D4] ${
                    errors.subject ? 'border-rose-400' : 'border-[#34474C]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-white mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share a few details about what you are building..."
                  className={`w-full px-4 py-3 rounded-lg bg-[#18252A] border text-white placeholder-[#C5D8DA]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#62D9D4] resize-y ${
                    errors.message ? 'border-rose-400' : 'border-[#34474C]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#62D9D4] text-[#18252A] font-semibold text-sm hover:bg-[#7ce5e0] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>

              {submittedPreview && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-[#18252A] border border-[#62D9D4]/60 text-sm text-[#C5D8DA] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#62D9D4] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">
                      Thank you, {submittedPreview.name}! Your inquiry is ready.
                    </p>
                    <p className="mt-1 text-xs text-[#C5D8DA]">
                      Your details regarding &ldquo;{submittedPreview.subject}&rdquo; are ready. You can also send this directly on WhatsApp for a faster reply.
                    </p>
                    <a
                      href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                        `Hi Zohaib, I'm ${submittedPreview.name} (${submittedPreview.email}). Subject: ${submittedPreview.subject}\n\n${submittedPreview.message}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#62D9D4] text-[#18252A] text-xs font-semibold hover:bg-[#7ce5e0] transition-colors"
                    >
                      <WhatsappIcon className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-[#213238] border border-[#34474C] space-y-4">
              <h3 className="font-display text-lg font-semibold text-white">
                Direct Contact &amp; Links
              </h3>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 text-sm group rounded-lg p-1.5 -mx-1.5 hover:bg-[#18252A]/60 transition-colors"
              >
                <WhatsappIcon className="w-5 h-5 text-[#62D9D4] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C5D8DA]/75">WhatsApp</p>
                  <p className="font-medium text-white group-hover:text-[#62D9D4] transition-colors mt-0.5">
                    03156531547
                  </p>
                </div>
              </a>

              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 text-sm group rounded-lg p-1.5 -mx-1.5 hover:bg-[#18252A]/60 transition-colors"
              >
                <TiktokIcon className="w-5 h-5 text-[#62D9D4] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C5D8DA]/75">TikTok</p>
                  <p className="font-medium text-white group-hover:text-[#62D9D4] transition-colors mt-0.5">
                    @zebi.gujjar
                  </p>
                </div>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 text-sm group rounded-lg p-1.5 -mx-1.5 hover:bg-[#18252A]/60 transition-colors"
              >
                <InstagramIcon className="w-5 h-5 text-[#62D9D4] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C5D8DA]/75">Instagram</p>
                  <p className="font-medium text-white group-hover:text-[#62D9D4] transition-colors mt-0.5">
                    @gujjar555657
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 text-sm p-1.5 -mx-1.5">
                <MapPin className="w-5 h-5 text-[#62D9D4] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C5D8DA]/75">Location</p>
                  <p className="font-medium text-white mt-0.5">Pakistan</p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#213238]/80 border border-[#34474C] flex items-start gap-3 text-xs sm:text-sm text-[#C5D8DA]">
              <Info className="w-5 h-5 text-[#62D9D4] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="text-white">Quick Response:</strong> Share your project goals, timeline, or design references in the form and I&apos;ll follow up promptly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}