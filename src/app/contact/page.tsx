"use client";

import Image from "next/image";
import { useState, FormEvent } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // For now, using a simple mailto fallback or you can add a Vercel serverless function later
    const mailtoLink = `mailto:sam@samkim.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`From: ${formData.firstName} ${formData.lastName} (${formData.email})\n\n${formData.message}`)}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pb-16">
      {/* Hero Image */}
      <div className="mb-12">
        <Image
          src="/images/IMG_1543.jpg"
          alt="Contact"
          width={1200}
          height={800}
          className="w-full h-auto"
          priority
        />
      </div>

      {/* Contact Form */}
      {submitted ? (
        <div className="text-center py-12">
          <p className="text-lg">Thank you for reaching out. I&apos;ll be in touch.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs tracking-wider text-white/60 mb-2">
                First Name <span className="text-white/40">(required)</span>
              </label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
                className="w-full bg-transparent border-b border-white/30 pb-2 text-white focus:border-white outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs tracking-wider text-white/60 mb-2">
                Last Name <span className="text-white/40">(required)</span>
              </label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) =>
                  setFormData({ ...formData, lastName: e.target.value })
                }
                className="w-full bg-transparent border-b border-white/30 pb-2 text-white focus:border-white outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs tracking-wider text-white/60 mb-2">
              Email Address <span className="text-white/40">(required)</span>
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full bg-transparent border-b border-white/30 pb-2 text-white focus:border-white outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs tracking-wider text-white/60 mb-2">
              Subject <span className="text-white/40">(required)</span>
            </label>
            <input
              type="text"
              required
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              className="w-full bg-transparent border-b border-white/30 pb-2 text-white focus:border-white outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs tracking-wider text-white/60 mb-2">
              Message <span className="text-white/40">(required)</span>
            </label>
            <textarea
              required
              rows={5}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full bg-transparent border-b border-white/30 pb-2 text-white focus:border-white outline-none transition-colors resize-none"
            />
          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              className="px-8 py-3 border border-white/30 text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300"
            >
              SUBMIT
            </button>
          </div>

          <p className="text-center text-xs text-white/40 pt-4">
            Photography courtesy of Sam Kim
          </p>
        </form>
      )}
    </div>
  );
}
