import { Helmet } from "react-helmet-async";
import { apartments, pricingNote } from "../data";
import ApartmentCard from "../components/ApartmentCard";
import FadeIn from "../components/FadeIn";

export default function Apartments() {
  return (
    <>
      <Helmet>
        <title>Apartments — Palm Court Shortlets Abuja</title>
        <meta name="description" content="Browse our studio, 1-bedroom, 2-bedroom and penthouse shortlet apartments in Maitama, Abuja. Prices from ₦35,000/night." />
        <meta property="og:title" content="Apartments — Palm Court Shortlets" />
        <meta property="og:description" content="Studio to penthouse shortlets in Abuja from ₦35,000/night." />
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <FadeIn>
          <h1 className="font-display text-4xl font-bold text-slate-800 mb-2">Our Apartments</h1>
          <p className="text-slate-500 text-sm mb-1">{pricingNote}</p>
          <p className="text-slate-400 text-xs mb-10">
            All apartments include backup power, fast Wi-Fi, and secure parking.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
          {apartments.map((apt, i) => (
            <FadeIn key={apt.id} delay={i * 80}>
              <ApartmentCard apt={apt} />
            </FadeIn>
          ))}
        </div>
      </div>
    </>
  );
}
