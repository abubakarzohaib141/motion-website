
"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  LockKeyhole,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

type BookingData = {
  service: string;
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  startDateTime: string;
  endDateTime: string;
};

type AvailableSlot = {
  start: string;
  end: string;
  label: string;
};

type AvailabilityResponse = {
  availableSlots?: unknown;
  slots?: unknown;
  data?: {
    availableSlots?: unknown;
    slots?: unknown;
  };
  message?: string;
};

const initialForm: BookingData = {
  service: "",
  fullName: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  startDateTime: "",
  endDateTime: "",
};

const services = [
  "Sports Injury Rehabilitation",
  "Back & Neck Pain",
  "Post-Surgery Rehabilitation",
  "Sports Physiotherapy",
  "Joint & Mobility Care",
  "Strength & Movement",
];

const questions = [
  "What brings you to MOTION?",
  "What should we call you?",
  "Where can we reach you?",
  "What's your phone number?",
  "When would you like to visit?",
  "What time works best?",
];

const inputClass =
  "w-full border-0 border-b border-[#D6D9D0] bg-transparent px-0 py-5 text-lg text-[#183D32] outline-none transition-all duration-300 placeholder:text-[#A4AAA0] focus:border-[#183D32] sm:text-xl";

const optionClass =
  "group flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#E0E3DA] bg-white px-5 py-4 text-left text-sm font-medium text-[#183D32] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#183D32] hover:bg-[#F3F6EE] hover:shadow-[0_8px_24px_rgba(24,61,50,0.06)] sm:px-7 sm:py-5";

function getToday(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((part) => part.type === "year")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const day = parts.find((part) => part.type === "day")?.value ?? "";

  return `${year}-${month}-${day}`;
}

function formatSlotLabel(start: string): string {
  const date = new Date(start);

  if (Number.isNaN(date.getTime())) {
    return start;
  }

  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Karachi",
  }).format(date);
}

function parseAvailableSlots(
  payload: AvailabilityResponse,
): AvailableSlot[] {
  const rawSlots =
    payload.availableSlots ??
    payload.slots ??
    payload.data?.availableSlots ??
    payload.data?.slots;

  if (!Array.isArray(rawSlots)) {
    return [];
  }

  return rawSlots
    .map((item): AvailableSlot | null => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const slot = item as Record<string, unknown>;

      const start =
        typeof slot.start === "string"
          ? slot.start
          : typeof slot.value === "string"
            ? slot.value
            : typeof slot.time === "string"
              ? slot.time
              : "";

      const end = typeof slot.end === "string" ? slot.end : "";

      if (!start || Number.isNaN(new Date(start).getTime())) {
        return null;
      }

      return {
        start,
        end,
        label:
          typeof slot.label === "string" && slot.label.trim()
            ? slot.label
            : formatSlotLabel(start),
      };
    })
    .filter((slot): slot is AvailableSlot => slot !== null);
}

function CustomDatePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (date: string) => void;
}) {
  const [visibleMonth, setVisibleMonth] = useState(() => {
    if (value) {
      const [year, month] = value.split("-").map(Number);
      return new Date(year, month - 1, 1);
    }

    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const today = new Date(`${getToday()}T00:00:00`);
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startingOffset = (firstDay + 6) % 7;

  const days: Array<number | null> = [
    ...Array(startingOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  const selectedDate = value ? new Date(`${value}T12:00:00`) : null;

  function formatDate(day: number): string {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(
      day,
    ).padStart(2, "0")}`;
  }

  const previousMonthDate = new Date(year, month - 1, 1);

  const canGoBack =
    previousMonthDate.getFullYear() > today.getFullYear() ||
    (previousMonthDate.getFullYear() === today.getFullYear() &&
      previousMonthDate.getMonth() >= today.getMonth());

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-[#E2E5DC] bg-white p-5 shadow-[0_15px_50px_rgba(24,61,50,0.06)] sm:p-8">
      <div className="mb-7 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0E6] text-[#183D32]">
            <CalendarDays size={21} />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#899184]">
              Choose your date
            </p>

            <p className="mt-1 text-sm font-semibold text-[#183D32]">
              {selectedDate
                ? selectedDate.toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "No date selected"}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setVisibleMonth(new Date(year, month - 1, 1))
            }
            disabled={!canGoBack}
            aria-label="Previous month"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E5DC] text-[#183D32] transition-all hover:bg-[#EAF0E6] disabled:cursor-not-allowed disabled:opacity-25"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            onClick={() =>
              setVisibleMonth(new Date(year, month + 1, 1))
            }
            aria-label="Next month"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E5DC] text-[#183D32] transition-all hover:bg-[#EAF0E6]"
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>

      <div className="mb-5 flex items-center justify-center">
        <h3 className="text-lg font-semibold tracking-tight text-[#183D32]">
          {visibleMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </h3>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
          <div
            key={`${day}-${index}`}
            className="flex h-10 items-center justify-center text-xs font-bold text-[#A0A69A]"
          >
            {day}
          </div>
        ))}

        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} />;
          }

          const dateString = formatDate(day);
          const currentDate = new Date(`${dateString}T00:00:00`);
          const isPast = currentDate < today;
          const isSelected = value === dateString;
          const isToday = dateString === getToday();

          return (
            <button
              key={dateString}
              type="button"
              disabled={isPast}
              onClick={() => onChange(dateString)}
              className={`relative flex aspect-square min-h-10 cursor-pointer items-center justify-center rounded-xl text-sm font-medium transition-all duration-200 sm:min-h-12 ${
                isSelected
                  ? "bg-[#183D32] text-white shadow-md"
                  : isPast
                    ? "cursor-not-allowed text-[#D5D8D0]"
                    : "text-[#183D32] hover:bg-[#EAF0E6]"
              }`}
            >
              {day}

              {isToday && !isSelected && (
                <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-[#9DBA67]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-[#EEF0E9] pt-5">
        <span className="text-[10px] text-[#899184]">
          Past dates are unavailable
        </span>

        <button
          type="button"
          onClick={() => onChange("")}
          className="cursor-pointer text-[10px] font-bold uppercase tracking-wider text-[#718071] transition-colors hover:text-[#183D32]"
        >
          Clear date
        </button>
      </div>
    </div>
  );
}

export default function BookingPage() {
  const [form, setForm] = useState<BookingData>(initialForm);
  const [step, setStep] = useState(0);
  const [isReview, setIsReview] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [error, setError] = useState("");

  const [submission, setSubmission] = useState<
    "idle" | "loading" | "success" | "error" | "not-connected"
  >("idle");

  const [availableSlots, setAvailableSlots] = useState<AvailableSlot[]>([]);

  const [availabilityStatus, setAvailabilityStatus] = useState<
    "idle" | "loading" | "success" | "empty" | "error" | "not-configured"
  >("idle");

  const [availabilityError, setAvailabilityError] = useState("");

  const totalSteps = 6;
  const progress = isReview ? 100 : ((step + 1) / totalSteps) * 100;

  // Load real appointment slots from n8n when the selected date changes.
  useEffect(() => {
    if (!form.date) {
      setAvailableSlots([]);
      setAvailabilityStatus("idle");
      setAvailabilityError("");
      return;
    }

    const webhookUrl: string =
      process.env.NEXT_PUBLIC_N8N_AVAILABILITY_WEBHOOK ?? "";

    if (!webhookUrl) {
      setAvailableSlots([]);
      setAvailabilityStatus("not-configured");
      setAvailabilityError(
        "The availability webhook has not been configured.",
      );
      return;
    }

    const controller = new AbortController();

    async function fetchAvailability() {
      try {
        setAvailabilityStatus("loading");
        setAvailabilityError("");
        setAvailableSlots([]);

        const response = await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            date: form.date,
            timeZone: "Asia/Karachi",
            source: "MOTION Physio Website",
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Availability request failed (${response.status}).`,
          );
        }

        const payload =
          (await response.json()) as AvailabilityResponse;

        const slots = parseAvailableSlots(payload);

        if (controller.signal.aborted) return;

        setAvailableSlots(slots);
        setAvailabilityStatus(slots.length > 0 ? "success" : "empty");
      } catch (fetchError) {
        if (controller.signal.aborted) return;

        setAvailableSlots([]);
        setAvailabilityStatus("error");
        setAvailabilityError(
          fetchError instanceof Error
            ? fetchError.message
            : "Unable to load available appointment times.",
        );
      }
    }

    void fetchAvailability();

    return () => controller.abort();
  }, [form.date]);

  function updateForm(field: keyof BookingData, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setError("");
    setSubmission("idle");
  }

  function handleDateChange(date: string) {
    setForm((current) => ({
      ...current,
      date,
      time: "",
      startDateTime: "",
      endDateTime: "",
    }));

    setAvailableSlots([]);
    setAvailabilityStatus(date ? "loading" : "idle");
    setAvailabilityError("");
    setError("");
  }

  function transitionTo(callback: () => void) {
    setIsVisible(false);

    window.setTimeout(() => {
      callback();
      setError("");

      window.setTimeout(() => setIsVisible(true), 50);
    }, 220);
  }

  function validateBooking(): string {
    if (!form.service) return "Please select a treatment.";

    if (!form.fullName.trim()) {
      return "Please enter your full name.";
    }

    if (!form.email.trim()) {
      return "Please enter your email address.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }

    const phoneDigits = form.phone.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      return "Please enter a valid phone number.";
    }

    if (!form.date || form.date < getToday()) {
      return "Please select a valid appointment date.";
    }

    if (!form.time || !form.startDateTime || !form.endDateTime) {
      return "Please select an available appointment time.";
    }

    return "";
  }

  function nextStep() {
    if (step === 1 && !form.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (step === 2) {
      if (!form.email.trim()) {
        setError("Please enter your email address.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        setError("Please enter a valid email address.");
        return;
      }
    }

    if (step === 3) {
      const digits = form.phone.replace(/\D/g, "");

      if (digits.length < 7 || digits.length > 15) {
        setError("Please enter a valid phone number.");
        return;
      }
    }

    if (step === 4) {
      if (!form.date || form.date < getToday()) {
        setError("Please select a valid appointment date.");
        return;
      }
    }

    if (step === 5) {
      if (!form.time || !form.startDateTime) {
        setError("Please select an available appointment time.");
        return;
      }

      transitionTo(() => setIsReview(true));
      return;
    }

    transitionTo(() => setStep((current) => current + 1));
  }

  function previousStep() {
    if (isReview) {
      transitionTo(() => setIsReview(false));
      return;
    }

    if (step === 0) {
      window.location.href = "/";
      return;
    }

    transitionTo(() => setStep((current) => current - 1));
  }

  function chooseService(service: string) {
    updateForm("service", service);
    transitionTo(() => setStep(1));
  }

  function chooseTime(slot: AvailableSlot) {
    setForm((current) => ({
      ...current,
      time: slot.label,
      startDateTime: slot.start,
      endDateTime: slot.end,
    }));

    setError("");
    transitionTo(() => setIsReview(true));
  }

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateBooking();

    if (validationError) {
      setError(validationError);
      setIsReview(false);

      if (!form.service) setStep(0);
      else if (!form.fullName.trim()) setStep(1);
      else if (!form.email.trim()) setStep(2);
      else if (
        form.phone.replace(/\D/g, "").length < 7 ||
        form.phone.replace(/\D/g, "").length > 15
      ) {
        setStep(3);
      } else if (!form.date || form.date < getToday()) {
        setStep(4);
      } else if (!form.time || !form.startDateTime) {
        setStep(5);
      }

      return;
    }

    const webhookUrl: string =
      process.env.NEXT_PUBLIC_N8N_BOOKING_WEBHOOK ?? "";

    if (!webhookUrl) {
      setSubmission("not-connected");
      return;
    }

    try {
      setSubmission("loading");
      setError("");

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          message: "",
          source: "MOTION Physio Website",
          submittedAt: new Date().toISOString(),
          timeZone: "Asia/Karachi",
        }),
      });

      if (!response.ok) {
        throw new Error(`Booking request failed (${response.status}).`);
      }

      setSubmission("success");
    } catch (submitError) {
      console.error("Booking submission error:", submitError);
      setSubmission("error");
    }
  }

  function renderQuestion() {
    switch (step) {
      case 0:
        return (
          <div className="grid gap-3">
            {services.map((service, index) => (
              <button
                key={service}
                type="button"
                onClick={() => chooseService(service)}
                style={{ animationDelay: `${index * 65}ms` }}
                className={`${optionClass} animate-[bookingOptionIn_450ms_ease-out_both]`}
              >
                <span>{service}</span>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-[#A1A99B] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#183D32]"
                />
              </button>
            ))}
          </div>
        );

      case 1:
        return (
          <input
            autoFocus
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={(event) =>
              updateForm("fullName", event.target.value)
            }
            className={inputClass}
          />
        );

      case 2:
        return (
          <input
            autoFocus
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) =>
              updateForm("email", event.target.value)
            }
            className={inputClass}
          />
        );

      case 3:
        return (
          <input
            autoFocus
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            placeholder="+92 300 1234567"
            value={form.phone}
            onChange={(event) => {
              let value = event.target.value.replace(/[^\d+\s()-]/g, "");
              value = value.replace(/\+/g, "");

              if (event.target.value.startsWith("+")) {
                value = `+${value}`;
              }

              if (value.replace(/\D/g, "").length > 15) return;

              updateForm("phone", value);
            }}
            className={inputClass}
          />
        );

      case 4:
        return (
          <CustomDatePicker
            value={form.date}
            onChange={handleDateChange}
          />
        );

      case 5:
        return (
          <div className="space-y-5">
            <div className="rounded-xl border border-[#E2E5DC] bg-white px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#899184]">
                    Selected date
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#183D32]">
                    {form.date}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => transitionTo(() => setStep(4))}
                  className="text-xs font-semibold text-[#718071] underline"
                >
                  Change date
                </button>
              </div>
            </div>

            {availabilityStatus === "loading" && (
              <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-[#E2E5DC] bg-white px-5 py-12 text-center">
                <LoaderCircle
                  size={28}
                  className="animate-spin text-[#183D32]"
                />
                <p className="text-sm font-medium text-[#183D32]">
                  Checking available appointment times...
                </p>
                <p className="text-xs text-[#899184]">
                  Checking the clinic calendar.
                </p>
              </div>
            )}

            {availabilityStatus === "not-configured" && (
              <div className="rounded-xl border border-[#E7DDBF] bg-[#FBF6E8] p-5 text-center">
                <p className="text-sm font-semibold text-[#78653A]">
                  Availability system not connected
                </p>
                <p className="mt-2 text-xs leading-6 text-[#78653A]">
                  Add NEXT_PUBLIC_N8N_AVAILABILITY_WEBHOOK to your
                  .env.local file.
                </p>
              </div>
            )}

            {availabilityStatus === "error" && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center">
                <p className="text-sm font-semibold text-red-700">
                  Could not load appointment times
                </p>

                <p className="mt-2 text-xs leading-6 text-red-600">
                  {availabilityError}
                </p>

                <button
                  type="button"
                  onClick={() => handleDateChange(form.date)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-700 underline"
                >
                  <RefreshCw size={13} />
                  Try again
                </button>
              </div>
            )}

            {availabilityStatus === "empty" && (
              <div className="rounded-xl border border-[#E2E5DC] bg-white p-7 text-center">
                <Clock3 size={26} className="mx-auto text-[#899184]" />

                <p className="mt-4 text-sm font-semibold text-[#183D32]">
                  No available times
                </p>

                <p className="mt-2 text-xs leading-6 text-[#899184]">
                  There are no available appointments for this date.
                  Please select another date.
                </p>
              </div>
            )}

            {availabilityStatus === "success" && (
              <div>
                <div className="mb-5">
                  <p className="text-center text-sm font-semibold text-[#183D32]">
                    Select an available time
                  </p>
                  <p className="mt-1 text-center text-xs text-[#899184]">
                    All times are shown in Pakistan Standard Time.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {availableSlots.map((slot) => {
                    const selected =
                      form.startDateTime === slot.start;

                    return (
                      <button
                        key={slot.start}
                        type="button"
                        onClick={() => chooseTime(slot)}
                        aria-pressed={selected}
                        className={`flex min-h-24 cursor-pointer flex-col items-start justify-between rounded-xl border p-5 text-left transition-all duration-300 ${
                          selected
                            ? "border-[#183D32] bg-[#183D32] text-white shadow-md"
                            : "border-[#E0E3DA] bg-white text-[#183D32] hover:-translate-y-1 hover:border-[#183D32] hover:bg-[#F3F6EE]"
                        }`}
                      >
                        <Clock3
                          size={20}
                          className={
                            selected ? "text-[#CBED52]" : "text-[#718071]"
                          }
                        />

                        <span className="text-sm font-semibold">
                          {slot.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {availabilityStatus === "idle" && (
              <div className="rounded-xl border border-[#E2E5DC] bg-white p-7 text-center">
                <p className="text-sm text-[#899184]">
                  Select a date to see available appointment times.
                </p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  }

  if (submission === "success") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F4F4EC] px-6">
        <div className="w-full max-w-2xl animate-[bookingFadeIn_600ms_ease-out_both] text-center">
          <div className="mx-auto mb-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#E5EEDB] text-[#183D32]">
            <CheckCircle2 size={40} strokeWidth={1.5} />
          </div>

          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-[#718071]">
            Request received
          </p>

          <h1 className="text-4xl font-semibold leading-tight tracking-[-0.055em] text-[#183D32] sm:text-6xl">
            Thank you,{" "}
            <em className="font-normal text-[#8A9A82]">
              {form.fullName.split(" ")[0]}.
            </em>
          </h1>

          <p className="mx-auto mt-8 max-w-lg text-sm leading-8 text-[#777F73]">
            Your appointment request has been sent to our team.
            We&apos;ll get in touch with you to confirm the details.
          </p>

          <Link
            href="/"
            className="mt-12 inline-flex items-center gap-3 rounded-full bg-[#183D32] px-8 py-5 text-[10px] font-bold uppercase tracking-[0.16em] !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#285344]"
          >
            Back to homepage
            <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#F4F4EC] text-[#183D32]">
      <style jsx global>{`
        @keyframes bookingFadeIn {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bookingOptionIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <header className="flex w-full items-center justify-between px-6 py-7 sm:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#183D32] text-[#CBED52]">
            <Activity size={20} />
          </div>

          <div>
            <span className="block text-lg font-black tracking-[0.16em]">
              MOTION
            </span>
            <span className="-mt-1 block text-[8px] font-bold tracking-[0.3em] text-[#718071]">
              PHYSIOTHERAPY
            </span>
          </div>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#718071] transition-colors hover:text-[#183D32]"
        >
          <ArrowLeft size={15} />
          Back
        </Link>
      </header>

      <section className="flex flex-1 items-center justify-center px-5 pb-16 pt-8 sm:px-10 lg:px-16">
        <div className="w-full max-w-3xl">
          <div className="mb-12 sm:mb-14">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#718071]">
                {isReview
                  ? "Final step"
                  : `Question ${step + 1} of ${totalSteps}`}
              </span>

              <span className="text-[11px] font-semibold tabular-nums text-[#718071]">
                {Math.round(progress)}%
              </span>
            </div>

            <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#E2E5DC]">
              <div
                className="h-full rounded-full bg-[#183D32] transition-all duration-700 ease-in-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <form
            noValidate
            onSubmit={submitBooking}
            onKeyDown={(event) => {
              if (
                event.key !== "Enter" ||
                isReview ||
                !(event.target instanceof HTMLInputElement)
              ) {
                return;
              }

              event.preventDefault();
              nextStep();
            }}
          >
            <div
              key={isReview ? "review" : step}
              className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-5 scale-[0.99] opacity-0"
              }`}
            >
              {isReview ? (
                <>
                  <div className="mb-5 text-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8A9A82]">
                      Almost there
                    </span>

                    <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.055em] sm:text-5xl">
                      Review your details.
                    </h1>
                  </div>

                  <div className="mt-10 divide-y divide-[#E5E7DE] border-y border-[#E5E7DE]">
                    {[
                      ["Treatment", form.service],
                      ["Full name", form.fullName],
                      ["Email", form.email],
                      ["Phone", form.phone],
                      ["Preferred date", form.date],
                      ["Preferred time", form.time],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-start justify-between gap-5 py-4"
                      >
                        <span className="text-xs text-[#899184]">
                          {label}
                        </span>

                        <span className="max-w-[65%] text-right text-sm font-semibold leading-6 text-[#183D32]">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 text-center text-xs leading-6 text-[#899184]">
                    Your selected time will be checked again by the booking
                    system before the appointment is confirmed.
                  </p>
                </>
              ) : (
                <>
                  <div className="mb-5 text-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8A9A82]">
                      Appointment request
                    </span>

                    <h1 className="mx-auto mt-5 w-full text-center text-[clamp(1.5rem,5vw,3.5rem)] font-semibold leading-tight tracking-[-0.055em]">
                      {questions[step]}
                    </h1>
                  </div>

                  <div className="mx-auto mt-10 max-w-2xl animate-[bookingFadeIn_500ms_ease-out_both]">
                    {renderQuestion()}
                  </div>
                </>
              )}
            </div>

            {error && (
              <p
                role="alert"
                className="mt-6 text-center text-xs font-medium text-red-600"
              >
                {error}
              </p>
            )}

            {submission === "not-connected" && (
              <p className="mt-6 rounded-xl border border-[#E7DDBF] bg-[#FBF6E8] p-4 text-center text-xs leading-6 text-[#78653A]">
                The booking system hasn&apos;t been connected yet. Your
                details have not been sent.
              </p>
            )}

            {submission === "error" && (
              <p className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center text-xs leading-6 text-red-700">
                Something went wrong while sending your request. Please try
                again.
              </p>
            )}

            <div className="mx-auto mt-10 flex max-w-2xl items-center justify-between gap-5 sm:mt-12">
              <button
                type="button"
                onClick={previousStep}
                className="inline-flex cursor-pointer items-center gap-2 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#718071] transition-all duration-300 hover:-translate-x-1 hover:text-[#183D32]"
              >
                <ArrowLeft size={16} />
                Back
              </button>

              {isReview ? (
                <button
                  type="submit"
                  disabled={submission === "loading"}
                  className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-full bg-[#183D32] px-9 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#285344] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submission === "loading" ? (
                    <>
                      Sending
                      <LoaderCircle size={17} className="animate-spin" />
                    </>
                  ) : (
                    <>
                      Send request
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={
                    step === 5 &&
                    (availabilityStatus !== "success" ||
                      availableSlots.length === 0)
                  }
                  className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-full bg-[#183D32] px-9 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_8px_20px_rgba(24,61,50,0.12)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#285344] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Continue
                  <ArrowRight size={17} />
                </button>
              )}
            </div>
          </form>

          <div className="mt-10 flex items-center justify-center gap-2 text-[10px] text-[#92998D]">
            <LockKeyhole size={12} />
            Your information is handled with care.
          </div>
        </div>
      </section>
    </main>
  );
}
