import { Link } from "react-router-dom";
import { BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_EMAIL, BUSINESS_LOCATION } from "../config";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-800 text-slate-300 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <p className="font-display text-white text-lg font-bold mb-1">Palm Court Shortlets</p>
          <p className="text-sm">{BUSINESS_LOCATION}</p>
          <p className="text-sm mt-1">{BUSINESS_PHONE}</p>
          <p className="text-sm">{BUSINESS_EMAIL}</p>
        </div>
        <div>
          <p className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Quick Links</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-indigo-400 transition-colors">Home</Link></li>
            <li><Link to="/apartments" className="hover:text-indigo-400 transition-colors">Apartments</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Location & Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Policies</p>
          <ul className="space-y-2 text-sm">
            <li>Check-in: 2:00 PM</li>
            <li>Check-out: 12:00 PM</li>
            <li>No smoking</li>
            <li>No pets</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-700 py-4 px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <p>© {year} {BUSINESS_NAME}. All rights reserved.</p>
        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-indigo-900/40 text-indigo-300 text-xs font-semibold border border-indigo-700">
          Demo website — not a real business
        </span>
      </div>
    </footer>
  );
}
