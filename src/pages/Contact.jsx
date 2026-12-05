import { Helmet } from "react-helmet-async";
import { landmarks } from "../data";
import { WHATSAPP_NUMBER, BUSINESS_PHONE, BUSINESS_EMAIL, BUSINESS_LOCATION, BUSINESS_NAME } from "../config";
import FadeIn from "../components/FadeIn";

export default function Contact() {
  const waMsg = encodeURIComponent(`Hi ${BUSINESS_NAME}, I'd like to enquire about availability.`);

  return (
    <>
      <Helmet>
        <title>Location & Contact — Palm Court Shortlets Abuja</title>
        <meta name="description" content="Palm Court Shortlets is located in Maitama, Abuja. Contact us by phone or WhatsApp to check availability." />
        <meta property="og:title" content="Location & Contact — Palm Court Shortlets" />
        <meta property="og:description" content="Find us in Maitama, Abuja. Call or WhatsApp to book." />
      </Helmet>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <FadeIn>
          <h1 className="font-display text-4xl font-bold text-slate-800 mb-2">Location & Contact</h1>
          <p className="text-slate-500 mb-10">We're in the heart of Maitama — one of Abuja's most prestigious and convenient neighbourhoods.</p>
        </FadeIn>

        <div className="max-w-2xl flex flex-col gap-8">
            {/* Area description */}
            <FadeIn>
              <div>
                <h2 className="font-display text-2xl font-semibold text-slate-800 mb-3">About the Area</h2>
                <p className="text-slate-600 leading-relaxed text-sm">
                  Maitama is Abuja's premier residential and diplomatic district, known for its wide, tree-lined streets, 
                  low traffic, and proximity to government offices, embassies, and top restaurants. Palm Court Shortlets 
                  sits within a quiet, gated estate — just minutes from major landmarks, shopping malls, and the city centre.
                </p>
                <p className="text-slate-600 leading-relaxed text-sm mt-3">
                  The neighbourhood is safe, well-lit, and easily accessible from the airport via the Nnamdi Azikiwe 
                  Expressway. Ride-hailing services (Bolt, Uber) are readily available.
                </p>
              </div>
            </FadeIn>

            {/* Nearby landmarks */}
            <FadeIn>
              <div>
                <h2 className="font-display text-2xl font-semibold text-slate-800 mb-4">Nearby Landmarks</h2>
                <ul className="flex flex-col gap-3">
                  {landmarks.map((lm) => (
                    <li key={lm.name} className="flex items-center justify-between gap-4 bg-white border border-slate-100 rounded-xl px-4 py-3 shadow-sm text-sm">
                      <span className="flex items-center gap-2 text-slate-700 font-medium">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" aria-hidden="true">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                        </svg>
                        {lm.name}
                      </span>
                      <span className="text-slate-400 shrink-0">{lm.distance}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Contact details */}
            <FadeIn>
              <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                <h2 className="font-display text-2xl font-semibold text-slate-800">Get in Touch</h2>
                <div className="flex flex-col gap-3 text-sm">
                  <a
                    href={`tel:${BUSINESS_PHONE.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 text-slate-700 hover:text-indigo-500 transition-colors"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    {BUSINESS_PHONE}
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-700 hover:text-[#25D366] transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    WhatsApp Us
                  </a>
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="flex items-center gap-3 text-slate-700 hover:text-indigo-500 transition-colors"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                    {BUSINESS_EMAIL}
                  </a>
                  <p className="flex items-start gap-3 text-slate-600">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    {BUSINESS_LOCATION}
                  </p>
                </div>
              </div>
            </FadeIn>
        </div>
      </div>
    </>
  );
}
