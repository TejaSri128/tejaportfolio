'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    // Simulate form submission — connect to backend here
    await new Promise((res) => setTimeout(res, 1500));
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  const contactDetails = [
    {
      icon: 'EnvelopeIcon',
      label: 'Email',
      value: 'rajulapatiteja2005@gmail.com',
      href: 'mailto:rajulapatiteja2005@gmail.com',
    },
    {
      icon: 'PhoneIcon',
      label: 'Phone',
      value: '+91-8919458961',
      href: 'tel:+918919458961',
    },
    {
      icon: 'LinkIcon',
      label: 'LinkedIn',
      value: 'linkedin.com/in/tejasrirajulapati',
      href: 'https://linkedin.com/in/tejasrirajulapati',
    },
    {
      icon: 'CodeBracketIcon',
      label: 'GitHub',
      value: 'github.com/TejaSri128',
      href: 'https://github.com/TejaSri128',
    },
    {
      icon: 'MapPinIcon',
      label: 'Location',
      value: 'Pamarru, Andhra Pradesh, India',
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-muted/40">
      <div className="container max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14 section-reveal">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary bg-primary/8 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <Icon name="EnvelopeIcon" size={12} />
            Get in Touch
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Contact Me
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            Interested in hiring or collaborating? Send a message and I will get back to you promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-4 section-reveal">
            {/* CTA Card */}
            <div
              className="rounded-2xl p-7 text-white mb-6 relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 60%, #3B82F6 100%)' }}
            >
              <div
                className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, #FFFFFF, transparent)',
                  transform: 'translate(30%, -30%)',
                }}
              />
              <h3 className="text-xl font-bold mb-2">Let&apos;s build something great</h3>
              <p className="text-sm text-blue-100 leading-relaxed">
                Whether it&apos;s a full-stack project, an SDE role, or a collaboration — I&apos;m ready to
                contribute from day one.
              </p>
              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-100">
                <span
                  className="w-2 h-2 rounded-full bg-green-400"
                  style={{ animation: 'pulse_dot 2s ease-in-out infinite' }}
                />
                Available for opportunities
              </div>
            </div>

            {/* Contact Info List */}
            <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
              {contactDetails.map((detail) => (
                <div key={detail.label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon
                      name={detail.icon as Parameters<typeof Icon>[0]['name']}
                      size={15}
                      className="text-primary"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        target={detail.href.startsWith('http') ? '_blank' : undefined}
                        rel={detail.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-sm font-medium text-foreground hover:text-primary transition-colors break-all"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-foreground">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8 section-reveal delay-200">
            <div className="bg-card border border-border rounded-2xl p-7 shadow-sm">
              <h3 className="text-lg font-bold text-foreground mb-6">Send a Hiring Inquiry</h3>

              {status === 'success' && (
                <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 flex items-start gap-3">
                  <Icon name="CheckCircleIcon" size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-green-800">Message sent successfully!</p>
                    <p className="text-xs text-green-700 mt-0.5">
                      Thank you for reaching out. I&apos;ll respond within 24 hours.
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
                  <Icon name="ExclamationCircleIcon" size={18} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm font-semibold text-red-800">
                    Something went wrong. Please try again.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5" htmlFor="name">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-foreground bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all ${
                        errors.name ? 'border-red-400 bg-red-50' : 'border-border hover:border-primary/40'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <Icon name="ExclamationCircleIcon" size={12} />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5" htmlFor="email">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-foreground bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all ${
                        errors.email ? 'border-red-400 bg-red-50' : 'border-border hover:border-primary/40'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <Icon name="ExclamationCircleIcon" size={12} />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="mb-5">
                  <label className="block text-sm font-semibold text-foreground mb-1.5" htmlFor="subject">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Hiring Inquiry — Full Stack Developer Role"
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-foreground bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all ${
                      errors.subject ? 'border-red-400 bg-red-50' : 'border-border hover:border-primary/40'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <Icon name="ExclamationCircleIcon" size={12} />
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-foreground mb-1.5" htmlFor="message">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, your company, or what you'd like to discuss..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-foreground bg-background placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none ${
                      errors.message ? 'border-red-400 bg-red-50' : 'border-border hover:border-primary/40'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <Icon name="ExclamationCircleIcon" size={12} />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed hover:shadow-lg hover:-translate-y-0.5"
                  style={{ background: 'linear-gradient(135deg, #1E3A8A, #2563EB)' }}
                >
                  {status === 'sending' ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Icon name="PaperAirplaneIcon" size={15} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}