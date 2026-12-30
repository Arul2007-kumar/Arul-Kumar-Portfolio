import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, CheckCircle2, Github, Linkedin, Loader2, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string }
  | { type: 'unconfigured'; text: string };

export function Contact() {
  const { contact, socials } = portfolioData;
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const isEndpointConfigured = Boolean(contact.formEndpoint && contact.formEndpoint.trim().length > 0);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email, subject, and message before sending.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    // Never show a fake success message if no backend / email service is connected
    if (!isEndpointConfigured) {
      setStatus({
        type: 'unconfigured',
        text: 'Form endpoint is not connected yet. Add VITE_CONTACT_FORM_ENDPOINT (e.g., Formspree or Web3Forms) in .env or set contact.formEndpoint in src/data/portfolioData.ts to enable live submissions.',
      });
      return;
    }

    setStatus({ type: 'submitting' });

    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const serverMsg =
          errorData?.errors?.[0]?.message ||
          errorData?.error ||
          `Server responded with status ${response.status}`;
        throw new Error(serverMsg);
      }

      setStatus({
        type: 'success',
        text: 'Your message has been delivered successfully. Thank you for reaching out!',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to send message right now.';
      setStatus({
        type: 'error',
        text: `Submission failed: ${msg}`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-hidden bg-[#101713]/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="gold-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      {/* Subtle Atmospheric Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(82,124,105,0.18)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="inline-block border-b border-[#C6A66B]/40 pb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#C6A66B]">
            {contact.eyebrow}
          </p>

          <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,3.5rem)] font-medium leading-[1.08] text-[#F5F2EA]">
            {contact.headingLine1}
            <br />
            {contact.headingLine2}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#A5AAA5] sm:text-base">
            {contact.description}
          </p>
        </motion.div>

        {/* Contact Details + Form */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <h3 className="inline-block border-b border-[#C6A66B]/40 pb-2 font-serif text-2xl font-medium text-[#F5F2EA]">
              Get In Touch
            </h3>

            <div className="mt-7 space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C6A66B]/35 bg-[#080B0A] text-[#C6A66B]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F5F2EA]">Email</p>
                  {socials.email ? (
                    <a
                      href={`mailto:${socials.email}`}
                      className="mt-0.5 block text-sm text-[#A5AAA5] transition-colors hover:text-[#C6A66B]"
                    >
                      {socials.email}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-xs leading-relaxed text-[#A5AAA5]">
                      {socials.emailPlaceholderText}
                    </p>
                  )}
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C6A66B]/35 bg-[#080B0A] text-[#C6A66B]">
                  <Linkedin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F5F2EA]">LinkedIn</p>
                  <a
                    href={socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block break-all text-sm text-[#A5AAA5] transition-colors hover:text-[#C6A66B]"
                  >
                    {socials.linkedinLabel}
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C6A66B]/35 bg-[#080B0A] text-[#C6A66B]">
                  <Github className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F5F2EA]">GitHub</p>
                  <a
                    href={socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block break-all text-sm text-[#A5AAA5] transition-colors hover:text-[#C6A66B]"
                  >
                    {socials.githubLabel}
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-8 text-xs leading-relaxed text-[#A5AAA5]/85">
              {contact.availabilityNote}
            </p>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="luxury-panel rounded-xl p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#F5F2EA]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. John Doe"
                    className="mt-2 w-full rounded-md border border-[#C6A66B]/20 bg-[#1B231E]/85 px-4 py-2.5 text-sm text-[#F5F2EA] placeholder:text-[#A5AAA5]/45 transition-colors focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#F5F2EA]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="e.g. you@example.com"
                    className="mt-2 w-full rounded-md border border-[#C6A66B]/20 bg-[#1B231E]/85 px-4 py-2.5 text-sm text-[#F5F2EA] placeholder:text-[#A5AAA5]/45 transition-colors focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#F5F2EA]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    placeholder="e.g. AI Project Collaboration"
                    className="mt-2 w-full rounded-md border border-[#C6A66B]/20 bg-[#1B231E]/85 px-4 py-2.5 text-sm text-[#F5F2EA] placeholder:text-[#A5AAA5]/45 transition-colors focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#F5F2EA]"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Describe your project or vision..."
                    className="mt-2 w-full resize-y rounded-md border border-[#C6A66B]/20 bg-[#1B231E]/85 px-4 py-2.5 text-sm text-[#F5F2EA] placeholder:text-[#A5AAA5]/45 transition-colors focus:border-[#C6A66B] focus:outline-none"
                  />
                </div>

                {/* Status Feedback Banner */}
                {status.type !== 'idle' && status.type !== 'submitting' && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-md border px-3.5 py-3 text-xs leading-relaxed ${
                      status.type === 'success'
                        ? 'border-[#527C69] bg-[#527C69]/15 text-[#F5F2EA]'
                        : status.type === 'unconfigured'
                        ? 'border-[#C6A66B]/55 bg-[#C6A66B]/10 text-[#F5F2EA]'
                        : 'border-[#C6A66B]/70 bg-[#101713] text-[#F5F2EA]'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6FA88E]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A66B]" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[#C6A66B]/60 bg-gradient-to-r from-[#C6A66B]/20 via-[#C6A66B]/12 to-[#527C69]/20 px-6 py-3 text-sm font-medium text-[#DFC38C] shadow-[0_0_24px_rgba(198,166,107,0.16)] transition-all hover:border-[#C6A66B] hover:from-[#C6A66B]/30 hover:to-[#527C69]/30 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.type === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span className="font-mono text-xs">[</span>
                      <span>Send Message</span>
                      <span className="font-mono text-xs">]</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                {!isEndpointConfigured && (
                  <p className="text-[11px] leading-relaxed text-[#A5AAA5]/75">
                    Form is functional only when backend / email service is connected.
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
