import React, { useState } from "react";
import { ChevronLeft, Menu, ChevronDown, Check, Home, Building2, Landmark, ClipboardList, Briefcase, Globe, Radio, Laptop, Cable, Wrench, Truck, Car, Sparkles, Droplets, Zap, Hammer, Trees, Paintbrush, Settings, Calendar, Clock, DollarSign, Smartphone, CreditCard, Banknote, X } from "lucide-react";

const CATEGORIES = [
  { id: "airbnb", label: "Airbnb & Short-Term Rental", icon: Home },
  { id: "hotel", label: "Hotel & Hospitality", icon: Landmark },
  { id: "office", label: "Office & Conference Space", icon: Building2 },
  { id: "meeting", label: "Meeting Room Booking", icon: ClipboardList },
  { id: "coworking", label: "Coworking Space", icon: Briefcase },
  { id: "isp", label: "ISP / Internet Service Provider", icon: Globe },
  { id: "telecom", label: "Telecommunications", icon: Radio },
  { id: "it", label: "IT Services & Support", icon: Laptop },
  { id: "networking", label: "Networking Services", icon: Cable },
  { id: "carwash", label: "Car Wash", icon: Droplets },
  { id: "garage", label: "Garage & Car Repair", icon: Wrench },
  { id: "delivery", label: "Delivery & Transportation", icon: Truck },
  { id: "transport", label: "Transportation Services", icon: Car },
  { id: "cleaning", label: "Cleaning Services", icon: Sparkles },
  { id: "plumbing", label: "Plumbing", icon: Droplets },
  { id: "electrical", label: "Electrical", icon: Zap },
  { id: "carpentry", label: "Carpentry", icon: Hammer },
  { id: "landscaping", label: "Landscaping", icon: Trees },
  { id: "painting", label: "Painting", icon: Paintbrush },
  { id: "general", label: "General Repair", icon: Settings },
];

const PAY_METHODS = [
  { id: "mpesa", label: "M-Pesa", icon: Smartphone },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "cash", label: "Cash", icon: Banknote },
];

export default function BookingForm() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(1);
  const [durationUnit, setDurationUnit] = useState("Hours");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [price, setPrice] = useState("");
  const [methods, setMethods] = useState(["mpesa"]);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const toggleMethod = (id) => {
    setMethods((prev) =>
      prev.includes(id)
        ? prev.filter((m) => m !== id)
        : [...prev, id]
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
    if (validate()) setSubmitted(true);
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
    <div style={{ fontFamily: "Inter, system-ui, sans-serif" }} className="w-full h-full">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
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
        .mono { font-family: 'IBM Plex Mono', monospace; }
        .display { font-family: 'Sora', sans-serif; }
        .bk-root { background: var(--bg); color: var(--text); }
        .scrollbar-thin::-webkit-scrollbar { width: 6px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
        .field-input { background: var(--surface-2); border: 1px solid var(--border); color: var(--text); transition: border-color 150ms ease; }
        .field-input:focus { border-color: var(--accent); outline: none; }
        .field-input.err { border-color: var(--danger); }
        .cat-row { transition: background 120ms ease; }
        .cat-row:hover { background: var(--surface-2); }
        .stepper-btn { transition: background 120ms ease, transform 100ms ease; }
        .stepper-btn:active { transform: scale(0.9); }
        .pay-chip { transition: all 150ms ease; }
        .submit-btn { transition: transform 100ms ease, box-shadow 150ms ease; }
        .submit-btn:not(:disabled):hover { transform: translateY(-1px); box-shadow: 0 8px 24px -8px rgba(53,196,138,0.5); }
        @keyframes sheet-up { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .sheet-up { animation: sheet-up 220ms cubic-bezier(0.22,1,0.36,1); }
        @keyframes pop-in { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
        .pop-in { animation: pop-in 320ms cubic-bezier(0.34,1.56,0.64,1); }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .fade-in { animation: fade-in 180ms ease; }
        @media (prefers-reduced-motion: reduce) {
          .sheet-up, .pop-in, .fade-in, .stepper-btn, .submit-btn { animation: none!important; transition: none!important; }
        }
        input:focus-visible, button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
      `}</style>

      <div className="bk-root w-full h-full min-h-[700px] flex justify-center">
        <div className="w-full max-w-md flex flex-col min-h-[700px]" style={{ background: "var(--bg)" }}>
          {/* header */}
          <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
            <button style={{ color: "var(--text-muted)" }}>
              <ChevronLeft size={20} />
            </button>
            <h1 className="display text-sm font-semibold tracking-wide">New Service Listing</h1>
            <button style={{ color: "var(--text-muted)" }}>
              <Menu size={20} />
            </button>
          </div>

          {submitted ? (
            <div className="flex-1 flex flex-col items-center justify-center px-8 text-center gap-3 pop-in">
              <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "rgba(53,196,138,0.15)" }}>
                <Check size={26} style={{ color: "var(--accent)" }} />
              </div>
              <p className="display text-base font-semibold">Listing created</p>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {name} · {category?.label}
              </p>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {duration} {durationUnit.toLowerCase()} · {date}{time ? ` at ${time}` : ""}
              </p>
              <p className="mono text-xl font-semibold mt-2" style={{ color: "var(--gold)" }}>
                KSh {Number(price).toLocaleString("en-KE")}
              </p>
              <button
                onClick={resetForm}
                className="submit-btn mt-4 w-full py-3 rounded-xl text-sm font-semibold"
                style={{ background: "var(--surface-2)", border: "1px solid var(--border)", color: "var(--text)" }}
              >
                Create another
              </button>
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
                  <div className="flex items-center gap-2 rounded-lg px-2 py-1.5" style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}>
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
                  <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>Accepted payment methods</label>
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
            <div className="px-5 py-4 border-t" style={{ borderColor: "var(--border)" }}>
              <button
                onClick={handleSubmit}
                className="submit-btn w-full py-3.5 rounded-xl text-sm font-semibold"
                style={{ background: "var(--accent)", color: "#0c1410" }}
              >
                Create listing
              </button>
            </div>
          )}
        </div>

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
              <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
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
    </div>
  );
}
