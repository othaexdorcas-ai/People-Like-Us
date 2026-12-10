/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  CheckCircle,
  AlertCircle,
  Send,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { PLU_CONTACT, ContactSubmission } from '../types.ts';

export const ContactPage: React.FC = () => {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Validation errors
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  }>({});

  // Submission & integration state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [lastSubmittedWhatsAppUrl, setLastSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [lastSubmittedData, setLastSubmittedData] = useState<{
    fullName: string;
    email: string;
    subject: string;
    message: string;
    timestamp: string;
  } | null>(null);

  // Google Sheets Integration settings
  const VERIFIED_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzgX5EcbYzas_2-6fuoTmd_izh5DKMhISnMXXnJzP9hamX_gkXjQuVuOgI6_6tEUGh1CQ/exec';
  const customScriptUrl = VERIFIED_WEB_APP_URL;

  const validate = () => {
    const newErrors: {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Please provide your real full name (minimum 2 characters).';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address (e.g., name@domain.com).';
      }
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required.';
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters so we can understand your inquiry.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    const payload = {
      fullName: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      scriptUrl: customScriptUrl || undefined,
      source: 'PLU Website Contact Page'
    };

    try {
      // 1. Submit through secure backend proxy endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("We couldn't process your enquiry at the moment. Please try again.");
      }

      // 2. Confirmed successful submission!
      const submittedRecord = {
        fullName: payload.fullName,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
        timestamp: data.timestamp || new Date().toLocaleString()
      };

      setLastSubmittedData(submittedRecord);

      // 3. Prepare clean, pre-filled WhatsApp handoff URL
      const whatsappText = [
        'Hello People Like Us (PLU),',
        '',
        `My name is ${payload.fullName}.`,
        `Email: ${payload.email}`,
        `Subject: ${payload.subject}`,
        '',
        'Message:',
        payload.message,
        '',
        '(Submitted via PLU Website Contact Form)'
      ].join('\n');

      const whatsappUrl = `https://wa.me/${PLU_CONTACT.whatsappRaw}?text=${encodeURIComponent(whatsappText)}`;
      setLastSubmittedWhatsAppUrl(whatsappUrl);

      // 4. Update UI to confirmed success state
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setErrors({});

      // 5. Open WhatsApp conversation in a new tab for the visitor
      try {
        const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        // If browser popup blocker intercepts window.open, visitor can click the large primary button on screen
      } catch {
        // Popup was blocked, user will click the on-screen WhatsApp button
      }

    } catch (_err) {
      // Submission failed: keep visitor input intact, show clear visitor-friendly error message, do not open WhatsApp
      setSubmissionError("We couldn't process your enquiry at the moment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {/* =========================================================================
          SECTION 1: CONTACT INTRODUCTION
          ========================================================================= */}
      <section className="bg-[#EFEFFF] pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#00BFBF] block mb-3">
              Reach Out
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#000078] tracking-tight leading-[1.15] mb-6">
              Let's Connect.
            </h1>
            <p className="text-lg sm:text-xl text-[#000078]/80 leading-relaxed font-sans">
              Have a question, want to learn more about People Like Us, or interested in connecting with our community? We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 & 3: CONTACT FORM & OFFICIAL DIRECTORY
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#000078]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-[#EFEFFF]/40 border border-[#000078]/15 rounded-2xl p-8 sm:p-10 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-[#000078] mb-1">
                      Send Us a Message
                    </h2>
                    <p className="text-xs text-[#000078]/70">
                      Reach out to our leadership team. We review community inquiries continuously.
                    </p>
                  </div>
                </div>

                {/* Submission Error Banner */}
                {submissionError && (
                  <div
                    role="alert"
                    className="p-5 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3.5 text-sm text-red-900 mb-6"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm text-red-800 leading-relaxed font-medium">
                        {submissionError}
                      </p>
                    </div>
                  </div>
                )}

                {/* Success Banner & WhatsApp Handoff Panel */}
                {isSuccess && (
                  <div
                    role="status"
                    className="p-6 sm:p-8 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-950 animate-fadeIn space-y-6 shadow-sm"
                  >
                    {/* Header */}
                    <div className="flex items-start gap-4 pb-4 border-b border-emerald-200">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-xl text-emerald-950">
                          Thank you for contacting PLU!
                        </h3>
                        <p className="text-xs sm:text-sm text-emerald-800 mt-1 leading-relaxed">
                          Your enquiry has been received successfully. We appreciate your interest in People Like Us.
                        </p>
                      </div>
                    </div>

                    {/* WhatsApp Action Handoff */}
                    <div className="bg-white border border-emerald-300 rounded-xl p-6 shadow-2xs space-y-4">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-[#33FF32]" />
                        <h4 className="font-serif font-bold text-base text-[#000078]">
                          Final Step: Deliver via WhatsApp
                        </h4>
                      </div>

                      <p className="text-xs sm:text-sm text-[#000078]/85 leading-relaxed">
                        We have prepared your pre-filled inquiry for our official line (<strong>{PLU_CONTACT.whatsappDisplay}</strong>). Tap the button below to open WhatsApp and hit <strong>Send</strong> to deliver your message:
                      </p>

                      {lastSubmittedWhatsAppUrl && (
                        <a
                          href={lastSubmittedWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#000078] bg-[#33FF32] hover:bg-[#28e627] active:bg-[#20cc20] rounded-xl shadow-md transition-all transform hover:-translate-y-0.5"
                        >
                          <MessageSquare className="w-5 h-5" />
                          <span>Open WhatsApp to Send Message ({PLU_CONTACT.whatsappDisplay})</span>
                          <ExternalLink className="w-4 h-4 ml-1" />
                        </a>
                      )}

                      <p className="text-[11px] text-[#000078]/65 italic">
                        Note: WhatsApp opens with your message pre-composed. You must tap Send inside WhatsApp to deliver your message.
                      </p>
                    </div>

                    {/* Reset Button */}
                    <div className="pt-2 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setIsSuccess(false);
                          setLastSubmittedData(null);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 hover:text-emerald-950 underline"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Submit another inquiry</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Active Contact Form */}
                {!isSuccess && (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Field 1: Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#000078] mb-2"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="e.g. Victor Aberejesu"
                        disabled={isSubmitting}
                        className={`w-full px-4 py-3 bg-white text-[#000078] rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#000078] ${
                          errors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-[#000078]/20'
                        }`}
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1.5 text-xs text-red-600 font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Field 2: Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#000078] mb-2"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="e.g. analyst@domain.com"
                        disabled={isSubmitting}
                        className={`w-full px-4 py-3 bg-white text-[#000078] rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#000078] ${
                          errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-[#000078]/20'
                        }`}
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-xs text-red-600 font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Field 3: Subject */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#000078] mb-2"
                      >
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={(e) => {
                          setFormData({ ...formData, subject: e.target.value });
                          if (errors.subject) setErrors({ ...errors, subject: undefined });
                        }}
                        placeholder="e.g. Inquiring about joining PLU analytical cohorts"
                        disabled={isSubmitting}
                        className={`w-full px-4 py-3 bg-white text-[#000078] rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#000078] ${
                          errors.subject ? 'border-red-500 ring-1 ring-red-500' : 'border-[#000078]/20'
                        }`}
                        aria-required="true"
                        aria-invalid={!!errors.subject}
                        aria-describedby={errors.subject ? 'subject-error' : undefined}
                      />
                      {errors.subject && (
                        <p id="subject-error" className="mt-1.5 text-xs text-red-600 font-medium">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Field 4: Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#000078] mb-2"
                      >
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Tell us about yourself, your analytics background, or what you would like to collaborate on..."
                        disabled={isSubmitting}
                        className={`w-full px-4 py-3 bg-white text-[#000078] rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#000078] ${
                          errors.message ? 'border-red-500 ring-1 ring-red-500' : 'border-[#000078]/20'
                        }`}
                        aria-required="true"
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 text-xs text-red-600 font-medium">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#000078] bg-[#33FF32] hover:bg-[#28e627] active:bg-[#20cc20] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg shadow-sm hover:shadow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000078]"
                      >
                        {isSubmitting ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>

                      <span className="text-xs text-[#000078]/70">
                        Direct response via WhatsApp & email
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Official Directory Column */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#00BFBF] block mb-2">
                  Directory
                </span>
                <h2 className="text-2xl font-serif font-bold text-[#000078] mb-4">
                  Official Channels
                </h2>
                <p className="text-sm text-[#000078]/75 leading-relaxed">
                  Connect with {PLU_CONTACT.businessName} directly through our verified phone line, WhatsApp community, or email.
                </p>
              </div>

              {/* Verified Information Cards */}
              <div className="space-y-4">
                {/* Official Phone Number Card */}
                <div className="bg-[#EFEFFF]/60 border border-[#000078]/15 rounded-xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#000078] text-[#33FF32] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#000078]/60 block mb-0.5">
                      Official Phone Number
                    </span>
                    <a
                      href={`tel:${PLU_CONTACT.phoneTel}`}
                      className="text-base font-bold text-[#000078] hover:text-[#00BFBF] transition-colors block font-mono"
                    >
                      {PLU_CONTACT.phoneDisplay}
                    </a>
                    <span className="text-[11px] text-[#000078]/60 block mt-0.5">
                      Tap to call ({PLU_CONTACT.phoneDisplay})
                    </span>
                  </div>
                </div>

                {/* Official WhatsApp Number Card */}
                <div className="bg-[#EFEFFF]/60 border border-[#000078]/15 rounded-xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#000078] text-[#33FF32] flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#000078]/60 block mb-0.5">
                      Official WhatsApp Number
                    </span>
                    <a
                      href={PLU_CONTACT.whatsappClickToChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-[#000078] hover:text-[#00BFBF] transition-colors block font-mono"
                    >
                      {PLU_CONTACT.whatsappDisplay}
                    </a>
                    <div className="mt-2.5">
                      <a
                        href={PLU_CONTACT.whatsappClickToChatUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#000078] bg-[#33FF32] hover:bg-[#28e627] rounded-md transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email Card */}
                <div className="bg-[#EFEFFF]/60 border border-[#000078]/15 rounded-xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#000078] text-[#00BFBF] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#000078]/60 block mb-0.5">
                      Official Email
                    </span>
                    <a
                      href={`mailto:${PLU_CONTACT.email}`}
                      className="text-sm font-medium text-[#000078] hover:text-[#00BFBF] transition-colors block break-all font-mono"
                    >
                      {PLU_CONTACT.email}
                    </a>
                  </div>
                </div>

                {/* Location Card */}
                <div className="bg-[#EFEFFF]/60 border border-[#000078]/15 rounded-xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#000078] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#000078]/60 block mb-0.5">
                      Community Hubs
                    </span>
                    <p className="text-sm font-medium text-[#000078]">
                      {PLU_CONTACT.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Response Commitment Card */}
              <div className="bg-[#000078] text-white p-6 rounded-2xl space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#33FF32] block">
                  Response Commitment
                </span>
                <p className="text-xs text-white/85 leading-relaxed">
                  Every inquiry is reviewed directly by our leadership team. We respond promptly to prospective cohort members, partners, and analytical collaborators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
