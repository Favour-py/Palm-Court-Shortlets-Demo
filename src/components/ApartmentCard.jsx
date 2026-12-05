import { Link } from "react-router-dom";
import ApartmentImage from "./ApartmentImage";

function fmt(n) {
  return "₦" + n.toLocaleString("en-NG");
}

export default function ApartmentCard({ apt }) {
  return (
    <article className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <div className="relative h-52 overflow-hidden">
        <ApartmentImage
          src={apt.images[0].src}
          alt={apt.images[0].alt}
          className="w-full h-full transition-transform duration-300 hover:scale-105"
          width={600}
          height={400}
        />
      </div>
      <div className="p-5 flex flex-col flex-1 gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-slate-800 leading-snug">{apt.name}</h3>
          <div className="text-right shrink-0">
            <p className="text-indigo-500 font-bold text-base">{fmt(apt.pricePerNight)}</p>
            <p className="text-slate-400 text-xs">per night</p>
          </div>
        </div>
        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">{apt.summary}</p>
        <div className="flex items-center gap-3 text-slate-500 text-xs">
          <span className="flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Up to {apt.maxGuests} guests
          </span>
          <span className="flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            {apt.bedrooms === 0 ? "Studio" : `${apt.bedrooms} bed`}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 mt-auto pt-1">
          {apt.tags.map((tag) => (
            <span key={tag} className="px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
        <Link
          to={`/apartments/${apt.slug}`}
          className="mt-2 block text-center py-2.5 rounded-xl bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-600 transition-colors"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
