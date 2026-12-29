import Section from "../components/Section";
import Button from "../components/Button";
import {
  GlassButtonStyle,
  AmberButtonStyle,
  linkStyles,
  inputStyles,
  labelStyles,
} from "../styles";
import { useEffect, useState } from "react";
import Header from "../components/Header";

const images = [
  "../hero_pics/1.jpg",
  "../hero_pics/2.jpg",
  "../hero_pics/3.jpg",
  "../hero_pics/4.jpg",
  "../hero_pics/5.jpg",
];

function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % images.length);
    }, 4000);

    return () => clearInterval(id);
  }, []);

  return (
    <Section
      className="relative isolate p-[clamp(1rem,5vw,4rem)] flex flex-col items-start justify-center overflow-hidden text-left text-white"
      h="82"
    >
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-2000 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-black/40" />
      <h1 className="max-w-4xl font-['Fraunces'] text-4xl font-medium text-balance drop-shadow-lg sm:text-7xl lg:text-8xl">
        Welcome to The Plough Inn
      </h1>
      <p className="mt-6 font-['Fraunces'] text-lg text-white drop-shadow sm:text-xl lg:text-3xl">
        Family run. Locally sourced. Freshly cooked.
      </p>
      <div className="mt-8 flex w-full max-w-xs flex-col gap-3 font-['Fraunces'] sm:max-w-none sm:flex-row sm:gap-4">
        <Button
          className={`${AmberButtonStyle} sm:w-44 text-sm lg:text-lg`}
          label="BOOK NOW"
        />
        <Button
          className={`${GlassButtonStyle} sm:w-44 text-sm lg:text-lg`}
          label="VIEW MENUS"
        />
      </div>
    </Section>
  );
}

function NavLinks() {
  return (
    <Section className="mt-4" h="6">
      <nav className="grid w-full grid-cols-2 gap-y-3 text-transform: uppercase md:flex md:justify-center">
        <a
          href="enter About Us path here"
          className={`${linkStyles} col-span-2 md:col-span-1`}
        >
          About Us
        </a>
        <a href="enter Reservations path here" className={linkStyles}>
          Reservations
        </a>
        <a href="enter Events path here" className={linkStyles}>
          Events
        </a>
        <a
          href="enter Sunday Roast path here"
          className={`${linkStyles} col-span-2 s md:col-span-1`}
        >
          Sunday Roast
        </a>
      </nav>
    </Section>
  );
}

function Booking() {
  return (
    <Section className="flex items-center justify-center px-4 py-12" h="60">
      <div className="w-full max-w-2xl rounded-3xl border border-white bg-white/60 p-6 shadow-xl shadow-stone-900/10 sm:p-10">
        <BookingInfo />
        <BookingForm />
      </div>
    </Section>
  );
}

function BookingInfo() {
  return (
    <div className="mx-auto max-w-xl font-['Fraunces'] text-center text-stone-800 wrap-break-word">
      <h2 className="mb-4 text-3xl text-myAmber sm:text-4xl">
        Come Hungry, Leave Happy
      </h2>
      <p className="text-base leading-relaxed sm:text-lg">
        Whether it’s a casual meal, business lunch or family gathering, we look
        forward to welcoming you to the Plough Inn with open arms and delicious
        food.
      </p>

      <p className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <strong>Please note:</strong> For same-day requests, please send yours
        before we open.
      </p>

      <p className="mt-4 text-sm">
        <a
          href="ENTER_OPENING_TIMES_LINK_HERE"
          className="font-medium underline hover:opacity-75"
        >
          View our opening times
        </a>
      </p>
    </div>
  );
}

function BookingForm() {
  return (
    <form className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-5 rounded-2xl border border-myAmber bg-white p-5 font-['Fraunces'] text-left shadow-md shadow-stone-900/5 sm:grid-cols-6 sm:p-8">
      <label className={`${labelStyles} sm:col-span-6`}>
        Name
        <input
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Jane Smith"
          required
          className={inputStyles}
        />
      </label>

      <label className={`${labelStyles} sm:col-span-6`}>
        Email
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="jane@example.com"
          required
          className={inputStyles}
        />
      </label>

      <label className={`${labelStyles} sm:col-span-2`}>
        Guests
        <input
          type="number"
          name="guests"
          min="1"
          inputMode="numeric"
          placeholder="2"
          required
          className={inputStyles}
        />
      </label>

      <label className={`${labelStyles} sm:col-span-2`}>
        Date
        <input type="date" name="date" required className={inputStyles} />
      </label>

      <label className={`${labelStyles} sm:col-span-2`}>
        Time
        <input type="time" name="time" required className={inputStyles} />
      </label>

      <Button
        className={`${AmberButtonStyle} sm:col-span-6 text-lg`}
        label="Request Booking"
      />
    </form>
  );
}

function LandingPage() {
  return (
    <div className="bg-myCream">
      <Header />
      <Hero />
      <NavLinks />
      <Booking />
    </div>
  );
}

export default LandingPage;
