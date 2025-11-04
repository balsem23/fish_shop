import React from "react";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

export default function ContactUs() {
  return (
    <footer
      id="contact"
      className="
        relative w-full mt-24
        text-white/90
        overflow-hidden
      "
    >
      {/* Blurry background layer */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.25),transparent_70%),
              radial-gradient(circle_at_80%_0%,rgba(125,249,255,0.15),transparent_70%),
              radial-gradient(circle_at_50%_100%,rgba(56,189,248,0.15),transparent_60%)]
          backdrop-blur-[80px]       /* makes BACKGROUND blurry */
          bg-white/5
          pointer-events-none
        "
      />

      {/* Sharp text and content */}
      <div className="relative max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left: Contact Info */}
        <div className="space-y-8">
          <div className="flex items-start gap-3">
            <Mail className="text-cyan-300 mt-1" />
            <div>
              <p className="text-sm text-cyan-100/70">Email</p>
              <p className="font-semibold text-white">support@italofish.com</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="text-cyan-300 mt-1" />
            <div>
              <p className="text-sm text-cyan-100/70">Phone</p>
              <p className="font-semibold text-white">+39 091 765 4321</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="text-cyan-300 mt-1" />
            <div>
              <p className="text-sm text-cyan-100/70">Location</p>
              <p className="font-semibold text-white leading-snug">
                Via Roma, 145 · 90133 Palermo <br /> Sicilia, Italia
              </p>
            </div>
          </div>
        </div>

        {/* Right: Social Media */}
        <div className="flex flex-col items-center md:items-end gap-6">
          <h3 className="text-xl font-semibold text-white">Follow Us</h3>
          <div className="flex gap-5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/15 hover:bg-white/30 transition-transform hover:scale-110 shadow-lg"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/15 hover:bg-white/30 transition-transform hover:scale-110 shadow-lg"
              aria-label="Twitter"
            >
              <Twitter className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/15 hover:bg-white/30 transition-transform hover:scale-110 shadow-lg"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-white" />
            </a>
          </div>
        </div>
      </div>

      {/* Fade into bottom of site */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#060B18]" />
    </footer>
  );
}
