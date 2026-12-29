"use client";

import { useState } from "react";
import { BatteryFull, CalendarCheck, Check, Dumbbell, Signal, Wifi } from "lucide-react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const times = ["8:00 AM", "10:30 AM", "4:00 PM", "6:30 PM"];
const choice = "min-h-11 rounded-xl border border-white/10 text-sm text-foreground hover:border-violet-bright aria-pressed:border-violet-bright aria-pressed:bg-violet/20 aria-pressed:text-white";

/** Entirely local sample flow. No contact details or real reservations. */
export function BookingDemo() {
  const [day, setDay] = useState(1);
  const [time, setTime] = useState(times[1]);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="relative isolate text-center">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse,#6932ce45,transparent_70%)]" />
      <p className="vn-eyebrow mb-5">Try a booking demo</p>
      <div className="mx-auto max-w-[318px] rounded-[2.75rem] border border-white/30 bg-linear-to-br from-[#464454] via-[#171625] to-[#3e3e52] p-1.5 text-left shadow-2xl">
        <div className="flex min-h-[520px] flex-col rounded-[2.35rem] border-[5px] border-black bg-[#10101b] px-4 sm:px-5">
          <div aria-hidden className="flex items-center justify-between py-3 text-xs font-semibold text-white">
            9:41
            <span className="ml-6 h-5 w-20 rounded-full bg-black" />
            <span className="flex items-center gap-1">
              <Signal size={13} /><Wifi size={13} /><BatteryFull size={15} />
            </span>
          </div>
          <div className="relative my-4 overflow-hidden rounded-2xl bg-linear-to-br from-[#6950d7] via-[#45368f] to-[#2a2160] p-4 text-white">
            <Dumbbell aria-hidden className="absolute -top-3 -right-3 size-24 -rotate-12 text-white/15" />
            <p className="font-mono text-[.65rem] tracking-widest uppercase">Studio 01</p>
            <p className="mt-4 text-lg font-semibold tracking-tight">Strength training</p>
            <p className="text-xs text-violet-100">45 min · All levels</p>
          </div>
          <div role="status" className="text-center">
            {confirmed && (
              <div className="py-9">
                <CalendarCheck aria-hidden className="mx-auto mb-4 size-12 text-success" />
                <p className="text-lg font-semibold text-heading">Demo booking confirmed</p>
                <p className="mt-2 text-sm text-foreground">{days[day]}, {14 + day} Jun · {time}</p>
                <p className="mt-2 text-xs text-muted">This is a sample reservation.</p>
              </div>
            )}
          </div>
          {!confirmed && (
            <>
              <fieldset className="mb-5">
                <legend className="mb-2 text-sm font-medium text-heading">Choose a day in June</legend>
                <div className="grid grid-cols-5 gap-1">
                  {days.map((label, index) => (
                    <button type="button" className={`${choice} py-2`} key={label}
                      aria-pressed={day === index} onClick={() => setDay(index)}>
                      <span className="block text-[.66rem]">{label}</span>
                      {14 + index}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="mb-6">
                <legend className="mb-2 text-sm font-medium text-heading">Choose a time</legend>
                <div className="grid grid-cols-2 gap-2">
                  {times.map((label) => (
                    <button type="button" className={choice} key={label}
                      aria-pressed={time === label} onClick={() => setTime(label)}>
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </>
          )}
          <button
            type="button"
            className="mt-auto flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[image:var(--vn-grad-brand)] text-sm font-medium text-white hover:brightness-110"
            onClick={() => setConfirmed(!confirmed)}
          >
            {!confirmed && <Check size={16} aria-hidden />}
            {confirmed ? "Try another time" : "Confirm demo booking"}
          </button>
          <span aria-hidden className="mx-auto mt-5 mb-2 h-1 w-20 rounded-full bg-white/60" />
        </div>
      </div>
    </div>
  );
}
