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
  "../hero_pics/6.jpg",
];

const dishes = [
  { name: "Classic Fish & Chips", price: "£14" },
  { name: "BBQ Pulled Pork Steak Burger", price: "£23" },
  { name: "Venison Fillet & Homemade Chips", price: "£28" },
  { name: "Slow Cooked Lamb Shank", price: "£32" },
  { name: "Cajun Chicken & Salad", price: "£19" },
  { name: "Prawn Seafood Salad", price: "£26" },
  { name: "Garlic Mushroom Stuffed Chicken Breast", price: "£22" },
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
      className="relative isolate p-[clamp(1rem,5vw,4rem)] flex flex-col items-center sm:items-start justify-center overflow-hidden text-center sm:text-left text-white"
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
      <h1 className="max-w-4xl  text-5xl font-medium text-balance drop-shadow-lg sm:text-7xl lg:text-8xl">
        Welcome to The Plough Inn
      </h1>
      <p className="mt-6  text-xl text-white drop-shadow sm:text-xl lg:text-3xl">
        Family run. Locally sourced. Freshly cooked.
      </p>
      <div className="mt-8 flex w-full max-w-xs flex-col gap-3  sm:max-w-none sm:flex-row sm:gap-4">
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
    <Section className="my-4" h="6">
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
    <div className="mx-auto max-w-xl  text-center text-stone-800 wrap-break-word">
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
    <form className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-5 rounded-2xl border border-myAmber bg-white p-5  text-left shadow-md shadow-stone-900/5 sm:grid-cols-6 sm:p-8">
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

function MenuPreview() {
  return (
    <div className="bg-myCream py-3 sm:px-10">
      <Section
        className="grid overflow-hidden bg-myEspresso border-1 border-myAmber shadow-2xl ring-1 ring-myAmber/30 lg:grid-cols-2"
        h={90}
      >
        <MenuText />
        <MenuImages />
      </Section>
    </div>
  );
}

function MenuText() {
  return (
    <div className="flex items-center justify-center px-5 py-6 sm:px-10 lg:py-8">
      <div className="w-full max-w-xl">
        <div className="mb-4 lg:mb-5">
          <h2 className="font-serif text-3xl text-myCream lg:text-5xl">
            House Favourites
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-myCream/90 lg:text-md lg:text-base">
            These are the dishes people keep coming back for again and again.
          </p>
        </div>

        <ul className="border-t border-myAmber/40">
          {dishes.map((dish) => (
            <li
              key={dish.name}
              className="flex items-baseline justify-between gap-4 border-b border-myCream/10 py-2 lg:py-2.5"
            >
              <span className="font-serif text-base text-myCream lg:text-lg">
                {dish.name}
              </span>
              <span className="shrink-0 text-base font-medium tabular-nums text-myAmber lg:text-lg">
                {dish.price}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MenuImages() {
  return (
    <div className="order-first mx-auto flex w-full max-w-2xl items-center gap-5 p-4 sm:p-8 lg:order-last">
      <img
        src="../venison.jpg"
        alt="Venison served at the restaurant"
        className="mt-[16%] aspect-[3/4] w-[55%] min-w-0 object-cover"
      />
      <img
        src="../salad.jpg"
        alt="Salad served at the restaurant"
        className="mb-[30%] aspect-[4/5] w-[44%] min-w-0 object-cover"
      />
    </div>
  );
}

function LandingPage() {
  return (
    <div className="bg-myCream font-['Fraunces']">
      <Header />
      <Hero />
      <NavLinks />
      <MenuPreview />
      <Booking />
    </div>
  );
}

export default LandingPage;
