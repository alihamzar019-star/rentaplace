import { useState } from "react";
import { motion } from "motion/react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Facebook,
  Instagram,
  Copy,
  Check,
} from "lucide-react";
import type { HallId } from "./HallPage";

interface ReservePageProps {
  defaultHall?: HallId;
  onSuccess: () => void;
  onBack: () => void;
}

export function ReservePage({ defaultHall, onSuccess, onBack }: ReservePageProps) {
  const [showContactMenu, setShowContactMenu] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState("");

  const contactNumbers = [
    { label: "Sales Office", number: "09338521781" },
    { label: "Hotel Front desk (Smart)", number: "09338511217" },
    { label: "Hotel Front desk (Globe)", number: "09771170734" },
    { label: "LANDLINE", number: "(082)244-1736" },
  ];
  const [form, setForm] = useState({
  name: "",
  email: "",
  phone: "",
  hall: "David Hall — ₱125,000",
  targetDate: "",
  message: "",
  
});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email is required.";
    if (!form.phone.trim()) e.phone = "Phone number is required.";
    
    return e;
  };

  const submit = async (e: React.FormEvent) => {
  e.preventDefault();

  const errs = validate();

  if (Object.keys(errs).length > 0) {
    setErrors(errs);
    return;
  }

  const formData = new FormData();

  formData.append("entry.568405398", form.name);
  formData.append("entry.1035922186", form.email);
  formData.append("entry.1901923468", form.phone);
  formData.append("entry.1156360528", form.hall);
  formData.append("entry.469047575", form.targetDate);
  formData.append("entry.684416793", form.message);

  try {
  await fetch(
    "https://docs.google.com/forms/d/e/1FAIpQLSdHFQzxCO0FNnKYrLmXQugVg1-GMe-BbirFMCKERjkTOYhIEw/formResponse",
    {
      method: "POST",
      mode: "no-cors",
      body: formData,
    }
  );

  onSuccess();
} catch (error) {
  console.error(error);
  alert("Failed to submit inquiry.");
}
};

  const actionButtons = [
  { icon: <Phone size={22} />, label: "CONTACT US", color: "#c9a84c" },
  { icon: <MessageCircle size={22} />, label: "MESSENGER", color: "#c9a84c" },
  { icon: <MapPin size={22} />, label: "LOCATION MAP", color: "#c9a84c" },
];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen overflow-x-hidden"
      style={{ background: "#0a0800" }}
    >
      {/* Background */}
      <div
        className="fixed inset-0"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1763231575952-98244918f99b?w=1920&h=1080&fit=crop&auto=format)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(4px) brightness(0.2)",
        }}
      />
      <div
        className="fixed inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(47, 40, 12, 0.85) 0%, rgba(53, 44, 6, 0.6) 50%, rgba(51, 44, 11, 0.9) 100%)",
        }}
      />
      {/* Gold glow */}
      <div
        className="fixed"
        style={{
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "60vw",
          height: "40vh",
          background: "radial-gradient(ellipse, rgba(201,168,76,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="relative z-10 min-h-screen flex flex-col items-center px-4 py-12">
        {/* Logo */}
<motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  className="flex items-center gap-3 sm:gap-4 mb-10"
>
  <img
    src="/image/0000.png"
    alt="Sunny Point Hotel"
    style={{
      width: "clamp(42px, 6vw, 60px)",
      height: "clamp(42px, 6vw, 60px)",
      objectFit: "contain",
      filter: "drop-shadow(0 0 20px rgba(201,168,76,0.25))",
    }}
  />

  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
    }}
  >
    <div
      style={{
        color: "#ffffff",
        fontFamily: "Inter, sans-serif",
        fontWeight: 600,
        fontSize: "clamp(1.1rem, 3vw, 1.6rem)",
        letterSpacing: "0.08em",
        lineHeight: 1,
      }}
    >
      SUNNY POINT
    </div>

    <div
      style={{
        color: "#d8d8d8",
        fontFamily: "Inter, sans-serif",
        fontWeight: 500,
        fontSize: "clamp(0.45rem, 1.2vw, 0.65rem)",
        letterSpacing: "0.45em",
        marginTop: "6px",
      }}
    >
      HOTEL
    </div>
  </div>
</motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-8"
        >
          <h1
            style={{
              fontFamily: "Playfair Display, serif",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 5vw, 3rem)",
              color: "transparent",
              backgroundImage: "linear-gradient(135deg, #c9a84c 0%, #f0d98a 50%, #c9a84c 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              lineHeight: 1.2,
            }}
          >
            Let's Create Your Perfect Occasion
          </h1>
          <p
            className="mt-3"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.85rem",
              color: "#8a7a56",
              maxWidth: "420px",
              lineHeight: 1.7,
            }}
          >
            Fill out the form below and we'll get back to you to make your event unforgettable.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 mb-10"
        >
          {actionButtons.map((btn, i) => (
            <motion.button
  key={i}
  onClick={() => {
    if (btn.label === "CONTACT US") {
      setShowContactMenu(!showContactMenu);
}

    if (btn.label === "MESSENGER") {
      window.open("https://www.messenger.com/t/100002191796845", "_blank");
    }

    if (btn.label === "LOCATION MAP") {
      window.open(
        "https://maps.app.goo.gl/ghwdp4SbVx6pSDYs7",
        "_blank"
      );
    }
  }}
  whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(201,168,76,0.4)" }}
  whileTap={{ scale: 0.95 }}
  className="flex flex-col items-center justify-center w-20 h-20 rounded-full cursor-pointer gap-2"
              style={{
                background: "rgba(201,168,76,0.06)",
                border: "1px solid rgba(201,168,76,0.3)",
                backdropFilter: "blur(12px)",
                color: btn.color,
                boxShadow: "0 0 15px rgba(201,168,76,0.1)",
              }}
            >
              {btn.icon}
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.45rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "#c9a84c",
                }}
              >
                {btn.label}
              </span>
            </motion.button>
          ))}
        </motion.div>
{showContactMenu && (
  <motion.div
    initial={{ opacity: 0, y: -15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -15 }}
    transition={{ duration: 0.25 }}
    style={{
      width: "100%",
      maxWidth: "360px",
      marginBottom: "24px",
      background: "rgba(10,8,0,0.95)",
      border: "1px solid rgba(201,168,76,0.25)",
      borderRadius: "24px",
      padding: "20px",
      backdropFilter: "blur(20px)",
      boxShadow: "0 0 30px rgba(201,168,76,0.15)",
    }}
  >
    {contactNumbers.map((item) => (
      <div
        key={item.number}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "14px 0",
          borderBottom: "1px solid rgba(201,168,76,0.12)",
        }}
      >
        <div>
          <div
            style={{
              color: "#c9a84c",
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              fontWeight: 600,
            }}
          >
            {item.label}
          </div>

          <div
  style={{
    color: "#ffffff",
    fontSize: "1.05rem",
    marginTop: "4px",
    fontWeight: 600,
  }}
>
  {item.number}
</div>
        </div>

        <button
          onClick={() => {
            navigator.clipboard.writeText(item.number);
            setCopiedNumber(item.number);

            setTimeout(() => {
              setCopiedNumber("");
            }, 2000);
          }}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "#c9a84c",
          }}
        >
          {copiedNumber === item.number ? (
            <Check size={24} />
          ) : (
            <Copy size={24} />
          )}
        </button>
      </div>
    ))}
  </motion.div>
)}
        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full max-w-lg"
          style={{
            background: "rgba(255,255,255,0.97)",
            borderRadius: "20px",
            padding: "clamp(1.5rem, 4vw, 2.5rem)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(201,168,76,0.1)",
          }}
        >
          <form onSubmit={submit} className="flex flex-col gap-4">
            {/* Name */}
            <div>
              <label
                style={{ fontFamily: "Inter, sans-serif", fontSize: "0.72rem", fontWeight: 600, color: "#3a3020", letterSpacing: "0.08em" }}
              >
                FULL NAME
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="w-full mt-1 px-4 py-3 rounded-xl outline-none"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.88rem",
                  color: "#1a1608",
                  background: "#f8f5ef",
                  border: errors.name ? "1.5px solid #c0392b" : "1.5px solid #e8dcc8",
                  transition: "border-color 0.2s",
                }}
              />
              {errors.name && <p style={{ color: "#c0392b", fontSize: "0.72rem", marginTop: "4px" }}>{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label style={{ fontFamily: "Inter, sans-serif", fontSize: "0.72rem", fontWeight: 600, color: "#3a3020", letterSpacing: "0.08em" }}>
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full mt-1 px-4 py-3 rounded-xl outline-none"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.88rem",
                  color: "#1a1608",
                  background: "#f8f5ef",
                  border: errors.email ? "1.5px solid #c0392b" : "1.5px solid #e8dcc8",
                }}
              />
              {errors.email && <p style={{ color: "#c0392b", fontSize: "0.72rem", marginTop: "4px" }}>{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label style={{ fontFamily: "Inter, sans-serif", fontSize: "0.72rem", fontWeight: 600, color: "#3a3020", letterSpacing: "0.08em" }}>
                PHONE NUMBER
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+63 900 000 0000"
                className="w-full mt-1 px-4 py-3 rounded-xl outline-none"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.88rem",
                  color: "#1a1608",
                  background: "#f8f5ef",
                  border: errors.phone ? "1.5px solid #c0392b" : "1.5px solid #e8dcc8",
                }}
              />
              {errors.phone && <p style={{ color: "#c0392b", fontSize: "0.72rem", marginTop: "4px" }}>{errors.phone}</p>}
            </div>

            {/* Hall Select */}
            <div>
              <label style={{ fontFamily: "Inter, sans-serif", fontSize: "0.72rem", fontWeight: 600, color: "#3a3020", letterSpacing: "0.08em" }}>
                INTERESTED HALL
              </label>
              <select
                value={form.hall}
                onChange={(e) => setForm({ ...form, hall: e.target.value as HallId })}
                className="w-full mt-1 px-4 py-3 rounded-xl outline-none cursor-pointer"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.88rem",
                  color: "#1a1608",
                  background: "#f8f5ef",
                  border: "1.5px solid #e8dcc8",
                  appearance: "none",
                }}
              >
                <option value="David Hall — ₱125,000">
  David Hall — ₱125,000
</option>

<option value="David & Datu Hall — ₱210,000">
  David & Datu Hall — ₱210,000
</option>

<option value="Datu Hall — ₱85,000">
  Datu Hall — ₱85,000
</option>

<option value="Clarissa Hall — ₱85,000">
  Clarissa Hall — ₱85,000
</option>

<option value="Clarissa (A or B) Hall — ₱35,000">
  Clarissa (A or B) Hall — ₱35,000
</option>
</select>
</div>

{/* Target Date */}
<div>
  <label
    style={{
      fontFamily: "Inter, sans-serif",
      fontSize: "0.72rem",
      fontWeight: 600,
      color: "#3a3020",
      letterSpacing: "0.08em",
    }}
  >
    TARGET DATE
  </label>

  <input
    type="date"
    value={form.targetDate}
    onChange={(e) =>
      setForm({
        ...form,
        targetDate: e.target.value,
      })
    }
    className="w-full mt-1 px-4 py-3 rounded-xl outline-none"
    style={{
      fontFamily: "Inter, sans-serif",
      fontSize: "0.88rem",
      color: "#1a1608",
      background: "#f8f5ef",
      border: "1.5px solid #e8dcc8",
    }}
  />
</div>

{/* Message */}
            <div>
              <label style={{ fontFamily: "Inter, sans-serif", fontSize: "0.72rem", fontWeight: 600, color: "#3a3020", letterSpacing: "0.08em" }}>
                MESSAGE
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your event…"
                rows={4}
                className="w-full mt-1 px-4 py-3 rounded-xl outline-none resize-none"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.88rem",
                  color: "#1a1608",
                  background: "#f8f5ef",
                  border: "1.5px solid #e8dcc8",
                }}
              />
            </div>

            

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(201,168,76,0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl mt-2 cursor-pointer"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: "#0a0800",
                background: "linear-gradient(135deg, #c9a84c 0%, #f0d98a 50%, #c9a84c 100%)",
                border: "none",
                boxShadow: "0 4px 20px rgba(201,168,76,0.3)",
                transition: "all 0.3s ease",
              }}
            >
              SUBMIT INQUIRY
            </motion.button>
          </form>
        </motion.div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex items-center gap-6 mt-10"
        >
          {[
            {
  icon: <Facebook size={20} />,
  label: "Facebook",
  url: "https://www.facebook.com/sunnypointhotel",
},
{
  icon: <Instagram size={20} />,
  label: "Instagram",
  url: "https://www.instagram.com/sunnypointdavao",
},
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.35 6.35 0 00-.79-.05A6.34 6.34 0 003.15 15.3a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
                </svg>
              ),
              label: "TikTok",
url: "https://www.tiktok.com/@sunnypointhotel?is_from_webapp=1&sender_device=pc",
},
           
          ].map((s, i) => (
            <motion.button
  key={i}
  onClick={() => {
    if (s.url) {
      window.open(s.url, "_blank");
    }
  }}
  whileHover={{ scale: 1.2, color: "#f0d98a" }}
  
              className="flex flex-col items-center gap-1 cursor-pointer"
              style={{ color: "#c9a84c", background: "none", border: "none" }}
            >
              {s.icon}
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.5rem", letterSpacing: "0.1em" }}>
                {s.label}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Back */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.04 }}
          onClick={onBack}
          className="mt-8 px-6 py-2 rounded-full cursor-pointer"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.15em",
            color: "#8a7a56",
            background: "rgba(201,168,76,0.08)",
            border: "1px solid rgba(201,168,76,0.25)",
          }}
        >
          ← BACK TO HALLS
        </motion.button>
      </div>
    </motion.div>
  );
}
