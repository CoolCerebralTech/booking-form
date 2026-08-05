import React, { useState, useEffect } from "react";
import {
  ChevronLeft, ChevronDown, Check,
  Home, Building2, Landmark, ClipboardList, Briefcase,
  Globe, Radio, Laptop, Cable,
  Droplets, Wrench, Truck, Car,
  Sparkles, Zap, Hammer, Trees, Paintbrush, Settings,
  Calendar, Clock, DollarSign,
  Smartphone, CreditCard, Banknote,
  X, Search, Plus, Bell, TrendingUp, Wallet, User, Sun, Moon, Monitor,
} from "lucide-react";

/* ---------- Sectors ---------- */
const SECTORS = {
  hospitality:  { label: "Hospitality",      color: "#FF9500" },
  workspace:    { label: "Workspace",        color: "#007AFF" },
  connectivity: { label: "Connectivity",      color: "#AF52DE" },
  auto:         { label: "Auto & Transport",  color: "#5AC8FA" },
  home:         { label: "Home Services",     color: "#34C759" },
};

/* ---------- Categories ---------- */
const CATEGORIES = [
  { id: "airbnb",      label: "Airbnb & Short-Term Rental",   icon: Home,           sector: "hospitality"  },
  { id: "hotel",       label: "Hotel & Hospitality",          icon: Landmark,       sector: "hospitality"  },
  { id: "office",      label: "Office & Conference Space",    icon: Building2,      sector: "workspace"    },
  { id: "meeting",     label: "Meeting Room Booking",         icon: ClipboardList,  sector: "workspace"    },
  { id: "coworking",   label: "Coworking Space",              icon: Briefcase,      sector: "workspace"    },
  { id: "isp",         label: "ISP / Internet Service",       icon: Globe,          sector: "connectivity" },
  { id: "telecom",     label: "Telecommunications",           icon: Radio,          sector: "connectivity" },
  { id: "it",          label: "IT Services & Support",        icon: Laptop,         sector: "connectivity" },
  { id: "networking",  label: "Networking Services",           icon: Cable,          sector: "connectivity" },
  { id: "carwash",     label: "Car Wash",                      icon: Droplets,       sector: "auto"         },
  { id: "garage",      label: "Garage & Car Repair",          icon: Wrench,         sector: "auto"         },
  { id: "delivery",    label: "Delivery & Transportation",    icon: Truck,          sector: "auto"         },
  { id: "transport",   label: "Transportation Services",      icon: Car,            sector: "auto"         },
  { id: "cleaning",    label: "Cleaning Services",            icon: Sparkles,       sector: "home"         },
  { id: "plumbing",    label: "Plumbing",                      icon: Droplets,       sector: "home"         },
  { id: "electrical",  label: "Electrical",                   icon: Zap,            sector: "home"         },
  { id: "carpentry",   label: "Carpentry",                    icon: Hammer,         sector: "home"         },
  { id: "landscaping", label: "Landscaping",                  icon: Trees,          sector: "home"         },
  { id: "painting",    label: "Painting",                     icon: Paintbrush,     sector: "home"         },
  { id: "general",     label: "General Repair",               icon: Settings,        sector: "home"         },
];

const catById = (id) => CATEGORIES.find((c) => c.id === id);

/* ---------- Payment Methods ---------- */
const PAY_METHODS = [
  { id: "mpesa", label: "M-Pesa", icon: Smartphone },
  { id: "card",  label: "Card",    icon: CreditCard },
  { id: "cash",  label: "Cash",    icon: Banknote  },
];

/* ---------- Demo Listings / Bookings ---------- */
const DEMO_LISTINGS = [
  { id: "l1", name: "Sparkle Wash Kilimani",     categoryId: "carwash",   price: 800,  unit: "per wash",    status: "active", bookings: 34, methods: ["mpesa", "cash"], desc: "High quality hand wash, vacuuming, and body wax. Average turnaround time 45 minutes." },
  { id: "l2", name: "Kilifi Beach Cottage",      categoryId: "airbnb",    price: 6500, unit: "per night",   status: "active", bookings: 12, methods: ["mpesa", "card"], desc: "Beautiful 2-bedroom cottage right on the beach. Perfect private retreat with high-speed internet and security." },
  { id: "l3", name: "Westlands Executive Suite", categoryId: "office",    price: 3500, unit: "per day",     status: "active", bookings: 8,  methods: ["mpesa", "card"], desc: "Fully serviced, premium corporate office suite with whiteboard, presentation screen, and panoramic views of Nairobi." },
  { id: "l4", name: "Boardroom @ Two Rivers",    categoryId: "meeting",   price: 2000, unit: "per hour",    status: "active", bookings: 21, methods: ["mpesa", "card", "cash"], desc: "Modern meeting space equipped with 4K display, video conferencing hardware, and high-speed fiber internet. Fits up to 12 people." },
  { id: "l5", name: "Sarit Coworking Hub",       categoryId: "coworking", price: 1200, unit: "per day",     status: "active",  bookings: 14,  methods: ["mpesa"], desc: "Vibrant community co-working desk. Day pass includes unlimited coffee, tea, and ultra-fast Wi-Fi access." },
  { id: "l6", name: "Zoku Fiber Install Crew",   categoryId: "isp",       price: 4500, unit: "per install", status: "active", bookings: 6,  methods: ["mpesa", "card"], desc: "Fast and reliable home fiber connection setup. Includes hardware deployment, cable routing, and activation." },
  { id: "l7", name: "Garage Express Ngong Rd",   categoryId: "garage",     price: 3000, unit: "per job",     status: "active", bookings: 15, methods: ["mpesa", "cash"], desc: "Comprehensive car diagnostic, mechanical repair, or suspension work by certified professionals." },
  { id: "l8", name: "Nyumbani Cleaning Co.",     categoryId: "cleaning",  price: 1500, unit: "per visit",   status: "active", bookings: 27, methods: ["mpesa", "cash"], desc: "Professional apartment cleaning service. Includes dusting, floor mopping, kitchen sanitize, and window wiping." },
];

const kes = (n) => `KSh ${Number(n).toLocaleString("en-KE")}`;

/* ---------- Theme hook (System Theme focus) ---------- */
function useTheme() {
  const [isMobile, setIsMobile] = useState(false);
  const [systemTheme, setSystemTheme] = useState("light");
  const [manualTheme, setManualTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("paymate-theme") || null;
    }
    return null;
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemTheme(mq.matches ? "dark" : "light");
    const handler = (e) => setSystemTheme(e.matches ? "dark" : "light");
    mq.addEventListener ? mq.addEventListener("change", handler) : mq.addListener(handler);
    return () => {
      mq.removeEventListener ? mq.removeEventListener("change", handler) : mq.removeListener(handler);
    };
  }, []);

  // Mobile MUST NOT have theme manual override; auto-adapt to system.
  // Desktop respects manual override, falling back to system theme.
  const theme = isMobile ? systemTheme : (manualTheme || systemTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggle = () => {
    const current = manualTheme || systemTheme;
    const next = current === "dark" ? "light" : "dark";
    setManualTheme(next);
    localStorage.setItem("paymate-theme", next);
  };

  const selectTheme = (t) => {
    setManualTheme(t);
    if (t) {
      localStorage.setItem("paymate-theme", t);
    } else {
      localStorage.removeItem("paymate-theme");
    }
  };

  return { theme, isMobile, manualTheme, toggle, selectTheme };
}

/* ====================================================================
   PayMate Brand Header Logo (P + POS SVG + ayMate)
   ==================================================================== */
function PayMateLogo({ size = "nav" }) {
  const isNav = size === "nav";
  const pSize = isNav ? "text-[20px]" : "text-[28px]";
  const symbolSize = isNav ? "w-[20px] h-[20px]" : "w-[28px] h-[28px]";
  const taglineText = isNav ? "text-[8px]" : "text-[10px]";

  return (
    <div className="logo-wrapper">
      <div className="logo-row select-none">
        <span className={`logo-p ${pSize} font-bold tracking-tight`} style={{ color: "var(--text)" }}>P</span>
        <span className={`logo-symbol ${symbolSize}`} style={{ margin: "0 -2px" }}>
          <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision">
            <ellipse cx="192" cy="326" rx="72" ry="10" fill="var(--text-tertiary)" opacity="0.3"/>
            <g transform="translate(236 132) rotate(-45)">
              <path d="M 27.03 32.19 A 42 42 0 0 0 27.03 -32.19" fill="none" stroke="var(--green)" strokeWidth="11" strokeLinecap="round" />
              <path d="M 47.62 56.70 A 74 74 0 0 0 47.62 -56.70" fill="none" stroke="var(--green)" strokeWidth="11" strokeLinecap="round" opacity="0.82" />
              <circle cx="0" cy="0" r="2.6" fill="var(--green)" />
            </g>
            <g>
              <rect x="118" y="128" width="144" height="196" rx="28" fill="var(--green)" stroke="var(--icon-outline)" strokeWidth="2.2"/>
              <rect x="126" y="136" width="128" height="180" rx="22" fill="none" stroke="var(--green-deep)" strokeWidth="2" opacity="0.45"/>
            </g>
            <rect x="140" y="150" width="100" height="44" rx="9" fill="var(--icon-screen)" stroke="var(--icon-outline)" strokeWidth="1.6"/>
            <rect x="140" y="150" width="100" height="44" rx="9" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.35"/>
            <g>
              <circle cx="153" cy="215" r="11.5" fill="var(--icon-key)" stroke="var(--icon-outline)" strokeWidth="1.3"/>
              <circle cx="190" cy="215" r="11.5" fill="var(--icon-key)" stroke="var(--icon-outline)" strokeWidth="1.3"/>
              <circle cx="227" cy="215" r="11.5" fill="var(--icon-key)" stroke="var(--icon-outline)" strokeWidth="1.3"/>
              <circle cx="153" cy="250" r="11.5" fill="var(--icon-key)" stroke="var(--icon-outline)" strokeWidth="1.3"/>
              <circle cx="190" cy="250" r="11.5" fill="var(--icon-key)" stroke="var(--icon-outline)" stroke-width="1.3"/>
              <circle cx="227" cy="250" r="11.5" fill="var(--icon-key)" stroke="var(--icon-outline)" strokeWidth="1.3"/>
              <circle cx="153" cy="285" r="11.5" fill="var(--icon-key)" stroke="var(--icon-outline)" strokeWidth="1.3"/>
              <circle cx="190" cy="285" r="11.5" fill="var(--icon-key)" stroke="var(--icon-outline)" strokeWidth="1.3"/>
              <circle cx="227" cy="285" r="11.5" fill="var(--icon-key)" stroke="var(--icon-outline)" strokeWidth="1.3"/>
            </g>
          </svg>
        </span>
        <span className={`logo-ymate first ${pSize} font-bold tracking-tight`} style={{ color: "var(--text)" }}>y</span>
        <span className={`logo-ymate ${pSize} font-bold tracking-tight`} style={{ color: "var(--green)" }}>Mate</span>
      </div>
      <div className="logo-tagline w-full select-none">
        <span className="logo-tagline-line"></span>
        <span className={`logo-tagline-text ${taglineText} font-semibold`}>Your Everyday Partner</span>
        <span className="logo-tagline-line right"></span>
      </div>
    </div>
  );
}

/* ====================================================================
   Dashboard Component
   ==================================================================== */
function Dashboard({ listings, onNewListing, onSelectListing, theme, manualTheme, onSelectTheme, isMobile }) {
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

  const NavItems = [
    { icon: Home,     label: "Home",     active: true  },
    { icon: Calendar, label: "Bookings", active: false },
    { icon: Wallet,   label: "Wallet",   active: false },
    { icon: User,     label: "Profile",  active: false },
  ];

  return (
    <div className="flex flex-col md:flex-row h-full w-full">
      {/* Desktop Sidebar */}
      <div
        className="hidden md:flex md:flex-col md:w-60 md:shrink-0 md:py-6 md:px-5 md:gap-1.5"
        style={{
          borderColor: "var(--border)",
          background: "var(--glass-sidebar)",
          backdropFilter: "blur(30px) saturate(180%)",
          WebkitBackdropFilter: "blur(30px) saturate(180%)",
          borderRight: "0.5px solid var(--border)",
        }}
      >
        <div className="px-2 mb-8 mt-1">
          <PayMateLogo size="sidebar" />
        </div>
        {NavItems.map(({ icon: Icon, label, active }) => (
          <div
            key={label}
            className="nav-item flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all"
            style={{
              color: active ? "var(--green)" : "var(--text-secondary)",
              background: active ? "rgba(52,199,89,0.1)" : "transparent",
            }}
          >
            <Icon size={18} style={{ color: active ? "var(--green)" : "var(--text-tertiary)" }} />
            {label}
          </div>
        ))}
        <button
          onClick={onNewListing}
          className="btn-primary mt-6 w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5"
        >
          <Plus size={16} /> New listing
        </button>
      </div>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        {/* 44px top navigation bar */}
        <div
          className="flex items-center justify-between px-5 md:px-8 h-[44px] shrink-0"
          style={{
            background: "var(--glass-header)",
            backdropFilter: "blur(30px) saturate(180%)",
            WebkitBackdropFilter: "blur(30px) saturate(180%)",
            borderBottom: "0.5px solid var(--border)",
          }}
        >
          {/* Mobile view brand */}
          <div className="md:hidden flex items-center">
            <PayMateLogo size="nav" />
          </div>

          <h2 className="hidden md:block text-sm font-semibold tracking-wide uppercase select-none" style={{ color: "var(--text-tertiary)" }}>
            Business Console
          </h2>

          <div className="flex items-center gap-3.5">
            {/* Desktop Theme Selector (Segmented control) */}
            {!isMobile && (
              <div className="theme-segmented">
                <button
                  onClick={() => onSelectTheme(null)}
                  className={!manualTheme ? "active" : ""}
                  title="Follow system theme"
                >
                  <Monitor size={14} />
                </button>
                <button
                  onClick={() => onSelectTheme("light")}
                  className={manualTheme === "light" ? "active" : ""}
                  title="Light Mode"
                >
                  <Sun size={14} />
                </button>
                <button
                  onClick={() => onSelectTheme("dark")}
                  className={manualTheme === "dark" ? "active" : ""}
                  title="Dark Mode"
                >
                  <Moon size={14} />
                </button>
              </div>
            )}

            {/* Notification bell */}
            <button
              className="relative w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: "var(--glass-input)",
                border: "0.5px solid var(--border)",
              }}
            >
              <Bell size={14} style={{ color: "var(--text-secondary)" }} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: "var(--green)" }} />
            </button>
          </div>
        </div>

        {/* Statistics section */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 px-5 md:px-8 mt-5 shrink-0 md:max-w-2xl">
          <div
            className="rounded-2xl p-4 flex flex-col gap-1"
            style={{
              background: "var(--glass-card)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              border: "0.5px solid var(--border)",
            }}
          >
            <span className="text-[10px] uppercase tracking-wider font-bold" style={{ color: "var(--text-tertiary)" }}>Listings</span>
            <span className="text-xl md:text-2xl font-bold" style={{ color: "var(--text)" }}>{activeCount}</span>
          </div>
          <div
            className="rounded-2xl p-4 flex flex-col gap-1"
            style={{
              background: "var(--glass-card)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              border: "0.5px solid var(--border)",
            }}
          >
            <span className="text-[10px] uppercase tracking-wider font-bold" style={{ color: "var(--text-tertiary)" }}>Bookings</span>
            <span className="text-xl md:text-2xl font-bold flex items-center gap-1.5" style={{ color: "var(--green)" }}>
              {totalBookings}
              <TrendingUp size={14} style={{ color: "var(--green)" }} />
            </span>
          </div>
          <div
            className="rounded-2xl p-4 flex flex-col gap-1"
            style={{
              background: "var(--glass-card)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              border: "0.5px solid var(--border)",
            }}
          >
            <span className="text-[10px] uppercase tracking-wider font-bold" style={{ color: "var(--text-tertiary)" }}>Revenue</span>
            <span className="text-md md:text-xl font-bold" style={{ color: "var(--gold)" }}>{kes(revenue)}</span>
          </div>
        </div>

        {/* Search + filter bar */}
        <div className="flex flex-col md:flex-row md:items-center gap-3.5 px-5 md:px-8 mt-5 shrink-0">
          <div
            className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl md:max-w-xs w-full"
            style={{
              background: "var(--glass-card)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "0.5px solid var(--border)",
            }}
          >
            <Search size={15} style={{ color: "var(--text-tertiary)" }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search listings..."
              className="bg-transparent text-sm outline-none w-full"
              style={{ color: "var(--text)" }}
            />
          </div>
          <div
            className="flex gap-2 overflow-x-auto scrollbar-thin pb-1.5 md:pb-0"
          >
            <button
              onClick={() => setSector("all")}
              className="chip-btn shrink-0 px-4 py-2 rounded-full text-xs font-bold"
              style={{
                background: sector === "all" ? "linear-gradient(135deg, #3DD968, #24A34A)" : "var(--glass-card)",
                color: sector === "all" ? "#ffffff" : "var(--text-secondary)",
                border: "0.5px solid var(--border)",
                boxShadow: sector === "all" ? "0 2px 8px rgba(52,199,89,0.3)" : "none",
              }}
            >
              All
            </button>
            {Object.entries(SECTORS).map(([key, s]) => (
              <button
                key={key}
                onClick={() => setSector(key)}
                className="chip-btn shrink-0 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2"
                style={{
                  background: "var(--glass-card)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: sector === key ? `1.5px solid ${s.color}` : "0.5px solid var(--border)",
                  color: sector === key ? s.color : "var(--text-secondary)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: s.color }} />
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Glass-style listing cards */}
        <div className="flex-1 overflow-y-auto scrollbar-thin px-5 md:px-8 mt-4 pb-28 md:pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {filtered.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center gap-2 py-16 text-center">
                <p className="text-sm font-semibold" style={{ color: "var(--text-tertiary)" }}>No listings found.</p>
              </div>
            )}
            {filtered.map((l, i) => {
              const cat = catById(l.categoryId);
              const Icon = cat.icon;
              const sectorColor = SECTORS[cat.sector].color;
              return (
                <div
                  key={l.id}
                  onClick={() => onSelectListing(l)}
                  className="listing-card slide-in rounded-2xl p-4 flex items-center gap-3"
                  style={{
                    background: "var(--glass-card)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    border: "0.5px solid var(--border)",
                    borderLeft: `3px solid ${sectorColor}`,
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                    animationDelay: `${i * 20}ms`,
                  }}
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${sectorColor}22` }}>
                    <Icon size={18} style={{ color: sectorColor }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate" style={{ color: "var(--text)" }}>{l.name}</p>
                    <p className="text-xs truncate mt-0.5" style={{ color: "var(--text-tertiary)" }}>{cat.label}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-bold"
                        style={{
                          background: l.status === "active" ? "rgba(52,199,89,0.12)" : "rgba(142,142,147,0.12)",
                          color: l.status === "active" ? "var(--green)" : "#8E8E93",
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ background: l.status === "active" ? "var(--green)" : "#8E8E93" }} />
                        {l.status === "active" ? "Active" : "Draft"}
                      </span>
                      {l.bookings > 0 && (
                        <span className="text-[10px] font-semibold" style={{ color: "var(--text-tertiary)" }}>{l.bookings} bookings</span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0 pl-1">
                    <span className="text-sm font-extrabold" style={{ color: "var(--gold)" }}>{kes(l.price)}</span>
                    <span className="text-[10px] font-semibold" style={{ color: "var(--text-tertiary)" }}>{l.unit}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile floating button */}
        <button
          onClick={onNewListing}
          className="fab-btn md:hidden absolute right-5 bottom-20 w-14 h-14 rounded-full flex items-center justify-center z-10"
          style={{
            background: "linear-gradient(135deg, #3DD968, #24A34A)",
            color: "#ffffff",
            boxShadow: "0 4px 16px rgba(52,199,89,0.4)",
          }}
        >
          <Plus size={24} />
        </button>

        {/* Mobile bottom tabs bar */}
        <div
          className="md:hidden shrink-0 flex items-center justify-around py-3 px-5 mobile-nav-safe"
          style={{
            background: "var(--glass-nav)",
            backdropFilter: "blur(30px) saturate(180%)",
            WebkitBackdropFilter: "blur(30px) saturate(180%)",
            borderTop: "0.5px solid var(--border)",
          }}
        >
          {NavItems.map(({ icon: Icon, label, active }) => (
            <div key={label} className="nav-item flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg" style={{ color: active ? "var(--green)" : "var(--text-tertiary)" }}>
              <Icon size={20} />
              <span className="text-[9px] font-bold">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ====================================================================
   Booking Detail Sheet / Modal (Tappable Bookings implementation)
   ==================================================================== */
function ListingDetailModal({ listing, onClose, isMobile }) {
  if (!listing) return null;
  const cat = catById(listing.categoryId);
  const Icon = cat.icon;
  const sectorColor = SECTORS[cat.sector].color;

  return (
    <div
      className="bottom-sheet-overlay active"
      onClick={onClose}
    >
      <div
        className="bottom-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        {isMobile && <div className="handle" />}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 animate-pulse" style={{ background: `${sectorColor}22` }}>
              <Icon size={18} style={{ color: sectorColor }} />
            </div>
            <div>
              <h2 className="text-lg font-bold leading-tight" style={{ color: "var(--text)" }}>{listing.name}</h2>
              <p className="text-xs font-semibold" style={{ color: "var(--text-tertiary)" }}>{cat.label}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-105"
            style={{ background: "var(--glass-input)", color: "var(--text-tertiary)" }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest block mb-1" style={{ color: "var(--text-tertiary)" }}>Service Description</span>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {listing.desc || "Experience our premium, high-tier professional service package designed carefully with elite craftsmanship to provide incredible value and client satisfaction."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 bg-[var(--glass-input)] p-3 rounded-2xl border border-[var(--border)]">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-widest block mb-0.5" style={{ color: "var(--text-tertiary)" }}>Rate</span>
              <span className="text-base font-extrabold" style={{ color: "var(--gold)" }}>{kes(listing.price)}</span>
              <span className="text-xs" style={{ color: "var(--text-tertiary)" }}> / {listing.unit.replace("per ", "")}</span>
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-widest block mb-0.5" style={{ color: "var(--text-tertiary)" }}>Bookings Filled</span>
              <span className="text-base font-extrabold flex items-center gap-1" style={{ color: "var(--green)" }}>
                {listing.bookings} bookings
              </span>
            </div>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest block mb-1.5" style={{ color: "var(--text-tertiary)" }}>Supported Payments</span>
            <div className="flex gap-2.5">
              {PAY_METHODS.map((m) => {
                const PMIcon = m.icon;
                const supported = listing.methods.includes(m.id);
                return (
                  <div
                    key={m.id}
                    className="flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl border"
                    style={{
                      background: supported ? "rgba(52,199,89,0.06)" : "var(--glass-input)",
                      borderColor: supported ? "rgba(52,199,89,0.25)" : "var(--border)",
                      opacity: supported ? 1 : 0.45,
                    }}
                  >
                    <PMIcon size={16} style={{ color: supported ? "var(--green)" : "var(--text-tertiary)" }} />
                    <span className="text-[10px] font-bold" style={{ color: supported ? "var(--text)" : "var(--text-tertiary)" }}>{m.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-2.5 flex gap-2">
            <button
              onClick={onClose}
              className="btn-primary w-full py-3.5 rounded-xl text-sm font-semibold"
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ====================================================================
   Booking / listing creation form
   ==================================================================== */
function BookingForm({ onBack, onCreate, isMobile }) {
  const [name, setName]                 = useState("");
  const [category, setCategory]         = useState(null);
  const [showPicker, setShowPicker]    = useState(false);
  const [description, setDescription]  = useState("");
  const [duration, setDuration]         = useState(1);
  const [durationUnit, setDurationUnit] = useState("Hours");
  const [date, setDate]                 = useState("");
  const [time, setTime]                 = useState("");
  const [price, setPrice]               = useState("");
  const [method, setMethod]             = useState("mpesa");
  const [errors, setErrors]             = useState({});
  const [submitted, setSubmitted]       = useState(false);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Service name is required";
    if (!category) e.category = "Select a category";
    if (!duration || duration < 1) e.duration = "Duration must be at least 1";
    if (!date) e.date = "Pick a date";
    if (!price || Number(price) <= 0) e.price = "Enter a valid price";
    if (!method) e.method = "Select a payment method";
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
      methods: [method],
      desc: description.trim(),
    });
    setSubmitted(true);
  };

  const resetForm = () => {
    setName(""); setCategory(null); setDescription("");
    setDuration(1); setDurationUnit("Hours"); setDate(""); setTime("");
    setPrice(""); setMethod("mpesa"); setErrors({}); setSubmitted(false);
  };

  const CategoryIcon = category?.icon;

  return (
    <div className="flex flex-col h-full w-full items-center">
      <div
        className="w-full md:max-w-lg flex flex-col h-full md:h-auto md:my-8 md:rounded-2xl md:shadow-xl overflow-hidden"
        style={{
          background: "var(--glass-card)",
          backdropFilter: "blur(30px) saturate(180%)",
          WebkitBackdropFilter: "blur(30px) saturate(180%)",
          border: "0.5px solid var(--border)",
        }}
      >
        {/* top navigation bar (44px matching Kinsley specifications) */}
        <div
          className="flex items-center justify-between px-5 h-[44px] shrink-0"
          style={{
            background: "var(--glass-header)",
            backdropFilter: "blur(30px) saturate(180%)",
            WebkitBackdropFilter: "blur(30px) saturate(180%)",
            borderBottom: "0.5px solid var(--border)",
          }}
        >
          <button onClick={onBack} className="w-8 h-8 rounded-full flex items-center justify-center hover:scale-105" style={{ color: "var(--text-tertiary)" }}>
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-sm font-bold uppercase tracking-wider" style={{ color: "var(--text)" }}>New Service Listing</h1>
          <span className="w-8" />
        </div>

        {submitted ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 py-10 text-center gap-3 pop-in">
            <div className="w-16 h-16 rounded-full flex items-center justify-center animate-bounce" style={{ background: "rgba(52,199,89,0.15)" }}>
              <Check size={28} style={{ color: "var(--green)" }} />
            </div>
            <p className="text-base font-extrabold" style={{ color: "var(--text)" }}>Listing created</p>
            <p className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>{name} · {category?.label}</p>
            <p className="text-sm font-medium" style={{ color: "var(--text-tertiary)" }}>
              {duration} {durationUnit.toLowerCase()} · {date}{time ? ` at ${time}` : ""}
            </p>
            <p className="text-xl font-extrabold mt-2 animate-pulse" style={{ color: "var(--gold)" }}>{kes(price)}</p>
            <div className="w-full flex flex-col gap-2.5 mt-6">
              <button
                onClick={onBack}
                className="btn-primary w-full py-3.5 rounded-xl text-sm font-semibold"
              >
                Back to dashboard
              </button>
              <button
                onClick={resetForm}
                className="submit-btn w-full py-3 rounded-xl text-sm font-semibold"
                style={{
                  background: "var(--glass-input)",
                  border: "0.5px solid var(--border)",
                  color: "var(--text)",
                }}
              >
                Create another
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-5 flex flex-col gap-6">
            <section className="flex flex-col gap-3">
              <h2 className="text-[10px] font-bold tracking-widest uppercase" style={{ color: "var(--text-tertiary)" }}>Basic Info</h2>
              <div>
                <label className="text-xs mb-1.5 block font-semibold" style={{ color: "var(--text-secondary)" }}>Service name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Premium Car Wash Package"
                  className={`field-input w-full px-3.5 py-3 rounded-xl text-sm ${errors.name ? "err" : ""}`}
                />
                {errors.name && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.name}</p>}
              </div>
              <div>
                <label className="text-xs mb-1.5 block font-semibold" style={{ color: "var(--text-secondary)" }}>Category</label>
                <button
                  onClick={() => setShowPicker(true)}
                  className={`field-input w-full px-3.5 py-3 rounded-xl text-sm flex items-center justify-between ${errors.category ? "err" : ""}`}
                >
                  <span className="flex items-center gap-2" style={{ color: category ? "var(--text)" : "var(--text-tertiary)" }}>
                    {CategoryIcon && <CategoryIcon size={15} style={{ color: "var(--green)" }} />}
                    {category ? category.label : "Select category"}
                  </span>
                  <ChevronDown size={15} style={{ color: "var(--text-tertiary)" }} />
                </button>
                {errors.category && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.category}</p>}
              </div>
              <div>
                <label className="text-xs mb-1.5 block font-semibold" style={{ color: "var(--text-secondary)" }}>Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Details, what's included, cancellation policy..."
                  rows={3}
                  className="field-input w-full px-3.5 py-3 rounded-xl text-sm resize-none"
                />
              </div>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-[10px] font-bold tracking-widest uppercase" style={{ color: "var(--text-tertiary)" }}>Duration</h2>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-xl px-2.5 py-1.5" style={{ background: "var(--glass-input)", border: "0.5px solid var(--border)" }}>
                  <button onClick={() => setDuration((d) => Math.max(1, d - 1))} className="stepper-btn w-8 h-8 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: "rgba(118,118,128,0.08)", color: "var(--text)" }}>−</button>
                  <span className="text-base font-bold w-8 text-center" style={{ color: "var(--text)" }}>{duration}</span>
                  <button onClick={() => setDuration((d) => d + 1)} className="stepper-btn w-8 h-8 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: "rgba(118,118,128,0.08)", color: "var(--text)" }}>+</button>
                </div>
                <div className="flex gap-1.5 flex-1">
                  {["Hours", "Days"].map((u) => (
                    <button
                      key={u}
                      onClick={() => setDurationUnit(u)}
                      className="pay-chip flex-1 py-2.5 rounded-xl text-xs font-bold"
                      style={{
                        background: durationUnit === u ? "rgba(52,199,89,0.12)" : "var(--glass-input)",
                        border: durationUnit === u ? "1.5px solid rgba(52,199,89,0.4)" : "0.5px solid var(--border)",
                        color: durationUnit === u ? "var(--green)" : "var(--text-secondary)",
                      }}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              {errors.duration && <p className="text-xs" style={{ color: "var(--danger)" }}>{errors.duration}</p>}
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-[10px] font-bold tracking-widest uppercase" style={{ color: "var(--text-tertiary)" }}>Schedule</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs mb-1.5 flex items-center gap-1 font-semibold" style={{ color: "var(--text-secondary)" }}><Calendar size={12} /> Date</label>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={`field-input w-full px-3 py-3 rounded-xl text-sm ${errors.date ? "err" : ""}`} />
                </div>
                <div>
                  <label className="text-xs mb-1.5 flex items-center gap-1 font-semibold" style={{ color: "var(--text-secondary)" }}><Clock size={12} /> Time</label>
                  <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="field-input w-full px-3 py-3 rounded-xl text-sm" />
                </div>
              </div>
              {errors.date && <p className="text-xs" style={{ color: "var(--danger)" }}>{errors.date}</p>}
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-[10px] font-bold tracking-widest uppercase" style={{ color: "var(--text-tertiary)" }}>Pricing & Payment</h2>
              <div>
                <label className="text-xs mb-1.5 flex items-center gap-1 font-semibold" style={{ color: "var(--text-secondary)" }}><DollarSign size={12} /> Price (KSh)</label>
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ""))}
                  placeholder="1500"
                  className={`field-input w-full px-3.5 py-3 rounded-xl text-sm font-mono ${errors.price ? "err" : ""}`}
                />
                {errors.price && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.price}</p>}
              </div>
              <div>
                <label className="text-xs mb-1.5 block font-semibold" style={{ color: "var(--text-secondary)" }}>Payment method</label>
                <div className="grid grid-cols-3 gap-2">
                  {PAY_METHODS.map((m) => {
                    const PMIcon = m.icon;
                    return (
                      <button
                        key={m.id}
                        onClick={() => setMethod(m.id)}
                        className="pay-chip flex flex-col items-center gap-1.5 py-2.5 rounded-xl text-xs font-bold"
                        style={{
                          background: m.id === method ? "rgba(52,199,89,0.12)" : "var(--glass-input)",
                          border: m.id === method ? "1.5px solid rgba(52,199,89,0.4)" : "0.5px solid var(--border)",
                          color: m.id === method ? "var(--green)" : "var(--text-secondary)",
                        }}
                      >
                        <PMIcon size={16} />
                        {m.label}
                      </button>
                    );
                  })}
                </div>
                {errors.method && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{errors.method}</p>}
              </div>
            </section>
          </div>
        )}

        {!submitted && (
          <div
            className="px-5 py-4 shrink-0"
            style={{
              background: "var(--glass-header)",
              backdropFilter: "blur(30px) saturate(180%)",
              WebkitBackdropFilter: "blur(30px) saturate(180%)",
              borderTop: "0.5px solid var(--border)",
            }}
          >
            <button
              onClick={handleSubmit}
              className="btn-primary w-full py-3.5 rounded-xl text-sm font-semibold"
            >
              Create listing
            </button>
          </div>
        )}

        {/* Bottom Sheet Category Picker */}
        {showPicker && (
          <div
            className="bottom-sheet-overlay active"
            onClick={() => setShowPicker(false)}
          >
            <div
              className="bottom-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              {isMobile && <div className="handle" />}
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                <h3 className="text-base font-bold" style={{ color: "var(--text)" }}>Select Category</h3>
                <button onClick={() => setShowPicker(false)} className="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-105" style={{
                  background: "var(--glass-input)", color: "var(--text-tertiary)"
                }}>
                  <X size={16} />
                </button>
              </div>
              <div className="overflow-y-auto scrollbar-thin py-2 max-h-[50vh]">
                {CATEGORIES.map((c) => {
                  const Icon = c.icon;
                  const active = category?.id === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => { setCategory(c); setShowPicker(false); setErrors((e) => ({ ...e, category: undefined })); }}
                      className="cat-row w-full flex items-center gap-3 px-5 py-3 text-sm text-left transition-all"
                      style={{ color: active ? "var(--green)" : "var(--text)" }}
                    >
                      <Icon size={18} style={{ color: active ? "var(--green)" : "var(--text-tertiary)" }} />
                      <span className="font-semibold">{c.label}</span>
                      {active && <Check size={16} className="ml-auto animate-bounce" style={{ color: "var(--green)" }} />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ====================================================================
   App Shell Component
   ==================================================================== */
export default function App() {
  const [view, setView] = useState("dashboard");
  const [listings, setListings] = useState(DEMO_LISTINGS);
  const [selectedListing, setSelectedListing] = useState(null);
  const { theme, isMobile, manualTheme, selectTheme } = useTheme();

  const handleCreate = (listing) => setListings((prev) => [listing, ...prev]);

  return (
    <>
      <div
        data-theme={theme}
        className="bk-root w-full h-screen"
      >
        <div className="w-full h-full flex flex-col">
          {view === "dashboard" ? (
            <Dashboard
              listings={listings}
              onNewListing={() => setView("form")}
              onSelectListing={(l) => setSelectedListing(l)}
              theme={theme}
              manualTheme={manualTheme}
              onSelectTheme={selectTheme}
              isMobile={isMobile}
            />
          ) : (
            <BookingForm onBack={() => setView("dashboard")} onCreate={handleCreate} isMobile={isMobile} />
          )}

          {/* Details bottom sheet (mobile) / modal (desktop) */}
          {selectedListing && (
            <ListingDetailModal
              listing={selectedListing}
              onClose={() => setSelectedListing(null)}
              isMobile={isMobile}
            />
          )}
        </div>
      </div>
    </>
  );
}
