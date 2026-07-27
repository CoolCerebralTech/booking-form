import React, { useState } from "react";
import {
  ChevronLeft, ChevronDown, Check,
  Home, Building2, Landmark, ClipboardList, Briefcase,
  Globe, Radio, Laptop, Cable,
  Droplets, Wrench, Truck, Car,
  Sparkles, Zap, Hammer, Trees, Paintbrush, Settings,
  Calendar, Clock, DollarSign,
  Smartphone, CreditCard, Banknote,
  X, Search, Plus, Bell, TrendingUp, Wallet, User,
} from "lucide-react";

/* ---------- sectors ---------- */
const SECTORS = {
  hospitality:  { label: "Hospitality",      color: "#d4a24c" },
  workspace:    { label: "Workspace",         color: "#5b8def" },
  connectivity: { label: "Connectivity",      color: "#9b7ee8" },
  auto:         { label: "Auto & Transport",  color: "#4dc4d9" },
  home:         { label: "Home Services",     color: "#35c48a" },
};

/* ---------- categories ---------- */
const CATEGORIES = [
  { id: "airbnb",      label: "Airbnb & Short-Term Rental",   icon: Home,          sector: "hospitality"  },
  { id: "hotel",       label: "Hotel & Hospitality",          icon: Landmark,      sector: "hospitality"  },
  { id: "office",      label: "Office & Conference Space",    icon: Building2,     sector: "workspace"    },
  { id: "meeting",     label: "Meeting Room Booking",         icon: ClipboardList, sector: "workspace"    },
  { id: "coworking",   label: "Coworking Space",              icon: Briefcase,     sector: "workspace"    },
  { id: "isp",         label: "ISP / Internet Service",       icon: Globe,         sector: "connectivity" },
  { id: "telecom",     label: "Telecommunications",           icon: Radio,         sector: "connectivity" },
  { id: "it",          label: "IT Services & Support",        icon: Laptop,        sector: "connectivity" },
  { id: "networking",  label: "Networking Services",           icon: Cable,         sector: "connectivity" },
  { id: "carwash",     label: "Car Wash",                      icon: Droplets,      sector: "auto"         },
  { id: "garage",      label: "Garage & Car Repair",          icon: Wrench,        sector: "auto"         },
  { id: "delivery",    label: "Delivery & Transportation",    icon: Truck,         sector: "auto"         },
  { id: "transport",   label: "Transportation Services",      icon: Car,           sector: "auto"         },
  { id: "cleaning",    label: "Cleaning Services",            icon: Sparkles,      sector: "home"         },
  { id: "plumbing",    label: "Plumbing",                      icon: Droplets,      sector: "home"         },
  { id: "electrical",  label: "Electrical",                   icon: Zap,           sector: "home"         },
  { id: "carpentry",   label: "Carpentry",                    icon: Hammer,        sector: "home"         },
  { id: "landscaping", label: "Landscaping",                  icon: Trees,         sector: "home"         },
  { id: "painting",    label: "Painting",                     icon: Paintbrush,    sector: "home"         },
  { id: "general",     label: "General Repair",               icon: Settings,       sector: "home"         },
];

const catById = (id) => CATEGORIES.find((c) => c.id === id);

/* ---------- payment methods ---------- */
const PAY_METHODS = [
  { id: "mpesa", label: "M-Pesa", icon: Smartphone },
  { id: "card",  label: "Card",    icon: CreditCard },
  { id: "cash",  label: "Cash",    icon: Banknote  },
];

/* ---------- demo listings ---------- */
const DEMO_LISTINGS = [
  { id: "l1", name: "Sparkle Wash Kilimani",         categoryId: "carwash",    price: 800,  unit: "per wash",   status: "active", bookings: 34, methods: ["mpesa", "cash"] },
  { id: "l2", name: "Kilifi Beach Cottage",          categoryId: "airbnb",     price: 6500, unit: "per night",  status: "active", bookings: 12, methods: ["mpesa", "card"] },
  { id: "l3", name: "Westlands Executive Suite",     categoryId: "office",     price: 3500, unit: "per day",    status: "active", bookings: 8,  methods: ["mpesa", "card"] },
  { id: "l4", name: "Boardroom @ Two Rivers",        categoryId: "meeting",    price: 2000, unit: "per hour",   status: "active", bookings: 21, methods: ["mpesa", "card", "cash"] },
  { id: "l5", name: "Sarit Coworking Hub",           categoryId: "coworking", price: 1200, unit: "per day",    status: "draft",  bookings: 0,  methods: ["mpesa"] },
  { id: "l6", name: "Zoku Fiber Install Crew",       categoryId: "isp",       price: 4500, unit: "per install",status: "active", bookings: 6,  methods: ["mpesa", "card"] },
  { id: "l7", name: "Garage Express Ngong Rd",       categoryId: "garage",    price: 3000, unit: "per job",    status: "active", bookings: 15, methods: ["mpesa", "cash"] },
  { id: "l8", name: "Nyumbani Cleaning Co.",         categoryId: "cleaning",  price: 1500, unit: "per visit",  status: "active", bookings: 27, methods: ["mpesa", "cash"] },
];

const kes = (n) => `KSh ${Number(n).toLocaleString("en-KE")}`;

/* ====================================================================
   Dashboard
==================================================================== */
function Dashboard({ listings, onNewListing }) {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("all");

  const activeCount   = listings.filter((l) => l.status === "active").length;
  const totalBookings = listings.reduce((s, l) => s + l.bookings, 0);
  const revenue       = listings.reduce((s, l) => s + l.price * l.bookings, 0);

  const filtered = listings.filter((l) => {
    const cat = catById(l.categoryId);
    const matchesSector = sector === "all" || cat.sector === sector;
    const matchesQuery  =
      l.name.toLowerCase().includes(query.toLowerCase()) ||
      cat.label.toLowerCase().includes(query.toLowerCase());
    return matchesSector && matchesQuery;
  });

  return (
    <div className="flex flex-col h-full">
      {/* header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4 shrink-0">
        <div>
          <h1 className="display text-lg font-semibold tracking-wide">PayMate</h1>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            Nairobi · Business Console
          </p>
        </div>
        <button
          className="relative w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
        >
          <Bell size={15} style={{ color: "var(--text-muted)" }} />
          <span
            className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--accent)" }}
          />
        </button>
      </div>

      {/* stats */}
      <div className="grid grid-cols-3 gap-2.5 px-5 shrink-0">
        <div
          className="rounded-xl px-3 py-3 flex flex-col gap-1"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <span className="text-[10px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            Listings
          </span>
          <span className="display text-lg font-semibold">{activeCount}</span>
        </div>
        <div
          className="rounded-xl px-3 py-3 flex flex-col gap-1"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <span className="text-[10px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            Bookings
          </span>
          <span className="display text-lg font-semibold flex items-center gap-1">
            {totalBookings}
            <TrendingUp size={12} style={{ color: "var(--accent)" }} />
          </span>
        </div>
        <div
          className="rounded-xl px-3 py-3 flex flex-col gap-1"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <span className="text-[10px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            Revenue
          </span>
          <span className="mono text-sm font-semibold" style={{ color: "var(--gold)" }}>
            {kes(revenue)}
          </span>
        </div>
      </div>

      {/* search */}
      <div className="px-5 mt-4 shrink-0">
        <div className="field-input rounded-lg flex items-center gap-2 px-3 py-2.5">
          <Search size={14} style={{ color: "var(--text-muted)" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search listings..."
            className="bg-transparent text-sm outline-none w-full"
            style={{ color: "var(--text)" }}
          />
        </div>
      </div>

      {/* sector chips — horizontal scroll, chips never shrink */}
      <div className="flex gap-2 px-5 mt-3 overflow-x-auto scrollbar-thin pb-1 shrink-0">
        <button
          onClick={() => setSector("all")}
          className="chip-btn shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium"
          style={{
            background: sector === "all" ? "var(--accent)" : "var(--surface-2)",
            color: sector === "all" ? "#0c1410" : "var(--text-muted)",
            border: sector === "all" ? "1px solid var(--accent)" : "1px solid var(--border)",
          }}
        >
          All
        </button>
        {Object.entries(SECTORS).map(([key, s]) => (
          <button
            key={key}
            onClick={() => setSector(key)}
            className="chip-btn shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5"
            style={{
              background: "var(--surface-2)",
              border: sector === key ? `1px solid ${s.color}` : "1px solid var(--border)",
              color: sector === key ? "var(--text)" : "var(--text-muted)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: s.color }} />
            {s.label}
          </button>
        ))}
      </div>

      {/* listings — scrolls, leaves room for nav + FAB */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-5 mt-3 pb-28 flex flex-col gap-2.5">
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              No listings match your search.
            </p>
          </div>
        )}
        {filtered.map((l, i) => {
          const cat = catById(l.categoryId);
          const Icon = cat.icon;
          const sectorColor = SECTORS[cat.sector].color;
          return (
            <div
              key={l.id}
              className="listing-card slide-in rounded-xl px-3.5 py-3.5 flex items-center gap-3"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderLeft: `3px solid ${sectorColor}`,
                animationDelay: `${i * 30}ms`,
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: `${sectorColor}22` }}
              >
                <Icon size={17} style={{ color: sectorColor }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{l.name}</p>
                <p className="text-xs truncate mt-0.5" style={{ color: "var(--text-muted)" }}>
                  {cat.label}
                </p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span
                    className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full"
                    style={{
                      background: l.status === "active" ? "rgba(53,196,138,0.12)" : "rgba(139,143,163,0.12)",
                      color: l.status === "active" ? "var(--accent)" : "var(--text-muted)",
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: l.status === "active" ? "var(--accent)" : "var(--text-muted)" }}
                    />
                    {l.status === "active" ? "Active" : "Draft"}
                  </span>
                  {l.bookings > 0 && (
                    <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                      {l.bookings} bookings
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="mono text-sm font-semibold" style={{ color: "var(--gold)" }}>
                  {kes(l.price)}
                </span>
                <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{l.unit}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAB — sits above the bottom nav */}
      <button
        onClick={onNewListing}
        className="fab-btn absolute right-5 bottom-20 w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-10"
        style={{ background: "var(--accent)", color: "#0c1410" }}
      >
        <Plus size={22} />
      </button>

      {/* bottom nav */}
      <div
        className="shrink-0 flex items-center justify-around py-3 px-5 border-t"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        {[
          { icon: Home,    label: "Home",     active: true  },
          { icon: Calendar,label: "Bookings", active: false },
          { icon: Wallet,  label: "Wallet",   active: false },
          { icon: User,    label: "Profile",  active: false },
        ].map(({ icon: Icon, label, active }) => (
          <div
            key={label}
            className="nav-item flex flex-col items-center gap-1"
            style={{ color: active ? "var(--accent)" : "var(--text-muted)" }}
          >
            <Icon size={18} />
            <span className="text-[10px] font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ====================================================================
   Booking / listing creation form
==================================================================== */
function BookingForm({ onBack, onCreate }) {
  const [name, setName]               = useState("");
  const [category, setCategory]       = useState(null);
  const [showPicker, setShowPicker]   = useState(false);
  const [description, setDescription] = useState("");
  const [duration, setDuration]       = useState(1);
  const [durationUnit, setDurationUnit] = useState("Hours");
  const [date, setDate]               = useState("");
  const [time, setTime]               = useState("");
  const [price, setPrice]             = useState("");
  const [methods, setMethods]         = useState(["mpesa"]);
  const [errors, setErrors]           = useState({});
  const [submitted, setSubmitted]     = useState(false);

  const toggleMethod = (id) => {
    setMethods((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Service name is required";
    if (!category) e.category = "Select a category";
    if (!duration || duration < 1) e.duration = "Duration must be at least 1";
    if (!date) e.date = "Pick a date";
    if (!price || Number(price) <= 0) e.price = "Enter a valid price";
    if (methods.length === 0) e.methods = "Select at least one payment method";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onCreate({
      id: `l${Date.now()}`,
      name: name.trim(),
      categoryId: category.id,
      price: Number(price),
      unit: durationUnit === "Hours" ? "per hour" : "per day",
      status: "active",
      bookings: 0,
      methods,
    });
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setCategory(null);
    setDescription("");
    setDuration(1);
    setDurationUnit("Hours");
    setDate("");
    setTime("");
    setPrice("");
    setMethods(["mpesa"]);
    setErrors({});
    setSubmitted(false);
  };

  const CategoryIcon = category?.icon;

  return (
    <div className="flex flex-col h-full">
      {/* header */}
      <div
        className="flex items-center justify-between px-5 py-4 border-b shrink-0"
        style={{ borderColor: "var(--border)" }}
      >
        <button onClick={onBack} style={{ color: "var(--text-muted)" }}>
          <ChevronLeft size={20} />
        </button>
        <h1 className="display text-sm font-semibold tracking-wide">New Service Listing</h1>
        <button style={{ color: "var(--text-muted)" }}>
          <ChevronLeft size={20} className="opacity-0" />
        </button>
      </div>

      {submitted ? (
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center gap-3 pop-in">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ background: "rgba(53,196,138,0.15)" }}
          >
            <Check size={26} style={{ color: "var(--accent)" }} />
          </div>
          <p className="display text-base font-semibold">Listing created</p>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {name} · {category?.label}
          </p>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {duration} {durationUnit.toLowerCase()} · {date}
            {time ? ` at ${time}` : ""}
          </p>
          <p className="mono text-xl font-semibold mt-2" style={{ color: "var(--gold)" }}>
            {kes(price)}
          </p>
          <div className="w-full flex flex-col gap-2 mt-4">
            <button
              onClick={onBack}
              className="submit-btn w-full py-3.5 rounded-xl text-sm font-semibold"
              style={{ background: "var(--accent)", color: "#0c1410" }}
            >
              Back to dashboard
            </button>
            <button
              onClick={resetForm}
              className="submit-btn w-full py-3 rounded-xl text-sm font-semibold"
              style={{ background: "var(--surface-2)", border: "1px solid var(--border)", color: "var(--text)" }}
            >
              Create another
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-5 flex flex-col gap-6">
          {/* basic info */}
          <section className="flex flex-col gap-3">
            <h2 className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              Basic Info
            </h2>
            <div>
              <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>Service name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Premium Car Wash Package"
                className={`field-input w-full px-3.5 py-3 rounded-lg text-sm ${errors.name ? "err" : ""}`}
              />
              {errors.name && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.name}</p>}
            </div>
            <div>
              <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>Category</label>
              <button
                onClick={() => setShowPicker(true)}
                className={`field-input w-full px-3.5 py-3 rounded-lg text-sm flex items-center justify-between ${errors.category ? "err" : ""}`}
              >
                <span className="flex items-center gap-2" style={{ color: category ? "var(--text)" : "var(--text-muted)" }}>
                  {CategoryIcon && <CategoryIcon size={15} style={{ color: "var(--accent)" }} />}
                  {category ? category.label : "Select category"}
                </span>
                <ChevronDown size={15} style={{ color: "var(--text-muted)" }} />
              </button>
              {errors.category && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.category}</p>}
            </div>
            <div>
              <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Details, what's included, cancellation policy..."
                rows={3}
                className="field-input w-full px-3.5 py-3 rounded-lg text-sm resize-none"
              />
            </div>
          </section>

          {/* duration */}
          <section className="flex flex-col gap-3">
            <h2 className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              Duration
            </h2>
            <div className="flex items-center gap-3">
              <div
                className="flex items-center gap-2 rounded-lg px-2 py-1.5"
                style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
              >
                <button
                  onClick={() => setDuration((d) => Math.max(1, d - 1))}
                  className="stepper-btn w-8 h-8 rounded-md flex items-center justify-center text-lg"
                  style={{ background: "var(--bg)" }}
                >−</button>
                <span className="mono text-sm w-8 text-center">{duration}</span>
                <button
                  onClick={() => setDuration((d) => d + 1)}
                  className="stepper-btn w-8 h-8 rounded-md flex items-center justify-center text-lg"
                  style={{ background: "var(--bg)" }}
                >+</button>
              </div>
              <div className="flex gap-1.5 flex-1">
                {["Hours", "Days"].map((u) => (
                  <button
                    key={u}
                    onClick={() => setDurationUnit(u)}
                    className="pay-chip flex-1 py-2.5 rounded-lg text-xs font-medium"
                    style={{
                      background: durationUnit === u ? "rgba(53,196,138,0.12)" : "var(--surface-2)",
                      border: durationUnit === u ? "1px solid var(--accent-dim)" : "1px solid var(--border)",
                      color: durationUnit === u ? "var(--accent)" : "var(--text-muted)",
                    }}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
            {errors.duration && <p className="text-xs" style={{ color: "var(--danger)" }}>{errors.duration}</p>}
          </section>

          {/* schedule */}
          <section className="flex flex-col gap-3">
            <h2 className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              Schedule
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs mb-1.5 flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                  <Calendar size={11} /> Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={`field-input w-full px-3 py-3 rounded-lg text-sm ${errors.date ? "err" : ""}`}
                />
              </div>
              <div>
                <label className="text-xs mb-1.5 flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                  <Clock size={11} /> Time
                </label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="field-input w-full px-3 py-3 rounded-lg text-sm"
                />
              </div>
            </div>
            {errors.date && <p className="text-xs" style={{ color: "var(--danger)" }}>{errors.date}</p>}
          </section>

          {/* pricing & payment */}
          <section className="flex flex-col gap-3">
            <h2 className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              Pricing & Payment
            </h2>
            <div>
              <label className="text-xs mb-1.5 flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                <DollarSign size={11} /> Price (KSh)
              </label>
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ""))}
                placeholder="1500"
                className={`field-input mono w-full px-3.5 py-3 rounded-lg text-sm ${errors.price ? "err" : ""}`}
              />
              {errors.price && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.price}</p>}
            </div>
            <div>
              <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>
                Accepted payment methods
              </label>
              <div className="grid grid-cols-3 gap-2">
                {PAY_METHODS.map((m) => {
                  const Icon = m.icon;
                  const active = methods.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      onClick={() => toggleMethod(m.id)}
                      className="pay-chip flex flex-col items-center gap-1.5 py-2.5 rounded-lg text-xs font-medium"
                      style={{
                        background: active ? "rgba(53,196,138,0.12)" : "var(--surface-2)",
                        border: active ? "1px solid var(--accent-dim)" : "1px solid var(--border)",
                        color: active ? "var(--accent)" : "var(--text-muted)",
                      }}
                    >
                      <Icon size={16} />
                      {m.label}
                    </button>
                  );
                })}
              </div>
              {errors.methods && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.methods}</p>}
            </div>
          </section>
        </div>
      )}

      {/* footer action */}
      {!submitted && (
        <div className="px-5 py-4 border-t shrink-0" style={{ borderColor: "var(--border)" }}>
          <button
            onClick={handleSubmit}
            className="submit-btn w-full py-3.5 rounded-xl text-sm font-semibold"
            style={{ background: "var(--accent)", color: "#0c1410" }}
          >
            Create listing
          </button>
        </div>
      )}

      {/* category picker overlay */}
      {showPicker && (
        <div
          className="fade-in fixed inset-0 flex items-end justify-center z-50"
          style={{ background: "rgba(0,0,0,0.6)" }}
          onClick={() => setShowPicker(false)}
        >
          <div
            className="sheet-up w-full max-w-md rounded-t-2xl flex flex-col"
            style={{ background: "var(--surface)", maxHeight: "75vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between px-5 py-4 border-b shrink-0"
              style={{ borderColor: "var(--border)" }}
            >
              <h3 className="display text-sm font-semibold">Select Category</h3>
              <button onClick={() => setShowPicker(false)} style={{ color: "var(--text-muted)" }}>
                <X size={18} />
              </button>
            </div>
            <div className="overflow-y-auto scrollbar-thin py-2">
              {CATEGORIES.map((c) => {
                const Icon = c.icon;
                const active = category?.id === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      setCategory(c);
                      setShowPicker(false);
                      setErrors((e) => ({ ...e, category: undefined }));
                    }}
                    className="cat-row w-full flex items-center gap-3 px-5 py-3 text-sm text-left"
                    style={{ color: active ? "var(--accent)" : "var(--text)" }}
                  >
                    <Icon size={16} style={{ color: active ? "var(--accent)" : "var(--text-muted)" }} />
                    {c.label}
                    {active && <Check size={14} className="ml-auto" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ====================================================================
   App shell
==================================================================== */
export default function App() {
  const [view, setView] = useState("dashboard");
  const [listings, setListings] = useState(DEMO_LISTINGS);

  const handleCreate = (listing) => setListings((prev) => [listing, ...prev]);

  return (
    <>
      <style>{`
        :root {
          --bg: #12141a;
          --surface: #191c24;
          --surface-2: #20232d;
          --border: #2a2e3a;
          --accent: #35c48a;
          --accent-dim: #1f7a56;
          --gold: #d4a24c;
          --text: #edeef2;
          --text-muted: #8b8fa3;
          --danger: #e5484d;
        }
        .mono    { font-family: 'IBM Plex Mono', ui-monospace, monospace; }
        .display { font-family: 'Sora', 'Inter', system-ui, sans-serif; }
        .bk-root { background: var(--bg); color: var(--text); }
        .scrollbar-thin::-webkit-scrollbar { width: 6px; height: 6px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
        .field-input { background: var(--surface-2); border: 1px solid var(--border); color: var(--text); transition: border-color 150ms ease; }
        .field-input:focus { border-color: var(--accent); outline: none; }
        .field-input.err { border-color: var(--danger); }
        .cat-row     { transition: background 120ms ease; }
        .cat-row:hover { background: var(--surface-2); }
        .stepper-btn { transition: background 120ms ease, transform 100ms ease; }
        .stepper-btn:active { transform: scale(0.9); }
        .pay-chip   { transition: all 150ms ease; white-space: nowrap; }
        .submit-btn { transition: transform 100ms ease, box-shadow 150ms ease; }
        .submit-btn:not(:disabled):hover { transform: translateY(-1px); box-shadow: 0 8px 24px -8px rgba(53,196,138,0.5); }
        .chip-btn { transition: all 150ms ease; }
        .listing-card { transition: border-color 150ms ease, transform 100ms ease; }
        .listing-card:active { transform: scale(0.985); }
        .fab-btn { transition: transform 100ms ease, box-shadow 150ms ease; }
        .fab-btn:hover { transform: translateY(-1px); box-shadow: 0 10px 28px -8px rgba(53,196,138,0.55); }
        .nav-item { transition: color 120ms ease; }
        @keyframes sheet-up { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .sheet-up { animation: sheet-up 220ms cubic-bezier(0.22,1,0.36,1); }
        @keyframes pop-in { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
        .pop-in { animation: pop-in 320ms cubic-bezier(0.34,1.56,0.64,1); }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .fade-in { animation: fade-in 180ms ease; }
        @keyframes slide-in { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: translateX(0); } }
        .slide-in { animation: slide-in 260ms cubic-bezier(0.22,1,0.36,1) both; }
        input:focus-visible, button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          .sheet-up, .pop-in, .fade-in, .slide-in, .stepper-btn, .submit-btn, .fab-btn, .listing-card {
            animation: none !important; transition: none !important;
          }
        }
      `}</style>

      <div
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}
        className="bk-root w-full h-screen flex justify-center"
      >
        <div className="relative w-full max-w-md h-full flex flex-col" style={{ background: "var(--bg)" }}>
          {view === "dashboard" ? (
            <Dashboard listings={listings} onNewListing={() => setView("form")} />
          ) : (
            <BookingForm
              onBack={() => setView("dashboard")}
              onCreate={handleCreate}
            />
          )}
        </div>
      </div>
    </>
  );
}
