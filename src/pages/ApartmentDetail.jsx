import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { apartments } from "../data";
import ApartmentImage from "../components/ApartmentImage";
import BookingForm from "../components/BookingForm";
import FadeIn from "../components/FadeIn";

function fmt(n) { return "₦" + n.toLocaleString("en-NG"); }

export default function ApartmentDetail() {
  const { slug } = useParams();
  const apt = apartments.find((a) => a.slug === slug);
  const [activeImg, setActiveImg] = useState(0);

  if (!apt) return <Navigate to="/apartments" replace />;

  return (
    <>
      <Helmet>
        <title>{apt.name} — Palm Court Shortlets Abuja</title>
        <meta name="description" content={apt.summary} />
        <meta property="og:title" content={`${apt.name} — Palm Court Shortlets`} />
        <meta property="og:description" content={apt.summary} />
        <meta property="og:image" content={apt.images[0].src} />
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-1">
          <Link to="/" className="hover:text-indigo-500 transition-colors">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/apartments" className="hover:text-indigo-500 transition-colors">Apartments</Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-600">{apt.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left column */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            {/* Image gallery */}
            <div className="flex flex-col gap-3">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-slate-200">
                <ApartmentImage
                  src={apt.images[activeImg].src}
                  alt={apt.images[activeImg].alt}
                  className="w-full h-full"
                  width={900}
                  height={600}
                />
              </div>
              <div className="flex gap-3">
                {apt.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    aria-label={`View image ${i + 1}: ${img.alt}`}
                    className={`rounded-xl overflow-hidden flex-1 aspect-[4/3] border-2 transition-all ${
                      activeImg === i ? "border-indigo-500" : "border-transparent opacity-60 hover:opacity-90"
                    }`}
                  >
                    <ApartmentImage src={img.src} alt={img.alt} className="w-full h-full" width={300} height={200} />
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <FadeIn>
              <div>
                <h1 className="font-display text-3xl font-bold text-slate-800 mb-1">{apt.name}</h1>
                <div className="flex flex-wrap gap-4 text-slate-500 text-sm mb-4">
                  <span>{apt.bedrooms === 0 ? "Studio" : `${apt.bedrooms} Bedroom${apt.bedrooms > 1 ? "s" : ""}`}</span>
                  <span>{apt.bathrooms} Bathroom{apt.bathrooms > 1 ? "s" : ""}</span>
                  <span>{apt.size}</span>
                  <span>Up to {apt.maxGuests} guests</span>
                </div>
                <p className="text-slate-600 leading-relaxed">{apt.description}</p>
              </div>
            </FadeIn>

            {/* Amenities */}
            <FadeIn>
              <div>
                <h2 className="font-display text-xl font-semibold text-slate-800 mb-4">Amenities</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {apt.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-2 text-slate-600 text-sm">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* House rules */}
            <FadeIn>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                <h2 className="font-display text-xl font-semibold text-slate-800 mb-4">House Rules</h2>
                <ul className="flex flex-col gap-2">
                  {apt.houseRules.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-slate-600 text-sm">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                      </svg>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          {/* Right column — sticky booking panel */}
          <div className="lg:col-span-2">
            <div className="sticky top-20 flex flex-col gap-4">
              {/* Price card */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="font-display text-3xl font-bold text-indigo-500">{fmt(apt.pricePerNight)}</span>
                  <span className="text-slate-400 text-sm">/ night</span>
                </div>
                <p className="text-slate-500 text-xs mb-3">
                  + {fmt(apt.cautionDeposit)} refundable caution deposit at check-in
                </p>
                <div className="flex flex-wrap gap-2">
                  {apt.tags.map((t) => (
                    <span key={t} className="px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">{t}</span>
                  ))}
                </div>
              </div>

              {/* Booking form */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <h2 className="font-display text-lg font-semibold text-slate-800 mb-4">Send an Enquiry</h2>
                <BookingForm preselectedSlug={apt.slug} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
