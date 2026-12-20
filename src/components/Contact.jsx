import { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { submitContactForm } from '../lib/contact';
import Reveal from './Reveal';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle'); // idle | sending | success | error

  const handleFormChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    try {
      const success = await submitContactForm(formData);
      if (success) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-inkborder relative overflow-hidden">
      <Reveal className="max-w-6xl mx-auto px-6 relative">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-8 right-6 font-heading text-bone/[0.05] text-[8rem] md:text-[10rem] leading-none"
        >
          06
        </span>
        <p className="text-xs uppercase tracking-widest text-signal mb-3 font-medium">Contact</p>
        <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-4 text-bone">
          Let's Work Together
        </h2>
        <p className="text-muted mb-16 max-w-xl">
          I'm always interested in new opportunities and exciting projects. Drop me a message and
          I'll get back to you.
        </p>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="border border-inkborder p-8">
            <h3 className="font-heading text-xl font-semibold text-bone mb-6">Send a Message</h3>
            {formStatus === 'success' ? (
              <div className="text-center py-10">
                <CheckCircle2 className="w-10 h-10 text-signal mx-auto mb-4" />
                <p className="text-bone text-lg font-semibold mb-2">Message sent!</p>
                <p className="text-muted text-sm">
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  onClick={() => setFormStatus('idle')}
                  className="mt-6 text-signal hover:text-signal/80 text-sm underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm text-muted mb-1">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Juan dela Cruz"
                    className="w-full bg-transparent border border-inkborder px-4 py-3 text-bone placeholder-muted/60 focus:outline-none focus:border-signal transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-muted mb-1">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder="juan@email.com"
                    className="w-full bg-transparent border border-inkborder px-4 py-3 text-bone placeholder-muted/60 focus:outline-none focus:border-signal transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-muted mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleFormChange}
                    placeholder="Hi Daryl, I'd like to discuss..."
                    className="w-full bg-transparent border border-inkborder px-4 py-3 text-bone placeholder-muted/60 focus:outline-none focus:border-signal transition-colors resize-none"
                  />
                </div>
                {formStatus === 'error' && (
                  <p className="text-red-400 text-sm">
                    Something went wrong. Try emailing me directly instead.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full bg-signal hover:bg-signal/90 disabled:opacity-60 disabled:cursor-not-allowed text-ink font-semibold py-3 rounded-sm transition-colors duration-200"
                >
                  {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-heading text-xl font-semibold text-bone mb-6">
                Or reach me directly
              </h3>
              <div className="flex flex-col gap-3">
                <a
                  href="mailto:daryltadss.workemail@gmail.com"
                  className="flex items-center gap-4 border border-inkborder px-6 py-4 hover:border-signal/50 transition-colors duration-200 group"
                >
                  <Mail size={20} className="text-signal flex-shrink-0" />
                  <div className="text-left">
                    <p className="text-xs text-muted mb-0.5">Email</p>
                    <p className="text-bone text-sm">daryltadss.workemail@gmail.com</p>
                  </div>
                </a>
                <a
                  href="tel:+639955079004"
                  className="flex items-center gap-4 border border-inkborder px-6 py-4 hover:border-signal/50 transition-colors duration-200 group"
                >
                  <Phone size={20} className="text-signal flex-shrink-0" />
                  <div className="text-left">
                    <p className="text-xs text-muted mb-0.5">Phone</p>
                    <p className="text-bone text-sm">+63 995 507 9004</p>
                  </div>
                </a>
                <a
                  href="https://www.linkedin.com/in/daryljohntadeo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 border border-inkborder px-6 py-4 hover:border-signal/50 transition-colors duration-200 group"
                >
                  <Linkedin size={20} className="text-signal flex-shrink-0" />
                  <div className="text-left">
                    <p className="text-xs text-muted mb-0.5">LinkedIn</p>
                    <p className="text-bone text-sm">/in/daryljohntadeo</p>
                  </div>
                </a>
                <a
                  href="https://github.com/Tadxss"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 border border-inkborder px-6 py-4 hover:border-signal/50 transition-colors duration-200 group"
                >
                  <Github size={20} className="text-signal flex-shrink-0" />
                  <div className="text-left">
                    <p className="text-xs text-muted mb-0.5">GitHub</p>
                    <p className="text-bone text-sm">github.com/Tadxss</p>
                  </div>
                </a>
              </div>
            </div>
            <div className="border border-inkborder px-6 py-5">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-1.5 h-1.5 bg-signal"></span>
                <span className="text-bone text-sm font-medium">Available for remote work</span>
              </div>
              <p className="text-muted text-xs">Typically responds within 24 hours</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
