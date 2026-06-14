import React, { useState } from "react";
import { Mail, Phone, MapPin, Wine, Facebook, Instagram, Twitter, Linkedin, Check } from "lucide-react";
import { BUSINESS } from "../constants/constant";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-charcoal border-t border-gold/15 mt-auto" id="footer">
      {/* Upper Newsletter Subscription Row */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 border-b border-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h4 className="font-serif text-2xl tracking-wide text-gold">Subscribe to the Sommelier Chronicle</h4>
            <p className="text-white/50 text-xs mt-1.5 max-w-lg">
              Unlock early private-vessel releases, private vineyard gala listings, and exclusive vintage analysis directly to your email monthly.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md lg:ml-auto w-full">
            <input
              type="email"
              placeholder="Your noble email address..."
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="bg-black border border-gold/25 rounded px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold flex-grow"
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-gold to-gold-light text-charcoal font-semibold text-xs uppercase tracking-widest hover:opacity-85 rounded transition-all whitespace-nowrap"
            >
              {subscribed ? <span className="flex items-center gap-1"><Check className="w-4.5 h-4.5" /> Enregistered</span> : "Ascend"}
            </button>
          </form>
        </div>
      </div>

      {/* Main Grid content */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 border border-gold rounded-full flex items-center justify-center bg-black">
              <Wine className="w-4 h-4 text-gold" />
            </div>
            <span className="font-serif text-lg tracking-widest text-gold uppercase">{BUSINESS.companyName}</span>
          </div>
          <p className="text-xs text-white/50 leading-relaxed italic">
            "Every cork popped represents a page of history, cataloged through our meticulous temperature-regulated cellars and private collections."
          </p>
          
          {/* Social Icons */}
          <div className="flex items-center space-x-4 pt-2">
            <a href={BUSINESS.facebook || "#"} target="_blank" rel="noopener noreferrer" className="p-2 border border-white/10 hover:border-gold/50 rounded-full hover:text-gold text-white/55 transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href={BUSINESS.instagram || "#"} target="_blank" rel="noopener noreferrer" className="p-2 border border-white/10 hover:border-gold/50 rounded-full hover:text-gold text-white/55 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={BUSINESS.twitter || "#"} target="_blank" rel="noopener noreferrer" className="p-2 border border-white/10 hover:border-gold/50 rounded-full hover:text-gold text-white/55 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href={BUSINESS.linkedin || "#"} target="_blank" rel="noopener noreferrer" className="p-2 border border-white/10 hover:border-gold/50 rounded-full hover:text-gold text-white/55 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Vintage Navigation links */}
        <div className="space-y-4">
          <h5 className="font-serif text-sm uppercase tracking-wider text-gold font-semibold">Navigator</h5>
          <ul className="space-y-2 text-xs text-white/60">
            {["home", "shop", "collections", "club", "events", "blog", "contact"].map((tab) => (
              <li key={tab}>
                <button
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className="hover:text-gold hover:underline capitalize tracking-wide transition-all text-left cursor-pointer"
                >
                  {tab === "shop" ? "Shop" : tab === "collections" ? "Categories" : tab === "club" ? "Club" : tab === "events" ? "Events" : tab === "blog" ? "Blog" : tab === "contact" ? "About Us" : tab}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Dynamic Opening Hours from constant.ts */}
        <div className="space-y-4">
          <h5 className="font-serif text-sm uppercase tracking-wider text-gold font-semibold">Decanting Room Hours</h5>
          <ul className="space-y-2 text-xs text-white/55">
            <li className="flex justify-between">
              <span>Monday to Thursday:</span>
              <span className="font-mono text-white/80">{BUSINESS.openingHours.monday}</span>
            </li>
            <li className="flex justify-between">
              <span>Friday:</span>
              <span className="font-mono text-white/80">{BUSINESS.openingHours.friday}</span>
            </li>
            <li className="flex justify-between">
              <span>Saturday tasting:</span>
              <span className="font-mono text-white/80">{BUSINESS.openingHours.saturday}</span>
            </li>
            <li className="flex justify-between text-gold">
              <span>Sunday Cellar closure:</span>
              <span className="font-mono">{BUSINESS.openingHours.sunday}</span>
            </li>
          </ul>
        </div>

        {/* Business contact info column */}
        <div className="space-y-4">
          <h5 className="font-serif text-sm uppercase tracking-wider text-gold font-semibold">The Estate Office</h5>
          <ul className="space-y-3.5 text-xs text-white/65">
            <li className="flex items-start space-x-2.5">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <span>{BUSINESS.address}</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <a href={`tel:${BUSINESS.phone}`} className="hover:text-gold font-mono">{BUSINESS.phone}</a>
            </li>
            <li className="flex items-center space-x-2.5">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-gold truncate">{BUSINESS.email}</a>
            </li>
          </ul>
        </div>

      </div>

      {/* Absolute Bottom copyright disclaimer */}
      <div className="bg-black/90 py-6 border-t border-white/5 px-4 lg:px-8 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/40 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} {BUSINESS.companyName} International Limited. All Rights Preserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-gold">Heritage Code</a>
            <a href="#" className="hover:text-gold">Cask Privacy</a>
            <a href="#" className="hover:text-gold">Aistudio Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
