import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { apartments, faqs, pricingNote } from "../data";
import ApartmentCard from "../components/ApartmentCard";
import FadeIn from "../components/FadeIn";
import BookingForm from "../components/BookingForm";

const whyItems = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "24/7 Backup Power",
    desc: "Inverter + generator means zero blackouts, day or night.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><circle cx="12" cy="20" r="1" fill="currentColor" />
      </svg>
    ),
    title: "Fast Wi-Fi",
    desc: "Up to 200 Mbps fibre — stream, work, and video-call without interruption.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: "Secure Parking",
    desc: "Gated compound with CCTV-monitored parking for every apartment.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: "24/7 Host Support",
    desc: "Our team is always reachable by phone or WhatsApp — any hour, any issue.",
  },
];

const steps = [
  { n: "01", title: "Send an Enquiry", desc: "Fill in the form below or tap the WhatsApp button. Tell us your dates and apartment preference." },
  { n: "02", title: "Host Confirms", desc: "We check availability and reply within a few hours with a confirmation and payment details." },
  { n: "03", title: "Pay & Check In", desc: "Pay the nightly rate plus a refundable caution deposit. Arrive at 2 PM and enjoy your stay." },
];

function FAQ() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-16" aria-labelledby="faq-heading">
      <FadeIn>
        <h2 id="faq-heading" className="font-display text-3xl font-bold text-slate-800 text-center mb-10">
          Frequently Asked Questions
        </h2>
      </FadeIn>
      <dl className="flex flex-col gap-4">
        {faqs.map((item, i) => (
          <FadeIn key={i} delay={i * 60}>
            <details className="group bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-semibold text-slate-800 text-sm hover:bg-slate-50 transition-colors">
                {item.q}
                <svg className="shrink-0 transition-transform group-open:rotate-180" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </summary>
              <div className="px-5 pb-4 text-slate-600 text-sm leading-relaxed">{item.a}</div>
            </details>
          </FadeIn>
        ))}
      </dl>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Palm Court Shortlets — Luxury Short-Stay Apartments in Abuja</title>
        <meta name="description" content="Premium furnished shortlet apartments in Maitama, Abuja. Backup power, fast Wi-Fi, secure parking. Studios from ₦35,000/night." />
        <meta property="og:title" content="Palm Court Shortlets — Abuja" />
        <meta property="og:description" content="Premium furnished shortlet apartments in Maitama, Abuja. Studios from ₦35,000/night." />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero */}
      <section className="relative bg-slate-900 text-white overflow-hidden min-h-[88vh] flex items-center" aria-labelledby="hero-heading">
        <img
          src="/images/penthouse-1.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
          style={{ filter: "brightness(0.45)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent" aria-hidden="true" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 flex flex-col gap-6 items-start">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 text-xs font-semibold tracking-wider uppercase">
            Maitama, Abuja · Nigeria
          </span>
          <h1 id="hero-heading" className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight max-w-2xl">
            Your Home Away<br />From Home in Abuja
          </h1>
          <p className="text-stone-300 text-lg max-w-xl leading-relaxed">
            Fully furnished, self-catering apartments with backup power, fast Wi-Fi, and 24/7 host support.
            Starting from <strong className="text-indigo-300">₦35,000 per night</strong>.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <Link
              to="/apartments"
              className="px-6 py-3.5 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition-colors text-sm"
            >
              Check Availability
            </Link>
            <Link
              to="/apartments"
              className="px-6 py-3.5 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors text-sm"
            >
              View Apartments
            </Link>
          </div>
          <p className="text-stone-400 text-xs mt-2">{pricingNote}</p>
        </div>
      </section>

      {/* Why stay with us */}
      <section className="max-w-6xl mx-auto px-4 py-16" aria-labelledby="why-heading">
        <FadeIn>
          <h2 id="why-heading" className="font-display text-3xl font-bold text-slate-800 text-center mb-10">
            Why Stay With Us
          </h2>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyItems.map((item, i) => (
            <FadeIn key={item.title} delay={i * 80}>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col gap-3 h-full">
                <span className="text-indigo-500">{item.icon}</span>
                <h3 className="font-semibold text-slate-800">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Featured apartments */}
      <section className="bg-slate-100 py-16" aria-labelledby="featured-heading">
        <div className="max-w-6xl mx-auto px-4">
          <FadeIn>
            <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
              <h2 id="featured-heading" className="font-display text-3xl font-bold text-slate-800">
                Featured Apartments
              </h2>
              <Link to="/apartments" className="text-indigo-500 font-semibold text-sm hover:underline">
                View all →
              </Link>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {apartments.slice(0, 3).map((apt, i) => (
              <FadeIn key={apt.id} delay={i * 80}>
                <ApartmentCard apt={apt} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How booking works */}
      <section className="max-w-6xl mx-auto px-4 py-16" aria-labelledby="how-heading">
        <FadeIn>
          <h2 id="how-heading" className="font-display text-3xl font-bold text-slate-800 text-center mb-12">
            How Booking Works
          </h2>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <FadeIn key={s.n} delay={i * 100}>
              <div className="flex flex-col gap-3 text-center items-center">
                <span className="w-14 h-14 rounded-full bg-indigo-500/10 border-2 border-indigo-400/30 flex items-center justify-center font-display text-xl font-bold text-indigo-500">
                  {s.n}
                </span>
                <h3 className="font-semibold text-slate-800">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Quick enquiry form */}
      <section className="bg-slate-800 py-16" aria-labelledby="enquiry-heading">
        <div className="max-w-xl mx-auto px-4">
          <FadeIn>
            <h2 id="enquiry-heading" className="font-display text-3xl font-bold text-white text-center mb-2">
              Check Availability
            </h2>
            <p className="text-slate-400 text-sm text-center mb-8">
              Fill in your details and we'll get back to you on WhatsApp.
            </p>
          </FadeIn>
          <div className="bg-white rounded-2xl p-6 shadow-xl">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Guest reviews placeholder */}
      <section className="max-w-3xl mx-auto px-4 py-16 text-center" aria-labelledby="reviews-heading">
        <FadeIn>
          <h2 id="reviews-heading" className="font-display text-3xl font-bold text-slate-800 mb-4">
            Guest Reviews
          </h2>
          <div className="bg-slate-100 border border-slate-200 rounded-2xl px-8 py-10 text-slate-500 text-sm leading-relaxed">
            <svg className="mx-auto mb-4 text-slate-300" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 14L12 13.45 7.77 16l1.12-4.81-3.73-3.23 4.92-.42L12 3l1.92 4.53 4.92.42-3.73 3.23L16.23 16z"/>
            </svg>
            <p className="font-medium text-slate-600 mb-1">Real guest reviews will appear here.</p>
            <p>We are a new property and will display verified reviews from guests once we have collected them.</p>
          </div>
        </FadeIn>
      </section>

      <FAQ />
    </>
  );
}
