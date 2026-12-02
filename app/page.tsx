
"use client";

import { useEffect, useState } from "react";

const categories = ["ALL", "STARTERS", "MAIN COURSE", "CHEF'S SPECIAL"];

const menuItems = [
  {
    name: "Truffle Cream Pasta",
    category: "MAIN COURSE",
    price: "12.500",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
    description: "Fresh pasta with creamy truffle sauce and parmesan.",
  },
  {
    name: "Signature Beef Steak",
    category: "CHEF'S SPECIAL",
    price: "18.000",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=900",
    description: "Premium grilled beef with seasonal vegetables.",
  },
  {
    name: "Burrata Garden Salad",
    category: "STARTERS",
    price: "8.500",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900",
    description: "Fresh greens, burrata cheese and house dressing.",
  },
  {
    name: "Classic Bruschetta",
    category: "STARTERS",
    price: "6.500",
    image:
      "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=900",
    description: "Toasted artisan bread with fresh tomatoes and basil.",
  },
  {
    name: "Grilled Salmon",
    category: "MAIN COURSE",
    price: "14.500",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900",
    description: "Fresh salmon served with seasonal vegetables.",
  },
  {
    name: "Lobster Signature",
    category: "CHEF'S SPECIAL",
    price: "22.000",
    image:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=900",
    description: "Chef's signature lobster with a delicate butter sauce.",
  },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [bookingDate, setBookingDate] = useState("");
const [bookingTime, setBookingTime] = useState("19:00");
const [guestCount, setGuestCount] = useState("2");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [orderItems, setOrderItems] = useState<typeof menuItems>([]);
const [today, setToday] = useState("");

useEffect(() => {
  setToday(new Date().toLocaleDateString("en-CA"));
}, []);
  const addToOrder = (item: (typeof menuItems)[number]) => {
    setOrderItems((previous) => [...previous, item]);
  };

  const removeFromOrder = (index: number) => {
    setOrderItems((previous) =>
      previous.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const filteredMenuItems =
    activeCategory === "ALL"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const totalPrice = orderItems.reduce(
    (total, item) => total + Number(item.price),
    0
  );

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#24231f]">
      {/* NAVBAR */}
      <header className="absolute z-20 flex w-full items-center justify-between px-6 py-7 text-white md:px-16">
        <a href="#" className="font-serif text-2xl tracking-[0.18em]">
          NOIRÉ<span className="text-[#c6a46a]">.</span>
        </a>

        <nav className="hidden items-center gap-10 text-[10px] tracking-[0.2em] md:flex">
          <a href="#home" className="hover:text-[#c6a46a]">HOME</a>
          <a href="#about" className="hover:text-[#c6a46a]">OUR STORY</a>
          <a href="#menu" className="hover:text-[#c6a46a]">MENU</a>
          <a href="#contact" className="hover:text-[#c6a46a]">CONTACT</a>
        </nav>

        <a
          href="#reservation"
          className="border border-[#c6a46a] px-5 py-3 text-[9px] tracking-[0.16em] hover:bg-[#c6a46a]"
        >
          BOOK A TABLE
        </a>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[720px] items-center bg-cover bg-center md:min-h-[850px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(15,15,13,.83), rgba(15,15,13,.22)), url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2000')",
        }}
      >
        <div className="mx-auto w-full max-w-[1400px] px-6 pt-24 md:px-16">
          <p className="mb-7 text-[10px] tracking-[0.4em] text-[#d2b477]">
            AN EXPERIENCE BEYOND DINING
          </p>

          <h1 className="max-w-3xl font-serif text-6xl leading-[1.08] text-white md:text-8xl">
            Taste the Art
            <br />
            of <span className="italic text-[#d2b477]">Fine Dining.</span>
          </h1>

          <p className="mt-8 max-w-md text-sm leading-7 text-white/70">
            Discover an extraordinary dining experience where exceptional
            flavours meet timeless elegance.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="bg-[#c6a46a] px-8 py-4 text-[10px] tracking-[0.2em] text-[#211f1a] hover:bg-white"
            >
              EXPLORE OUR MENU
            </a>

            <a
              href="#about"
              className="border border-white/50 px-8 py-4 text-[10px] tracking-[0.2em] text-white hover:bg-white hover:text-black"
            >
              DISCOVER NOIRÉ
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section
        id="about"
        className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:px-16 md:py-32"
      >
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#a88a58]">
            THE NOIRÉ EXPERIENCE
          </p>

          <h2 className="mt-6 font-serif text-5xl leading-tight md:text-6xl">
            Where every
            <br />
            detail tells a story.
          </h2>

          <p className="mt-7 max-w-lg text-sm leading-8 text-[#77736b]">
            At NOIRÉ, dining is more than a meal. It is a celebration of
            creativity, carefully selected ingredients and unforgettable
            moments. Every plate is crafted with passion and purpose.
          </p>

          <a
            href="#menu"
            className="mt-9 inline-block border-b border-[#a88a58] pb-2 text-[10px] tracking-[0.2em]"
          >
            DISCOVER OUR MENU ↗
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
            alt="Elegant restaurant interior"
            className="mt-12 h-64 w-full object-cover md:h-80"
          />

          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800"
            alt="Fine dining table setting"
            className="h-64 w-full object-cover md:h-80"
          />
        </div>
      </section>

      {/* MENU */}
      <section
        id="menu"
        className="bg-[#eeece5] px-6 py-24 md:px-16 md:py-28"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="text-center">
            <p className="text-[10px] tracking-[0.3em] text-[#a88a58]">
              A TASTE OF NOIRÉ
            </p>

            <h2 className="mt-5 font-serif text-5xl">
              Our Signature Menu
            </h2>

            <p className="mt-5 text-sm text-[#77736b]">
              Thoughtfully prepared. Beautifully presented.
            </p>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`border px-6 py-3 text-[10px] tracking-[0.15em] transition ${
                  activeCategory === category
                    ? "border-[#24231f] bg-[#24231f] text-white"
                    : "border-[#24231f]/20 text-[#24231f] hover:border-[#a88a58]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FOOD CARDS */}
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {filteredMenuItems.map((item) => (
              <article key={item.name} className="group bg-[#f7f5f0]">
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <p className="text-[9px] tracking-[0.2em] text-[#a88a58]">
                    {item.category}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <h3 className="font-serif text-2xl">{item.name}</h3>

                    <span className="text-sm text-[#a88a58]">
                      {item.price} OMR
                    </span>
                  </div>

                  <p className="mt-4 text-xs leading-6 text-[#77736b]">
                    {item.description}
                  </p>

                  <button
                    onClick={() => addToOrder(item)}
                    className="mt-6 w-full border border-[#24231f] py-3 text-[10px] tracking-[0.15em] transition hover:bg-[#24231f] hover:text-white"
                  >
                    ADD TO ORDER +
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* ORDER SUMMARY */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border border-[#a88a58]/40 bg-[#f7f5f0] p-6 md:p-8">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] tracking-[0.2em] text-[#a88a58]">
                YOUR ORDER
              </p>

              <p className="mt-2 font-serif text-2xl">
                {orderItems.length} Items Selected
              </p>

              {orderItems.length > 0 && (
                <div className="mt-4 space-y-3">
                  {orderItems.map((item, index) => (
                    <div
                      key={`${item.name}-${index}`}
                      className="flex items-center justify-between gap-4 text-xs text-[#77736b]"
                    >
                      <span>
                        {item.name} — {item.price} OMR
                      </span>

                      <button
                        onClick={() => removeFromOrder(index)}
                        className="shrink-0 text-red-700 underline"
                      >
                        REMOVE
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {orderItems.length > 0 && (
                <button
                  onClick={() => setOrderItems([])}
                  className="mt-4 text-[10px] tracking-[0.15em] text-red-700 underline"
                >
                  CLEAR ORDER
                </button>
              )}
            </div>

            <div className="text-right">
              <p className="text-xs text-[#77736b]">Estimated Total</p>

              <p className="mt-2 font-serif text-2xl">
                {totalPrice.toFixed(3)} OMR
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RESERVATION */}
      <section
        id="reservation"
        className="relative bg-[#24231f] px-6 py-24 text-center text-white md:py-32"
      >
        <p className="text-[10px] tracking-[0.3em] text-[#c6a46a]">
          YOUR TABLE AWAITS
        </p>

        <h2 className="mt-6 font-serif text-5xl md:text-6xl">
          Make it an evening
          <br />
          to remember.
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/60">
          Join us for an unforgettable experience of exceptional food and
          thoughtful hospitality.
        </p>

        <a
          href="#contact"
          className="mt-10 inline-block bg-[#c6a46a] px-9 py-4 text-[10px] tracking-[0.2em] text-[#24231f] hover:bg-white"
        >
          REQUEST A RESERVATION
        </a>
        <form
  onSubmit={(e) => {
    e.preventDefault();

    alert(
      `Reservation Request\nDate: ${bookingDate}\nTime: ${bookingTime}\nGuests: ${guestCount}`
    );
  }}
  className="mx-auto mt-12 grid max-w-4xl gap-5 bg-[#f7f5f0] p-6 text-left sm:grid-cols-3 md:p-8"
>
  <div>
    <label className="mb-3 block text-[10px] tracking-[0.15em] text-[#a88a58]">
      SELECT DATE
    </label>
    <input
      type="date"
      required
      value={bookingDate}
      onChange={(e) => setBookingDate(e.target.value)}
      min={today}
      className="w-full border-b border-[#24231f]/30 bg-transparent py-3 text-sm text-[#24231f] outline-none"
    />
  </div>

  <div>
    <label className="mb-3 block text-[10px] tracking-[0.15em] text-[#a88a58]">
      SELECT TIME
    </label>
    <select
      value={bookingTime}
      onChange={(e) => setBookingTime(e.target.value)}
      className="w-full border-b border-[#24231f]/30 bg-transparent py-3 text-sm text-[#24231f] outline-none"
    >
      <option value="18:00">06:00 PM</option>
      <option value="19:00">07:00 PM</option>
      <option value="20:00">08:00 PM</option>
      <option value="21:00">09:00 PM</option>
      <option value="22:00">10:00 PM</option>
    </select>
  </div>

  <div>
    <label className="mb-3 block text-[10px] tracking-[0.15em] text-[#a88a58]">
      NUMBER OF GUESTS
    </label>
    <select
      value={guestCount}
      onChange={(e) => setGuestCount(e.target.value)}
      className="w-full border-b border-[#24231f]/30 bg-transparent py-3 text-sm text-[#24231f] outline-none"
    >
      <option value="1">1 Guest</option>
      <option value="2">2 Guests</option>
      <option value="3">3 Guests</option>
      <option value="4">4 Guests</option>
      <option value="5">5 Guests</option>
      <option value="6">6 Guests</option>
    </select>
  </div>

  <button
    type="submit"
    className="bg-[#c6a46a] px-8 py-4 text-[10px] tracking-[0.2em] text-[#24231f] hover:bg-white sm:col-span-3"
  >
    CONFIRM RESERVATION REQUEST ↗
  </button>
</form>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 md:grid-cols-2 md:px-16"
      >
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#a88a58]">
            GET IN TOUCH
          </p>

          <h2 className="mt-5 font-serif text-5xl">Visit NOIRÉ.</h2>

          <p className="mt-6 text-sm leading-7 text-[#77736b]">
            We look forward to welcoming you. Get in touch for reservations
            and enquiries.
          </p>

          <p className="mt-8 text-sm">Muscat, Oman</p>
          <p className="mt-3 text-sm">hello@noire.example</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you! This is a demo enquiry form.");
            setEmail("");
          }}
          className="flex flex-col gap-6"
        >
          <input
            type="email"
            required
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-b border-[#24231f]/20 bg-transparent py-4 text-sm outline-none"
          />

          <button
            type="submit"
            className="bg-[#24231f] px-8 py-4 text-[10px] tracking-[0.2em] text-white hover:bg-[#a88a58]"
          >
            SEND AN ENQUIRY ↗
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#24231f] px-6 py-10 text-center text-white md:px-16">
        <p className="font-serif text-2xl tracking-[0.2em]">
          NOIRÉ<span className="text-[#c6a46a]">.</span>
        </p>

        <p className="mt-4 text-[9px] tracking-[0.2em] text-white/50">
          A FICTIONAL RESTAURANT CONCEPT · PORTFOLIO PROJECT
        </p>

        <p className="mt-5 text-[10px] text-white/40">
          © 2026 NOIRÉ. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
