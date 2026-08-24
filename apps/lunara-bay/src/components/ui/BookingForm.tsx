"use client";

import { useState, useId, useMemo } from "react";
import { Calendar, Users, BedDouble, ArrowRight } from "lucide-react";

function toDateString(date: Date) {
  return date.toISOString().split("T")[0];
}

export default function BookingForm() {
  const today = useMemo(() => toDateString(new Date()), []);

  const [checkin, setCheckin] = useState(() => toDateString(new Date()));
  const [checkout, setCheckout] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toDateString(d);
  });
  const [guests, setGuests] = useState("2");
  const [rooms, setRooms] = useState("1");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const checkinId = useId();
  const checkoutId = useId();
  const guestsId = useId();
  const roomsId = useId();
  const errorId = useId();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (checkout <= checkin) {
      setError("Check-out date must be after check-in date.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-6 gap-4">
        <div className="w-12 h-12 rounded-full bg-[#28C978]/20 flex items-center justify-center">
          <ArrowRight size={22} className="text-[#28C978]" />
        </div>
        <p className="text-white font-semibold text-base">Dates received.</p>
        <p className="text-white/60 text-sm leading-relaxed max-w-xs">
          Connect your booking provider to return live availability and pricing for your selected dates.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-[#28C978] text-sm underline underline-offset-2 hover:text-[#1fa862] transition-colors"
        >
          Start a new search
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      {/* Check-in */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor={checkinId} className="text-white/70 text-xs font-medium tracking-wide uppercase flex items-center gap-1.5">
          <Calendar size={12} aria-hidden="true" />
          Check-in
        </label>
        <input
          id={checkinId}
          type="date"
          value={checkin}
          min={today}
          onChange={(e) => {
            setCheckin(e.target.value);
            if (checkout <= e.target.value) {
              const next = new Date(new Date(e.target.value).getTime() + 86400000);
              setCheckout(toDateString(next));
            }
            setError("");
          }}
          className="w-full bg-white/10 border border-white/20 focus:border-[#28C978] focus:ring-1 focus:ring-[#28C978] rounded-xl px-4 py-2.5 text-white text-sm outline-none transition-all duration-150 [color-scheme:dark]"
          required
        />
      </div>

      {/* Check-out */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor={checkoutId} className="text-white/70 text-xs font-medium tracking-wide uppercase flex items-center gap-1.5">
          <Calendar size={12} aria-hidden="true" />
          Check-out
        </label>
        <input
          id={checkoutId}
          type="date"
          value={checkout}
          min={checkin || today}
          onChange={(e) => {
            setCheckout(e.target.value);
            setError("");
          }}
          aria-describedby={error ? errorId : undefined}
          className="w-full bg-white/10 border border-white/20 focus:border-[#28C978] focus:ring-1 focus:ring-[#28C978] rounded-xl px-4 py-2.5 text-white text-sm outline-none transition-all duration-150 [color-scheme:dark]"
          required
        />
        {error && (
          <p id={errorId} role="alert" className="text-red-400 text-xs mt-0.5">
            {error}
          </p>
        )}
      </div>

      {/* Guests + Rooms */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={guestsId} className="text-white/70 text-xs font-medium tracking-wide uppercase flex items-center gap-1.5">
            <Users size={12} aria-hidden="true" />
            Guests
          </label>
          <select
            id={guestsId}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full bg-white/10 border border-white/20 focus:border-[#28C978] focus:ring-1 focus:ring-[#28C978] rounded-xl px-4 py-2.5 text-white text-sm outline-none transition-all duration-150 [color-scheme:dark] cursor-pointer"
          >
            {[1,2,3,4,5,6].map((n) => (
              <option key={n} value={String(n)} className="bg-[#23384D]">
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={roomsId} className="text-white/70 text-xs font-medium tracking-wide uppercase flex items-center gap-1.5">
            <BedDouble size={12} aria-hidden="true" />
            Rooms
          </label>
          <select
            id={roomsId}
            value={rooms}
            onChange={(e) => setRooms(e.target.value)}
            className="w-full bg-white/10 border border-white/20 focus:border-[#28C978] focus:ring-1 focus:ring-[#28C978] rounded-xl px-4 py-2.5 text-white text-sm outline-none transition-all duration-150 [color-scheme:dark] cursor-pointer"
          >
            {[1,2,3,4].map((n) => (
              <option key={n} value={String(n)} className="bg-[#23384D]">
                {n} {n === 1 ? "room" : "rooms"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-[#28C978] hover:bg-[#1fa862] text-[#17212B] font-bold py-3.5 px-6 rounded-xl transition-colors duration-200 text-sm mt-1"
      >
        Check availability
      </button>
    </form>
  );
}
