import { useState } from "react";
import { apartments } from "../data";
import { WHATSAPP_NUMBER } from "../config";

function fmt(n) { return "₦" + n.toLocaleString("en-NG"); }

export default function BookingForm({ preselectedSlug = "" }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    apartment: preselectedSlug || "",
    checkIn: "",
    checkOut: "",
    guests: "",
  });
  const [errors, setErrors] = useState({});

  const selectedApt = apartments.find((a) => a.slug === form.apartment);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.phone.trim()) e.phone = "Please enter your phone number.";
    if (!form.apartment) e.apartment = "Please select an apartment.";
    if (!form.checkIn) e.checkIn = "Please select a check-in date.";
    if (!form.checkOut) e.checkOut = "Please select a check-out date.";
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn)
      e.checkOut = "Check-out must be after check-in.";
    if (!form.guests) e.guests = "Please enter the number of guests.";
    if (form.guests && selectedApt && Number(form.guests) > selectedApt.maxGuests)
      e.guests = `This apartment allows a maximum of ${selectedApt.maxGuests} guests.`;
    if (form.guests && Number(form.guests) < 1)
      e.guests = "At least 1 guest is required.";
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    const aptName = selectedApt?.name || form.apartment;
    const msg = encodeURIComponent(
      `Hi, I'd like to check availability for the ${aptName} from ${form.checkIn} to ${form.checkOut} for ${form.guests} guest(s). My name is ${form.name} and my phone number is ${form.phone}.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener,noreferrer");
  }

  const fieldClass = (name) =>
    `w-full px-4 py-3 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
      errors[name] ? "border-red-400" : "border-stone-200"
    }`;

  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <p className="text-xs text-slate-500 bg-indigo-50 border border-indigo-200 rounded-lg px-3 py-2">
        <strong>Note:</strong> This is an enquiry. Your booking is not confirmed until the host confirms availability.
      </p>

      {/* Name */}
      <div>
        <label htmlFor="bf-name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
        <input id="bf-name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} className={fieldClass("name")} placeholder="Ada Okonkwo" />
        {errors.name && <p role="alert" className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="bf-phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
        <input id="bf-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} className={fieldClass("phone")} placeholder="+234 801 234 5678" />
        {errors.phone && <p role="alert" className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>

      {/* Apartment */}
      <div>
        <label htmlFor="bf-apartment" className="block text-sm font-medium text-slate-700 mb-1">Apartment</label>
        <select id="bf-apartment" name="apartment" value={form.apartment} onChange={handleChange} className={fieldClass("apartment")}>
          <option value="">Select an apartment…</option>
          {apartments.map((a) => (
            <option key={a.slug} value={a.slug}>
              {a.name} — {fmt(a.pricePerNight)}/night
            </option>
          ))}
        </select>
        {errors.apartment && <p role="alert" className="text-red-500 text-xs mt-1">{errors.apartment}</p>}
        {selectedApt && (
          <p className="text-xs text-slate-400 mt-1">
            Max {selectedApt.maxGuests} guests · Caution deposit: {fmt(selectedApt.cautionDeposit)} (refundable)
          </p>
        )}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bf-checkin" className="block text-sm font-medium text-slate-700 mb-1">Check-in Date</label>
          <input id="bf-checkin" name="checkIn" type="date" min={today} value={form.checkIn} onChange={handleChange} className={fieldClass("checkIn")} />
          {errors.checkIn && <p role="alert" className="text-red-500 text-xs mt-1">{errors.checkIn}</p>}
        </div>
        <div>
          <label htmlFor="bf-checkout" className="block text-sm font-medium text-slate-700 mb-1">Check-out Date</label>
          <input id="bf-checkout" name="checkOut" type="date" min={form.checkIn || today} value={form.checkOut} onChange={handleChange} className={fieldClass("checkOut")} />
          {errors.checkOut && <p role="alert" className="text-red-500 text-xs mt-1">{errors.checkOut}</p>}
        </div>
      </div>

      {/* Guests */}
      <div>
        <label htmlFor="bf-guests" className="block text-sm font-medium text-slate-700 mb-1">Number of Guests</label>
        <input id="bf-guests" name="guests" type="number" min="1" max={selectedApt?.maxGuests || 10} value={form.guests} onChange={handleChange} className={fieldClass("guests")} placeholder="2" />
        {errors.guests && <p role="alert" className="text-red-500 text-xs mt-1">{errors.guests}</p>}
      </div>

      <button
        type="submit"
        className="mt-2 py-3.5 rounded-xl bg-indigo-500 text-white font-semibold text-sm hover:bg-indigo-600 transition-colors flex items-center justify-center gap-2"
      >
        <svg viewBox="0 0 24 24" fill="white" width="18" height="18" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Send Enquiry via WhatsApp
      </button>
    </form>
  );
}
