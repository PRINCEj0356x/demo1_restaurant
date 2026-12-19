import { useMemo, useState } from "react";
import {
  ShoppingBag,
  Plus,
  Minus,
  X,
  Search,
  Calendar,
  Clock,
  Users,
  MapPin,
  Phone,
  Star,
  Flame,
  CheckCircle2,
  UtensilsCrossed,
  Trash2,
  ArrowRight,
  Menu,
} from "lucide-react";
import {
  RESTAURANT_CONFIG,
  CATEGORIES,
  MENU_ITEMS,
  REVIEWS,
} from "./data/menuData";

function VegIndicator({ isVeg }) {
  return (
    <span
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
        isVeg ? "border-emerald-500" : "border-rose-500"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? "bg-emerald-500" : "bg-rose-500"
        }`}
      />
    </span>
  );
}

export default function App() {
  // Menu filters
  const [activeCategory, setActiveCategory] = useState("All");
  const [dietFilter, setDietFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Cart & Drawer state
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [orderMode, setOrderMode] = useState("delivery"); // "delivery" | "dine-in"
  const [customerName, setCustomerName] = useState("");
  const [customerNote, setCustomerNote] = useState(""); // address or table no.

  // Table Reservation state
  const today = new Date().toISOString().split("T")[0];
  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    date: today,
    time: "8:00 PM",
    guests: 2,
    seating: "Indoor",
  });
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Filtered menu items
const filteredMenu = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesDiet =
        dietFilter === "all" ||
        (dietFilter === "veg" && item.isVeg) ||
        (dietFilter === "non-veg" && !item.isVeg);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesDiet && matchesSearch;
    });
  }, [activeCategory, dietFilter, searchQuery]);

  // Cart helpers
  const getItemQty = (id) => cart.find((c) => c.id === id)?.qty || 0;

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;

  // Send order via WhatsApp
  const handleWhatsAppOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const itemLines = cart
      .map((item) => `• ${item.qty}x ${item.name} — ₹${item.price * item.qty}`)
      .join("\n");

    const modeLabel =
      orderMode === "delivery"
        ? `Delivery Address: ${customerNote || "Will share location"}`
        : `Dine-In Table No.: ${customerNote || "Not specified"}`;

    const message = [
      `*New Order — ${RESTAURANT_CONFIG.name}*`,
      `Customer: ${customerName || "Guest"}`,
      `Order Type: ${orderMode === "delivery" ? "Direct Delivery" : "Dine-In"}`,
      modeLabel,
      "",
      "*Items:*",
      itemLines,
      "",
      `Subtotal: ₹${subtotal}`,
      `GST (5%): ₹${gst}`,
      `*Total Payable: ₹${grandTotal}*`,
    ].join("\n");

    const url = `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Handle table reservation submit
  const handleReservation = (e) => {
    e.preventDefault();
    const bookingId = `SE-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedBooking({ ...booking, id: bookingId });
  };

  const sendBookingToWhatsApp = () => {
    if (!confirmedBooking) return;
    const msg = [
      `*Table Reservation (${confirmedBooking.id}) — ${RESTAURANT_CONFIG.name}*`,
      `Name: ${confirmedBooking.name}`,
      `Phone: ${confirmedBooking.phone}`,
      `Date: ${confirmedBooking.date} at ${confirmedBooking.time}`,
      `Guests: ${confirmedBooking.guests} | Seating: ${confirmedBooking.seating}`,
    ].join("\n");
    window.open(
      `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const timeSlots = [
    "1:00 PM",
    "2:30 PM",
    "7:00 PM",
    "8:00 PM",
    "9:00 PM",
    "10:00 PM",
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-stone-800/80 bg-stone-950/85 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30">
              <Flame className="h-5 w-5" />
            </span>
            <div>
              <span className="font-serif text-xl font-bold tracking-tight text-stone-50">
                {RESTAURANT_CONFIG.name}
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-stone-300 md:flex">
            <a href="#menu" className="transition hover:text-amber-400">
              Menu
            </a>
            <a href="#experience" className="transition hover:text-amber-400">
              Experience
            </a>
            <a href="#reserve" className="transition hover:text-amber-400">
              Reserve
            </a>
            <a href="#reviews" className="transition hover:text-amber-400">
              Reviews
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-xl border border-stone-700 bg-stone-900 px-3.5 py-2 text-sm font-semibold text-stone-100 transition hover:border-amber-500/60 hover:text-amber-400 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Order</span>
              {totalItems > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1.5 text-xs font-bold text-stone-950">
                  {totalItems}
                </span>
              )}
            </button>

            <a
              href="#reserve"
              className="hidden rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-stone-950 transition hover:bg-amber-400 sm:inline-flex"
            >
              Book Table
            </a>

            <button
              onClick={() => setIsMobileNavOpen((o) => !o)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-800 bg-stone-900 text-stone-200 md:hidden"
              aria-label="Toggle navigation"
            >
              {isMobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileNavOpen && (
          <div className="border-t border-stone-800 bg-stone-950 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-stone-300">
              <a
                href="#menu"
                onClick={() => setIsMobileNavOpen(false)}
                className="py-1 hover:text-amber-400"
              >
                Explore Menu
              </a>
              <a
                href="#experience"
                onClick={() => setIsMobileNavOpen(false)}
                className="py-1 hover:text-amber-400"
              >
                Our Experience
              </a>
              <a
                href="#reserve"
                onClick={() => setIsMobileNavOpen(false)}
                className="py-1 hover:text-amber-400"
              >
                Reserve a Table
              </a>
              <a
                href="#reviews"
                onClick={() => setIsMobileNavOpen(false)}
                className="py-1 hover:text-amber-400"
              >
                Guest Reviews
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-stone-800/80">
        <div className="absolute inset-0">
          <img
            src={RESTAURANT_CONFIG.heroImage}
            alt="Signature fine dining dish"
            className="h-full w-full object-cover opacity-35"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-950/40" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {RESTAURANT_CONFIG.rating} Rated ({RESTAURANT_CONFIG.reviewCount} Reviews) •{" "}
              {RESTAURANT_CONFIG.location}
            </div>

            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-stone-50 sm:text-6xl">
              Wood-fired Indian classics,{" "}
              <span className="italic text-amber-400">crafted for tonight.</span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-stone-300 sm:text-lg">
              Reserve an evening table in seconds or order directly from our kitchen
              via WhatsApp—fresh off the charcoal grill with zero third-party app markups.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-stone-950 transition hover:bg-amber-400"
              >
                <UtensilsCrossed className="h-4 w-4" />
                Order Direct from Menu
              </a>
              <a
                href="#reserve"
                className="inline-flex items-center gap-2 rounded-xl border border-stone-700 bg-stone-900/80 px-6 py-3.5 text-sm font-semibold text-stone-100 backdrop-blur transition hover:border-amber-500/60 hover:text-amber-300"
              >
                <Calendar className="h-4 w-4" />
                Reserve a Table
              </a>
            </div>

            {/* Quick Info Strip */}
            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-stone-800 pt-6 text-sm text-stone-300 sm:grid-cols-3">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                <span>{RESTAURANT_CONFIG.hours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0" />
                <span>{RESTAURANT_CONFIG.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <span>{RESTAURANT_CONFIG.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu Section */}
      <section id="menu" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Digital Menu &amp; Direct Ordering
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-stone-50 sm:text-4xl">
              Curated from our charcoal kitchen
            </h2>
          </div>

          {/* Search + Veg Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search paneer, biryani..."
                className="w-full rounded-xl border border-stone-800 bg-stone-900 py-2.5 pl-10 pr-4 text-sm text-stone-100 placeholder:text-stone-500 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setDietFilter((prev) => (prev === "veg" ? "all" : "veg"))
              }
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                dietFilter === "veg"
                  ? "border-emerald-500 bg-emerald-500/15 text-emerald-300"
                  : "border-stone-800 bg-stone-900 text-stone-300 hover:border-stone-700"
              }`}
            >
              <VegIndicator isVeg={true} />
              Veg Only
            </button>

            <button
              type="button"
              onClick={() =>
                setDietFilter((prev) => (prev === "non-veg" ? "all" : "non-veg"))
              }
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                dietFilter === "non-veg"
                  ? "border-rose-500 bg-rose-500/15 text-rose-300"
                  : "border-stone-800 bg-stone-900 text-stone-300 hover:border-stone-700"
              }`}
            >
              <VegIndicator isVeg={false} />
              Non-Veg Only
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                activeCategory === category
                  ? "bg-amber-500 text-stone-950"
                  : "border border-stone-800 bg-stone-900/70 text-stone-300 hover:border-stone-700 hover:text-stone-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        {filteredMenu.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-stone-800 bg-stone-900/50 p-12 text-center">
            <p className="text-stone-400">No dishes match your current filter.</p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setDietFilter("all");
                setSearchQuery("");
              }}
              className="mt-4 rounded-lg bg-amber-500 px-4 py-2 text-sm font-bold text-stone-950 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredMenu.map((item) => {
              const qty = getItemQty(item.id);
              return (
                <div
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-stone-800/90 bg-stone-900/60 p-5 transition hover:border-amber-500/40 hover:bg-stone-900"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <VegIndicator isVeg={item.isVeg} />
                        <h3 className="text-lg font-bold text-stone-100">
                          {item.name}
                        </h3>
                      </div>
                      {item.badge && (
                        <span className="shrink-0 rounded-md bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-stone-400">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-stone-800/80 pt-4">
                    <span className="text-lg font-bold text-stone-50">
                      ₹{item.price}
                    </span>

                    {qty === 0 ? (
                      <button
                        onClick={() => addToCart(item)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm font-bold text-amber-300 transition hover:bg-amber-500 hover:text-stone-950 cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                        Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-3 rounded-xl bg-amber-500 px-2 py-1.5 text-stone-950">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="flex h-6 w-6 items-center justify-center rounded-lg bg-stone-950/15 hover:bg-stone-950/25 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-4 text-center text-sm font-extrabold">
                          {qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-lg bg-stone-950/15 hover:bg-stone-950/25 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Ambience & Chef's Philosophy Section */}
      <section
        id="experience"
        className="border-y border-stone-800/80 bg-stone-900/40 py-20"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
              <img
                src={RESTAURANT_CONFIG.ambienceImage}
                alt="Restaurant dining interior"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>
            <div className="mt-8 overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
              <img
                src={RESTAURANT_CONFIG.specialImage}
                alt="Wood fired platter"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              The Saffron &amp; Ember Experience
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-stone-50 sm:text-4xl">
              Live charcoal hearth, warm lighting, zero rush.
            </h2>
            <p className="mt-4 leading-relaxed text-stone-300">
              Whether it is a quiet date night on our fairy-lit terrace or a family
              Sunday feast, every gravy is slow-cooked from scratch using whole
              hand-roasted spices—never pre-made pastes.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-stone-800 pt-6">
              <div>
                <p className="font-serif text-2xl font-bold text-amber-400">24 Hr</p>
                <p className="mt-1 text-xs text-stone-400">Slow-Simmered Dal</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-amber-400">100%</p>
                <p className="mt-1 text-xs text-stone-400">Charcoal Tandoor</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-amber-400">0%</p>
                <p className="mt-1 text-xs text-stone-400">Direct Order Markup</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instant Table Reservation Section */}
      <section id="reserve" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid grid-cols-1 gap-10 rounded-3xl border border-stone-800 bg-stone-900/60 p-6 sm:p-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Instant Table Booking
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-stone-50">
              Reserve your table in 15 seconds.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              Skip the weekend waiting line. Choose your preferred seating zone and
              get instant confirmation right here or over WhatsApp.
            </p>

            <div className="mt-8 space-y-4 text-sm text-stone-300">
              <div className="rounded-xl border border-stone-800 bg-stone-950/70 p-4">
                <p className="font-semibold text-stone-100">Seating Zones Available</p>
                <p className="mt-1 text-xs text-stone-400">
                  Indoor Hearth Dining • Open Terrace • Private Group Booth (up to 12)
                </p>
              </div>
              <div className="rounded-xl border border-stone-800 bg-stone-950/70 p-4">
                <p className="font-semibold text-stone-100">Group Events &amp; Birthdays</p>
                <p className="mt-1 text-xs text-stone-400">
                  Complimentary custom dessert platter for parties of 6 or more.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {confirmedBooking ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-400" />
                <h3 className="mt-4 font-serif text-2xl font-bold text-stone-50">
                  Table Reserved!
                </h3>
                <p className="mt-1 text-sm text-emerald-300">
                  Booking ID: <strong>{confirmedBooking.id}</strong>
                </p>

                <div className="mt-6 w-full max-w-md space-y-2 rounded-xl border border-stone-800 bg-stone-950/80 p-4 text-left text-sm text-stone-300">
                  <p>
                    <span className="text-stone-500">Guest:</span> {confirmedBooking.name} (
                    {confirmedBooking.phone})
                  </p>
                  <p>
                    <span className="text-stone-500">When:</span> {confirmedBooking.date} at{" "}
                    {confirmedBooking.time}
                  </p>
                  <p>
                    <span className="text-stone-500">Party:</span> {confirmedBooking.guests}{" "}
                    Guests • {confirmedBooking.seating}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={sendBookingToWhatsApp}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-stone-950 hover:bg-amber-400 cursor-pointer"
                  >
                    Confirm on WhatsApp
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setConfirmedBooking(null)}
                    className="rounded-xl border border-stone-700 px-5 py-2.5 text-sm font-semibold text-stone-200 hover:bg-stone-800 cursor-pointer"
                  >
                    Book Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReservation} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={booking.name}
                      onChange={(e) =>
                        setBooking({ ...booking, name: e.target.value })
                      }
                      placeholder="e.g., Kabir Verma"
                      className="w-full rounded-xl border border-stone-800 bg-stone-950 px-4 py-2.5 text-sm text-stone-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={booking.phone}
                      onChange={(e) =>
                        setBooking({ ...booking, phone: e.target.value })
                      }
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-stone-800 bg-stone-950 px-4 py-2.5 text-sm text-stone-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      required
                      value={booking.date}
                      onChange={(e) =>
                        setBooking({ ...booking, date: e.target.value })
                      }
                      className="w-full rounded-xl border border-stone-800 bg-stone-950 px-3.5 py-2.5 text-sm text-stone-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Guests
                    </label>
                    <div className="relative">
                      <Users className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
                      <select
                        value={booking.guests}
                        onChange={(e) =>
                          setBooking({ ...booking, guests: Number(e.target.value) })
                        }
                        className="w-full rounded-xl border border-stone-800 bg-stone-950 py-2.5 pl-9 pr-3 text-sm text-stone-100 focus:border-amber-500 focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Seating
                    </label>
                    <select
                      value={booking.seating}
                      onChange={(e) =>
                        setBooking({ ...booking, seating: e.target.value })
                      }
                      className="w-full rounded-xl border border-stone-800 bg-stone-950 px-3.5 py-2.5 text-sm text-stone-100 focus:border-amber-500 focus:outline-none"
                    >
                      <option value="Indoor">Indoor Dining</option>
                      <option value="Terrace">Open Terrace</option>
                      <option value="Private Booth">Private Booth</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-stone-400">
                    Select Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setBooking({ ...booking, time: slot })}
                        className={`rounded-xl border py-2 text-xs font-semibold transition cursor-pointer ${
                          booking.time === slot
                            ? "border-amber-500 bg-amber-500 text-stone-950"
                            : "border-stone-800 bg-stone-950 text-stone-300 hover:border-stone-700"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-amber-500 py-3.5 text-sm font-bold text-stone-950 transition hover:bg-amber-400 cursor-pointer"
                >
                  Confirm Table Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section
        id="reviews"
        className="border-t border-stone-800/80 bg-stone-900/30 py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Guest Love
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-stone-50">
              Loved by Delhi foodies
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <div
                key={review.name}
                className="rounded-2xl border border-stone-800 bg-stone-900/70 p-6"
              >
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-stone-300">
                  “{review.text}”
                </p>
                <div className="mt-5 border-t border-stone-800 pt-4">
                  <p className="text-sm font-bold text-stone-100">{review.name}</p>
                  <p className="text-xs text-stone-500">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-800 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-stone-400 sm:flex-row sm:px-6">
          <div>
            <span className="font-serif text-lg font-bold text-stone-100">
              {RESTAURANT_CONFIG.name}
            </span>
            <span className="ml-2 text-xs text-stone-500">
              • {RESTAURANT_CONFIG.location}
            </span>
          </div>
          <p className="text-xs text-stone-500">
            Interactive Restaurant Demo built with React &amp; Tailwind by{" "}
            <span className="font-semibold text-amber-400">Prince.dev</span>
          </p>
        </div>
      </footer>

      {/* Floating Bottom Cart Bar (appears when items are added) */}
      {totalItems > 0 && !isCartOpen && (
        <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-md -translate-x-1/2">
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-amber-500 px-5 py-3.5 text-stone-950 shadow-2xl shadow-amber-500/20 transition hover:bg-amber-400 cursor-pointer"
          >
            <div className="flex items-center gap-3 text-left">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-950/15 font-extrabold">
                {totalItems}
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-80">
                  Your Order
                </p>
                <p className="text-sm font-extrabold">₹{grandTotal} (incl. GST)</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-extrabold">
              View Cart <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      )}

      {/* Slide-Over Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
          />

          <aside className="relative flex h-full w-full max-w-md flex-col border-l border-stone-800 bg-stone-950 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-800 px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-amber-400" />
                <h2 className="font-serif text-xl font-bold text-stone-50">
                  Your Order ({totalItems})
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-800 text-stone-400 hover:text-stone-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <UtensilsCrossed className="h-12 w-12 text-stone-700" />
                <p className="mt-4 font-semibold text-stone-300">
                  Your plate is empty
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  Add dishes from the menu to place a direct zero-commission order.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-6 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-stone-950 cursor-pointer"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  {/* Cart Items */}
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-stone-800 bg-stone-900/70 p-3.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <VegIndicator isVeg={item.isVeg} />
                            <p className="truncate text-sm font-semibold text-stone-100">
                              {item.name}
                            </p>
                          </div>
                          <p className="mt-1 text-xs text-stone-400">
                            ₹{item.price} × {item.qty} ={" "}
                            <strong className="text-stone-200">
                              ₹{item.price * item.qty}
                            </strong>
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-stone-700 bg-stone-950 text-stone-200 hover:border-amber-500 cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-5 text-center text-sm font-bold">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-stone-700 bg-stone-950 text-stone-200 hover:border-amber-500 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Clear Cart */}
                  <button
                    onClick={() => setCart([])}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear all items
                  </button>

                  {/* Delivery / Dine-in Toggle & Customer Info */}
                  <form
                    id="whatsappOrderForm"
                    onSubmit={handleWhatsAppOrder}
                    className="mt-6 space-y-3 border-t border-stone-800 pt-5"
                  >
                    <div className="grid grid-cols-2 gap-2 rounded-xl border border-stone-800 bg-stone-900 p-1">
                      <button
                        type="button"
                        onClick={() => setOrderMode("delivery")}
                        className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                          orderMode === "delivery"
                            ? "bg-amber-500 text-stone-950"
                            : "text-stone-400 hover:text-stone-200"
                        }`}
                      >
                        Home Delivery
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderMode("dine-in")}
                        className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                          orderMode === "dine-in"
                            ? "bg-amber-500 text-stone-950"
                            : "text-stone-400 hover:text-stone-200"
                        }`}
                      >
                        Dine-In Table
                      </button>
                    </div>

                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-stone-800 bg-stone-900 px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-500 focus:border-amber-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder={
                        orderMode === "delivery"
                          ? "Delivery Address / Landmark"
                          : "Table Number (e.g., Table 4)"
                      }
                      className="w-full rounded-xl border border-stone-800 bg-stone-900 px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-500 focus:border-amber-500 focus:outline-none"
                    />
                  </form>
                </div>

                {/* Bill Summary & Submit */}
                <div className="border-t border-stone-800 bg-stone-900/70 p-5">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-stone-400">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>GST (5%)</span>
                      <span>₹{gst}</span>
                    </div>
                    <div className="flex justify-between border-t border-stone-800 pt-2 text-base font-bold text-stone-50">
                      <span>Total</span>
                      <span className="text-amber-400">₹{grandTotal}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    form="whatsappOrderForm"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3.5 text-sm font-extrabold text-stone-950 transition hover:bg-amber-400 cursor-pointer"
                  >
                    Place Order on WhatsApp
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}