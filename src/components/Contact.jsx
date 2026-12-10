import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, User, Mail, Phone, MessageSquare, Tag } from 'lucide-react';
import confetti from 'canvas-confetti';
import emailjs from '@emailjs/browser';

// ─── EmailJS Configuration ───────────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Add an Email Service (Gmail recommended) → copy the Service ID below
// 3. Create an Email Template with these variables:
//      {{from_name}}, {{from_email}}, {{mobile_number}}, {{subject}}, {{message}}
//    Set the template "To Email" to: esakkipremkumar1709@gmail.com
// 4. Copy your Public Key from Account → API Keys
const EMAILJS_SERVICE_ID  = 'service_djrbtmi';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_pngp9bo';  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'Z0TKpbG-4nxbsKPQ1';   // e.g. 'abcDEF123...'
// ─────────────────────────────────────────────────────────────────────────────

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    const templateParams = {
      from_name:     formData.fullName,
      from_email:    formData.email,
      mobile_number: formData.mobileNumber,
      subject:       formData.subject,
      message:       formData.message,
      to_email:      'esakkipremkumar1709@gmail.com',
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger celebratory confetti burst
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0ef', '#ffffff', '#323946'],
        });
      } catch (err) {
        // fallback
      }

      // Reset form after delay
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          fullName: '',
          email: '',
          mobileNumber: '',
          subject: '',
          message: '',
        });
      }, 4000);
    } catch (err) {
      setIsSubmitting(false);
      const detail = err?.text || err?.message || JSON.stringify(err);
      console.error('EmailJS error:', detail);
      setErrorMsg(`Failed to send message (${detail}). Please email directly: esakkipremkumar1709@gmail.com`);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#323946] text-white relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Contact <span className="text-[#0ef] drop-shadow-[0_0_10px_#0ef]">Me!</span>
          </h2>
          <div className="w-24 h-1 bg-[#0ef] shadow-[0_0_10px_#0ef] mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          onSubmit={handleSubmit}
          className="space-y-6 bg-[#1f242d] p-8 md:p-12 rounded-3xl border border-[#0ef]/20 shadow-[0_0_20px_rgba(0,0,0,0.4)]"
        >
          {isSubmitted && (
            <div className="p-4 bg-[#0ef]/10 border border-[#0ef] rounded-xl text-[#0ef] flex items-center gap-3 animate-in fade-in duration-300">
              <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
              <span>Thank you! Your message has been sent successfully. I will get back to you soon!</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-4 bg-red-500/10 border border-red-500 rounded-xl text-red-400 flex items-center gap-3">
              <AlertCircle className="w-6 h-6 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 2-Column Responsive Layout Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <User className="absolute top-4 left-4 w-5 h-5 text-[#0ef]" />
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full bg-[#323946] text-white placeholder-slate-400 pl-12 pr-4 py-3.5 rounded-xl border border-transparent focus:border-[#0ef] focus:shadow-[0_0_10px_#0ef] focus:outline-none transition-all"
              />
            </div>

            <div className="relative">
              <Mail className="absolute top-4 left-4 w-5 h-5 text-[#0ef]" />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full bg-[#323946] text-white placeholder-slate-400 pl-12 pr-4 py-3.5 rounded-xl border border-transparent focus:border-[#0ef] focus:shadow-[0_0_10px_#0ef] focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* 2-Column Responsive Layout Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <Phone className="absolute top-4 left-4 w-5 h-5 text-[#0ef]" />
              <input
                type="tel"
                name="mobileNumber"
                required
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="Mobile Number"
                className="w-full bg-[#323946] text-white placeholder-slate-400 pl-12 pr-4 py-3.5 rounded-xl border border-transparent focus:border-[#0ef] focus:shadow-[0_0_10px_#0ef] focus:outline-none transition-all"
              />
            </div>

            <div className="relative">
              <Tag className="absolute top-4 left-4 w-5 h-5 text-[#0ef]" />
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Email Subject"
                className="w-full bg-[#323946] text-white placeholder-slate-400 pl-12 pr-4 py-3.5 rounded-xl border border-transparent focus:border-[#0ef] focus:shadow-[0_0_10px_#0ef] focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Text Area */}
          <div className="relative">
            <MessageSquare className="absolute top-4 left-4 w-5 h-5 text-[#0ef]" />
            <textarea
              name="message"
              required
              rows={6}
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full bg-[#323946] text-white placeholder-slate-400 pl-12 pr-4 py-3.5 rounded-xl border border-transparent focus:border-[#0ef] focus:shadow-[0_0_10px_#0ef] focus:outline-none transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="neon-btn w-full md:w-auto px-10 py-4 gap-2 text-lg cursor-pointer"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-[#1f242d] border-t-transparent rounded-full animate-spin" />
                  Sending...
                </span>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
