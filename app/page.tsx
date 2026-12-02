
"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  MoveUpRight,
  Menu,
  X,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Sports Injury Rehabilitation",
    description:
      "Thoughtful rehabilitation focused on rebuilding strength, confidence and movement after sports-related injuries.",
    image: "/image/sports-injury.webp",
  },
  {
    number: "02",
    title: "Back & Neck Care",
    description:
      "Personalised support for people experiencing back and neck discomfort, with movement and function at the centre.",
    image: "/image/back-neck-care.webp",
  },
  {
    number: "03",
    title: "Post-Surgery Rehabilitation",
    description:
      "Structured rehabilitation designed around your individual needs and the guidance of your healthcare team.",
    image: "/image/post-surgery-rehab.webp",
  },
  {
    number: "04",
    title: "Sports Physiotherapy",
    description:
      "Movement-focused care for active people who want to work towards better performance and physical confidence.",
    image: "/image/sports-physiotherapy.webp",
  },
  {
    number: "05",
    title: "Joint & Mobility Care",
    description:
      "Individualised support focused on comfortable movement, mobility and everyday physical function.",
    image: "/image/joint-mobility.webp",
  },
  {
    number: "06",
    title: "Strength & Movement",
    description:
      "Progressive movement and strengthening approaches tailored to your personal goals and abilities.",
    image: "/image/strength-movement.webp",
  },
];

const team = [
  {
    number: "01",
    name: "Team Member 01",
    role: "Clinical Physiotherapist",
    specialty: "Physiotherapy & Rehabilitation",
    image: "/image/Person 1.jpg",
  },
  {
    number: "02",
    name: "Team Member 02",
    role: "Sports Physiotherapist",
    specialty: "Sports Injury Rehabilitation",
    image: "/image/Person 2.jpg",
  },
  {
    number: "03",
    name: "Team Member 03",
    role: "Rehabilitation Specialist",
    specialty: "Strength & Movement",
    image: "/image/Person 3.jpg",
  },
];

const approach = [
  {
    number: "01",
    title: "We listen first",
    description:
      "Your goals, concerns and daily activities help shape the conversation from the beginning.",
  },
  {
    number: "02",
    title: "A plan built around you",
    description:
      "Your care approach is considered in the context of your needs and individual circumstances.",
  },
  {
    number: "03",
    title: "Progress with purpose",
    description:
      "We focus on meaningful progress and helping you work towards the activities that matter to you.",
  },
];

/* =========================================
   HEADER
========================================= */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Our Approach", href: "#approach" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="navbar-entrance fixed inset-x-0 top-0 z-[100] px-4 pt-3 sm:px-6">
      <div
        className={`relative mx-auto flex w-full items-center justify-between rounded-full border border-white/15 text-[#F3F1E9] backdrop-blur-md transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "h-[64px] max-w-[1320px] bg-[#111512]/[0.97] px-5 shadow-[0_12px_40px_rgba(0,0,0,0.28)] sm:px-8"
            : "h-[76px] max-w-[1440px] bg-[#111512]/[0.97] px-5 shadow-[0_8px_28px_rgba(0,0,0,0.24)] sm:px-8 lg:px-10"
        }`}
      >
        <Link
          href="/"
          aria-label="MOTION Physio home"
          className="navbar-logo shrink-0 font-[var(--font-manrope)] text-[40px] font-black leading-none tracking-[-0.095em] text-white"
          style={{ color: "#FFFFFF", fontSize: "40px", fontWeight: 900 }}
        >
          MOTION
        </Link>

        <nav
          className="navbar-links hidden items-center gap-1 text-[13px] font-semibold text-[#F3F1E9] lg:flex xl:gap-2"
          aria-label="Main navigation"
        >
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2.5 transition-all duration-300 hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#booking"
          className="navbar-appointment hidden shrink-0 items-center gap-2 rounded-full !bg-[#CBED52] px-5 py-2.5 text-[12px] font-bold !text-black transition-all duration-300 hover:!bg-[#D9F779] lg:inline-flex"
        >
          Book an Appointment
          <ArrowUpRight size={16} />
        </Link>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="navbar-mobile-toggle flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div
          className={`absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-[28px] border border-white/15 bg-[#111512]/[0.98] p-3 shadow-[0_16px_40px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-500 lg:hidden ${
            mobileOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0"
          }`}
        >
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-5 py-3.5 text-[13px] font-semibold text-[#F3F1E9] transition-colors hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-between rounded-2xl bg-[#CBED52] px-5 py-4 text-[12px] font-bold !text-black"
            >
              Book an Appointment
              <ArrowUpRight size={17} />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

/* =========================================
   BRAND
========================================= */

function Brand() {
  return (
    <Link href="/" className="brand-mark" aria-label="MOTION Physio home">
      <span className="brand-symbol">M</span>
      <span>
        <span className="brand-name block">MOTION</span>
        <span className="brand-subtitle block">Physiotherapy</span>
      </span>
    </Link>
  );
}

/* =========================================
   FOOTER
========================================= */

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container-main">
        <div className="footer-top">
          <div>
            <Brand />
            <p className="footer-description">
              Helping you move with greater confidence through thoughtful,
              individualised physiotherapy and rehabilitation.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h3>Explore</h3>
              <Link href="#about">About us</Link>
              <Link href="#services">Our services</Link>
              <Link href="#team">Our team</Link>
              <Link href="#approach">Our approach</Link>
              <Link href="#booking">Appointments</Link>
            </div>

            <div className="footer-column">
              <h3>Get in touch</h3>
              <p>Contact details to be configured</p>
              <p>Opening hours to be configured</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MOTION Physio</span>
          <span>Move better. Feel stronger. Live freely.</span>
        </div>
      </div>
    </footer>
  );
}

/* =========================================
   BOOKING FORM
========================================= */

function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "";
    message: string;
  }>({
    type: "",
    message: "",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const webhookUrl = process.env.NEXT_PUBLIC_N8N_BOOKING_WEBHOOK;

    if (!webhookUrl) {
      setStatus({
        type: "error",
        message:
          "The booking system is not connected yet. Please try again later.",
      });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const bookingData = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      service: formData.get("service"),
      appointmentDate: formData.get("appointmentDate"),
      appointmentTime: formData.get("appointmentTime"),
      message: formData.get("message"),
      source: "MOTION Physio Website",
      submittedAt: new Date().toISOString(),
    };

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) {
        throw new Error("Booking request failed");
      }

      form.reset();

      setStatus({
        type: "success",
        message:
          "Your booking request has been received. Our team will contact you to confirm your appointment.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "We couldn't submit your request. Please try again in a moment.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#183D32]/15 bg-white px-4 py-3.5 text-[13px] text-[#183D32] outline-none transition-all placeholder:text-[#9AA59D] focus:border-[#183D32] focus:ring-2 focus:ring-[#183D32]/10";

  const labelClass =
    "block text-[10px] font-bold uppercase tracking-[0.13em] text-[#526A5D]";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          Full name *
          <input
            type="text"
            name="fullName"
            autoComplete="name"
            placeholder="Your full name"
            className={inputClass}
            required
          />
        </label>

        <label className={labelClass}>
          Email address *
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
            required
          />
        </label>

        <label className={labelClass}>
          Phone number *
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+92 300 0000000"
            className={inputClass}
            required
          />
        </label>

        <label className={labelClass}>
          Physiotherapy service *
          <select
            name="service"
            defaultValue=""
            className={inputClass}
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.number} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          Preferred date *
          <input
            type="date"
            name="appointmentDate"
            min={new Date().toISOString().split("T")[0]}
            className={inputClass}
            required
          />
        </label>

        <label className={labelClass}>
          Preferred time *
          <select
            name="appointmentTime"
            defaultValue=""
            className={inputClass}
            required
          >
            <option value="" disabled>
              Select a time
            </option>
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Evening">Evening</option>
            <option value="Flexible">I'm flexible</option>
          </select>
        </label>
      </div>

      <label className={labelClass}>
        Additional message
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us a little about what you need help with..."
          className={`${inputClass} resize-none`}
        />
      </label>

      {status.message && (
        <div
          role="status"
          className={`flex items-start gap-3 rounded-xl p-4 text-[13px] leading-6 ${
            status.type === "success"
              ? "bg-[#E8F0E5] text-[#183D32]"
              : "bg-red-50 text-red-700"
          }`}
        >
          {status.type === "success" && (
            <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#183D32] px-7 py-4 text-[12px] font-bold text-white transition-all duration-300 hover:bg-[#285443] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? "Submitting..." : "Book Appointment"}
        {!isSubmitting && <ArrowUpRight size={17} />}
      </button>

      <p className="text-[11px] leading-5 text-[#849087]">
        Submitting this form sends an appointment request. Your appointment
        is not confirmed until our team contacts you.
      </p>
    </form>
  );
}

/* =========================================
   HOMEPAGE
========================================= */

export default function HomePage() {
  useEffect(() => {
    const elements =
      document.querySelectorAll<HTMLElement>("[data-reveal]");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            element.classList.add("is-visible");
            currentObserver.unobserve(element);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section className="hero">
          <div
            className="hero-image hero-image-entrance"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(13,35,28,0.25) 0%, rgba(13,35,28,0.12) 55%, rgba(13,35,28,0.08) 100%), url('/image/motion-hero.png')",
              backgroundPosition: "center 15%",
              backgroundSize: "cover",
            }}
          />

          <div className="hero-content hero-content-entrance">
            <div className="hero-copy">
              <div className="hero-kicker hero-kicker-entrance">
                <span />
                Physiotherapy. Reimagined.
              </div>

              <h1 className="hero-heading-entrance">
                Move better.
                <br />
                Live without
                <br />
                <em>limits.</em>
              </h1>

              <p className="hero-description hero-description-entrance">
                Personalised physiotherapy and rehabilitation designed to
                help you rebuild strength, move with confidence and get back
                to the things you love.
              </p>

              <div className="hero-actions hero-actions-entrance">
                <Link href="#booking" className="button-primary">
                  Book an appointment <ArrowUpRight size={16} />
                </Link>

                <Link href="#services" className="button-outline">
                  Explore our services <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="intro-section">
          <div className="container-main">
            <div className="intro-grid" data-reveal>
              <div>
                <span className="eyebrow">ABOUT MOTION</span>

                <h2 className="intro-heading">
                  Movement is more than
                  <em> just recovery.</em>
                </h2>
              </div>

              <div className="intro-copy">
                <p>
                  At MOTION, we believe everyone deserves to move with
                  confidence. Our approach to physiotherapy focuses on
                  understanding your body, addressing the source of
                  discomfort, and helping you return to the activities you
                  love.
                </p>

                <p>
                  From everyday aches to sports-related injuries, we focus
                  on thoughtful care, personalised treatment, and long-term
                  progress. Every recovery journey is different, and your
                  treatment should reflect that.
                </p>

                <Link href="#booking" className="text-link">
                  Start Your Recovery
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services-section" id="services">
          <div className="container-main">
            <div className="section-heading-row" data-reveal>
              <div>
                <span className="eyebrow">How we can help</span>
                <h2 className="section-title">
                  Care that moves
                  <br />
                  <em>with you.</em>
                </h2>
              </div>

              <p className="section-description">
                Explore our physiotherapy and rehabilitation services.
                Every approach starts with understanding the person, not
                just the problem.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service, index) => (
                <Link
                  href="/services"
                  className="service-card"
                  key={service.number}
                  data-reveal
                  style={{
                    transitionDelay: `${(index % 3) * 110}ms`,
                  }}
                >
                  <div
                    className="service-photo"
                    style={{
                      backgroundImage: `url("${service.image}")`,
                      backgroundPosition: "center",
                      backgroundSize: "cover",
                    }}
                  >
                    <span className="service-number">
                      {service.number}
                    </span>
                  </div>

                  <div className="service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <span className="service-arrow">
                      <MoveUpRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section
          id="team"
          className="relative overflow-hidden bg-[#F5F4EF] py-24 text-[#183D32] sm:py-28 lg:py-32"
        >
          <div className="container-main relative z-10">
            <div
              className="mb-14 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end"
              data-reveal
            >
              <div className="max-w-[680px]">
                <span className="mb-5 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#718276]">
                  <span className="h-px w-8 bg-[#718276]" />
                  Meet the team
                </span>

                <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-[68px]">
                  Three specialists.
                  <br />
                  <em className="font-normal text-[#849588]">
                    One shared approach.
                  </em>
                </h2>
              </div>

              <p className="max-w-[370px] text-[14px] leading-7 text-[#718078]">
                Meet the people dedicated to understanding your goals,
                supporting your recovery and helping you move forward
                with confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-16">
              {team.map((member, index) => (
                <article
                  key={member.number}
                  data-reveal
                  style={{
                    transitionDelay: `${index * 100}ms`,
                  }}
                  className="group cursor-pointer transition-all duration-300 hover:scale-[1.01]"
                >
                  <div className="relative mb-6 aspect-[3/4] overflow-hidden bg-[#E4E8E0]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#102B24]/35 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                    <span className="absolute left-5 top-5 text-[10px] font-semibold tracking-[0.2em] text-white">
                      {member.number}
                    </span>

                    <div className="absolute bottom-5 right-5 flex size-11 translate-y-3 items-center justify-center rounded-full bg-[#CBED52] text-[#183D32] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight size={19} />
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[21px] font-semibold tracking-[-0.035em] text-[#183D32]">
                        {member.name}
                      </h3>

                      <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#526A5D]">
                        {member.role}
                      </p>

                      <p className="mt-2 text-[13px] leading-6 text-[#849087]">
                        {member.specialty}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="mt-1 shrink-0 text-[#829487] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section className="approach-section" id="approach">
          <div className="container-main approach-grid" data-reveal>
            <div
              className="approach-image"
              style={{
                backgroundImage: "url('/image/motion-approach.webp')",
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
            />

            <div className="approach-copy">
              <span className="eyebrow">The MOTION philosophy</span>

              <h2 className="section-title">
                More than treatment.
                <br />
                <em>A partnership.</em>
              </h2>

              <p className="section-description mt-6">
                Meaningful care begins with understanding. We believe
                movement, personal goals and individual circumstances
                should all be part of the conversation.
              </p>

              <div className="approach-list">
                {approach.map((item, index) => (
                  <div
                    className="approach-item"
                    key={item.number}
                    data-reveal
                    style={{
                      transitionDelay: `${index * 100}ms`,
                    }}
                  >
                    <span className="approach-item-number">
                      {item.number}
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="#booking" className="text-link">
                Book your first visit <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* BOOKING */}
       <section
  className="relative overflow-hidden bg-[#102B24] py-24 text-[#F5F3ED] sm:py-28 lg:py-32"
  id="booking"
>
  <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full border border-white/[0.07]" />
  <div className="pointer-events-none absolute -right-20 -top-20 size-[360px] rounded-full border border-white/[0.07]" />

  <div className="container-main relative z-10">
    <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      {/* BOOKING INTRO */}
      <div data-reveal>
        <span className="mb-6 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#CBED52]">
          <span className="h-px w-8 bg-[#CBED52]" />
          Your next step
        </span>

        <h2 className="text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-[72px]">
          Make room for
          <br />
          <em className="font-normal text-[#CBED52]">
            better movement.
          </em>
        </h2>

        <p className="mt-7 max-w-[420px] text-[14px] leading-8 text-white/65">
          Tell us a little about yourself and what you need help
          with. Submit your appointment request and let our team
          take care of the next step.
        </p>

        <div className="mt-10 border-t border-white/15 pt-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#CBED52]">
            What happens next?
          </p>

          <p className="mt-3 max-w-[350px] text-[13px] leading-7 text-white/60">
            Complete a few simple steps to tell us what you need.
            Our team will review your request and contact you
            about appointment availability.
          </p>
        </div>
      </div>

      {/* APPOINTMENT CTA */}
      <div
        data-reveal
        className="flex min-h-[300px] flex-col justify-between border border-white/15 bg-white/[0.03] p-8 sm:p-10 lg:p-12"
      >
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#CBED52]">
            Let's get started
          </span>

          <h3 className="mt-6 max-w-md text-3xl font-semibold leading-[1.15] tracking-[-0.045em] sm:text-4xl">
            Your journey towards better movement starts here.
          </h3>

          <p className="mt-5 max-w-[380px] text-[13px] leading-7 text-white/60">
            Answer a few quick questions and send us your appointment
            request. It only takes a moment.
          </p>
        </div>

        <div className="mt-10">
       <Link
  href="/book"
  style={{ color: "#000000" }}
  className="group inline-flex min-h-[54px] items-center justify-center gap-4 bg-[#CBED52] px-7 text-[10px] font-bold uppercase tracking-[0.16em] text-black! transition-all duration-300 hover:bg-[#D9F779]"
>
  Request an Appointment

  <ArrowUpRight
    size={17}
    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  />
</Link>

          <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.14em] text-white/40">
            One step closer to feeling better.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
      </main>

      <Footer />
    </>
  );
}
