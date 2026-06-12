import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Users, Table2, Monitor, PhilippinePeso } from "lucide-react";

export type HallId = "david" | "daviddatu" | "datu" | "clarissa";

interface HallConfig {
  id: HallId;
  name: string;
  caption: string;
  price: string;
  capacity: string;
  tables: string;
  stage: string;
  accentColor: string;
  accentGlow: string;
  images: string[];
  inclusions: string[];
}
const ADDONS = [
  { name: "In House Sounds & Lights", price: "₱15,000" },
  { name: "In House Sounds", price: "₱7,500" },
  { name: "In House Lights", price: "₱7,500" },
  { name: "Spinner", price: "₱2,500" },
  { name: "Complete Set of Utensils per Table", price: "₱2,000" },
  { name: "Waiter", price: "₱1,000" },
  { name: "Whole Day Preparation (8 AM - 5 PM)", price: "₱40,000" },
  { name: "LED Wall", price: "₱25,000" },
];

const HALLS: Record<HallId, HallConfig> = {
  david: {
    id: "david",
    name: "DAVID HALL",
    caption: "Timeless elegance for unforgettable celebrations.",
    price: "₱125,000",
    capacity: "150–300 PAX",
    tables: "15–30 TABLES",
    stage: "WIDE PLATFORM",
    accentColor: "#c9a84c",
    accentGlow: "rgba(201, 168, 76, 0.93)",
    images: [
      "/image/davidhall/davidrent1.png",
      "/image/davidhall/davidrent2.png",
      "/image/davidhall/davidrent3.png",
      "/image/davidhall/davidrent4.png",
    ],
    inclusions: [
      "4 Hours Use of Function Hall",
      "Fully Air-Conditioned Hall",
      "Corkage for Food, Soft Drinks & Water",
      "4 Standby Staff",
      "2 Buffet Stations with Skirtings",
      "15–30 Tables with Chairs",
      "2 Presidential Tables",
      "Celebrant Table & Chairs",
      "Free Wi-Fi Voucher",
      "Registration Table",
      "Wide Stage Platform",
      "Kiddie Highchairs",
      "Wide & Safe Parking Space",
      "Preparation Area for Caterer",
      "Whole Day Setup",
    ],
  },
  datu: {
    id: "datu",
    name: "DATU or CLARISSA HALL",
    caption: "Royal sophistication for unforgettable celebrations.",
    price: "₱85,000",
    capacity: "50–150 PAX",
    tables: "5–15 TABLES",
    stage: "FULL PLATFORM",
    accentColor: "#2ecc71",
    accentGlow: "rgba(27, 153, 79, 0.83)",
    images: [
      "public/image/daturent/davidrent1.png",
      "public/image/daturent/davidrent2.png",
      "public/image/daturent/davidrent3.png",
      "public/image/daturent/davidrent4.png",
    ],
    inclusions: [
      "4 Hours Use of Function Hall",
      "Fully Air-Conditioned Hall",
      "Corkage for Food, Soft Drinks & Water",
      "4 Standby Staff",
      "2 Buffet Stations with Skirtings",
      "5–15 Tables with Chairs",
      "2 Presidential Tables",
      "Celebrant Table & Chairs",
      "Free Wi-Fi Voucher",
      "Registration Table",
      "Full Stage Platform",
      "Kiddie Highchairs",
      "Wide & Safe Parking Space",
      "Preparation Area for Caterer",
      "Whole Day Setup",
    ],
  },
  clarissa: {
    id: "clarissa",
    name: "CLARISSA (A or B) HALL",
    caption: "Where elegance meets unforgettable moments.",
    price: "₱35,000",
    capacity: "40–100 PAX",
    tables: "4–8 TABLES",
    stage: "STAGE PLATFORM",
    accentColor: "#e8927c",
    accentGlow: "rgb(196, 117, 97)",
    images: [
      "https://images.unsplash.com/photo-1767105101602-7b64b281ace6?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1761115586938-22ac516698e2?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1768851142314-c4ebf49ad45b?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1745573673043-43a4f3b91466?w=1200&h=700&fit=crop&auto=format",
    ],
    inclusions: [
      "4 Hours Use of Function Hall",
      "Fully Air-Conditioned Hall",
      "Corkage for Food, Soft Drinks & Water",
      "2 Standby Staff",
      "1 Buffet Station with Skirting",
      "4–8 Tables with Chairs",
      "1 Presidential Table",
      "Celebrant Table & Chairs",
      "Free Wi-Fi Voucher",
      "Registration Table",
      "Stage Platform",
      "Kiddie Highchairs",
      "Safe Parking Space",
      "Preparation Area for Caterer",
      "Whole Day Setup",
    ],
   },

  daviddatu: {
    id: "daviddatu",
    name: "DAVID & DATU HALL",
    caption: "Timeless elegance for unforgettable celebrations.",
    price: "₱210,000",
    capacity: "200–700 PAX",
    tables: "30–60 TABLES",
    stage: "WIDE PLATFORM",
    accentColor: "#eae8e8",
    accentGlow: "rgb(213, 208, 208)",
    images: [
      "https://images.unsplash.com/photo-1763231575952-98244918f99b?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1764974345467-f301662dbb3d?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1768851142314-c4ebf49ad45b?w=1200&h=700&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1761116189895-9fa9541520d7?w=1200&h=700&fit=crop&auto=format",
    ],
    inclusions: [
      "4 Hours Use of Function Hall",
      "Fully Air-Conditioned Hall",
      "Corkage for Food, Soft Drinks & Water",
      "4 Standby Staff",
      "2 Buffet Stations with Skirtings",
      "15–30 Tables with Chairs",
      "2 Presidential Tables",
      "Celebrant Table & Chairs",
      "Free Wi-Fi Voucher",
      "Registration Table",
      "Wide Stage Platform",
      "Kiddie Highchairs",
      "Wide & Safe Parking Space",
      "Preparation Area for Caterer",
      "Whole Day Setup",
    ],
  },
};

interface HallPageProps {
  activeHall: HallId;
  onSelectHall: (hall: HallId) => void;
  onReserve: (hall: HallId) => void;
  onBack: () => void;
}

function Carousel({ images, accentColor, accentGlow }: { images: string[]; accentColor: string; accentGlow: string }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent((c) => (c + dir + images.length) % images.length);
  };

  return (
    <div className="relative w-full" style={{ maxWidth: "900px", margin: "0 auto" }}>
      <div
        className="relative overflow-hidden"
        style={{
          borderRadius: "16px",
          border: `1px solid ${accentColor}44`,
          boxShadow: `0 0 40px ${accentGlow}25, 0 20px 60px rgba(0,0,0,0.7)`,
          aspectRatio: "16/9",
          background: "#0a0800",
        }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.img
            key={current}
            custom={direction}
            initial={{ x: direction * 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -direction * 80, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.32, 0, 0.67, 0] }}
            src={images[current]}
            alt={`Hall view ${current + 1}`}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Gradient overlays */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(10,8,0,0.5) 0%, transparent 40%)",
          }}
        />

        {/* Arrows */}
        <button
          onClick={() => go(-1)}
          className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full cursor-pointer transition-all duration-200 hover:scale-110"
          style={{
            background: "rgba(10,8,0,0.7)",
            border: `1px solid ${accentColor}66`,
            backdropFilter: "blur(8px)",
            color: accentColor,
            boxShadow: `0 0 12px ${accentGlow}30`,
          }}
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => go(1)}
          className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full cursor-pointer transition-all duration-200 hover:scale-110"
          style={{
            background: "rgba(10,8,0,0.7)",
            border: `1px solid ${accentColor}66`,
            backdropFilter: "blur(8px)",
            color: accentColor,
            boxShadow: `0 0 12px ${accentGlow}30`,
          }}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            className="rounded-full transition-all duration-300 cursor-pointer"
            style={{
              width: i === current ? "24px" : "8px",
              height: "8px",
              background: i === current ? accentColor : `${accentColor}44`,
              boxShadow: i === current ? `0 0 8px ${accentGlow}` : "none",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function HallPage({ activeHall, onSelectHall, onReserve, onBack }: HallPageProps) {
  const hall = HALLS[activeHall];
  console.log("ACTIVE HALL:", activeHall);
console.log("HALL DATA:", hall);
  const tabs: HallId[] = ["david", "daviddatu", "datu", "clarissa"];

  return (
    <motion.div
      key={activeHall}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pb-28 overflow-x-hidden"
      style={{ background: "#0a0800", color: "#f5e6c8" }}
    >
            {/* Hall Aura */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 0,
          background: `
            radial-gradient(circle at left center, ${hall.accentGlow}, transparent 45%),
            radial-gradient(circle at right center, ${hall.accentGlow}, transparent 45%)
          `,
          opacity: 100.18,
          filter: "blur(120px)",
        }}
      />

      {/* Header */}
      <div
        className="sticky top-0 z-40 px-6 py-4 flex flex-col items-center"
        style={{
          background: "rgba(10,8,0,0.92)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
        }}
      >
                {/* Logo */}
        <div className="flex items-center gap-3 mb-4">
          <img
            src="/image/0000.png"
            alt="Sunny Point Hotel"
            style={{
              width: "clamp(32px, 5vw, 46px)",
              height: "clamp(32px, 5vw, 46px)",
              objectFit: "contain",
              filter: "drop-shadow(0 0 14px rgba(201,168,76,0.25))",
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
                fontSize: "clamp(0.9rem, 2.3vw, 1.25rem)",
                letterSpacing: "0.12em",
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
                fontSize: "clamp(0.38rem, 1vw, 0.52rem)",
                letterSpacing: "0.45em",
                marginTop: "4px",
              }}
            >
              HOTEL
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 flex-wrap justify-center">
          {tabs.map((tab) => {
            const tabHall = HALLS[tab];
            const isActive = tab === activeHall;
            return (
              <button
                key={tab}
                onClick={() => onSelectHall(tab)}
                className="px-5 py-2 rounded-full cursor-pointer transition-all duration-300"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  color: isActive ? "#0a0800" : tabHall.accentColor,
                  background: isActive
                    ? tabHall.accentColor
                    : `${tabHall.accentColor}18`,
                  border: `1px solid ${tabHall.accentColor}${isActive ? "ff" : "55"}`,
                  boxShadow: isActive ? `0 0 20px ${tabHall.accentGlow}` : "none",
                }}
              >
                {tab === "daviddatu" ? "DAVID & DATU HALL" : tabHall.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hall Header */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeHall + "-header"}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="text-center px-6 pt-12 pb-8"
        >
          {/* Gold ambient glow */}
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              top: "140px",
              width: "500px",
              height: "200px",
              background: `radial-gradient(ellipse, ${hall.accentGlow}20 0%, transparent 70%)`,
              pointerEvents: "none",
            }}
          />

          <h1
            style={{
              fontFamily: "Playfair Display, serif",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 8vw, 5.5rem)",
              lineHeight: 1,
              color: "transparent",
backgroundImage:
  activeHall === "daviddatu"
    ? "linear-gradient(135deg, #ffffff 0%, #ffffff 50%, #ffffff 100%)"
    : `linear-gradient(135deg, ${hall.accentColor} 0%, #f5e6c8 50%, ${hall.accentColor} 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              letterSpacing: "-0.02em",
            }}
          >
            {hall.name}
          </h1>

          <div
            className="mx-auto my-4"
            style={{
              height: "1px",
              width: "120px",
              background: `linear-gradient(90deg, transparent, ${hall.accentColor}, transparent)`,
            }}
          />

          <p
            style={{
              fontFamily: "Playfair Display, serif",
              fontStyle: "italic",
              fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
              color: "#a09070",
            }}
          >
            {hall.caption}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Carousel */}
      <div className="px-4 md:px-8">
        <Carousel images={hall.images} accentColor={hall.accentColor} accentGlow={hall.accentGlow} />
      </div>

      {/* Info Bar */}
      <div className="px-4 md:px-8 mt-10">
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-px"
          style={{
            background: `${hall.accentColor}22`,
            borderRadius: "12px",
            border: `1px solid ${hall.accentColor}33`,
            overflow: "hidden",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          {[
            { icon: <Users size={18} />, label: "CAPACITY", value: hall.capacity },
            { icon: <Table2 size={18} />, label: "TABLES", value: hall.tables },
            { icon: <Monitor size={18} />, label: "STAGE", value: hall.stage },
            { icon: <PhilippinePeso size={18} />, label: "PRICE", value: hall.price },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center py-6 px-4 gap-2"
              style={{ background: "rgba(10,8,0,0.85)" }}
            >
              <span style={{ color: hall.accentColor }}>{stat.icon}</span>
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.55rem",
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  color: "#8a7a56",
                }}
              >
                {stat.label}
              </span>
              <span
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: "clamp(0.85rem, 2vw, 1.05rem)",
                  fontWeight: 700,
                  color: "#f5e6c8",
                  textAlign: "center",
                }}
              >
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Inclusions */}
      <div className="px-4 md:px-8 mt-10" style={{ maxWidth: "960px", margin: "2.5rem auto 0" }}>
        <div className="px-4 md:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div
              className="flex-1"
              style={{ height: "1px", background: `linear-gradient(90deg, transparent, ${hall.accentColor}55)` }}
            />
            <h2
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.3em",
                color: hall.accentColor,
              }}
            >
              INCLUSIONS
            </h2>
            <div
              className="flex-1"
              style={{ height: "1px", background: `linear-gradient(90deg, ${hall.accentColor}55, transparent)` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {hall.inclusions.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ y: -3, boxShadow: `0 8px 30px ${hall.accentGlow}25` }}
                className="flex items-start gap-3 p-4 rounded-xl cursor-default"
                style={{
                  background: "rgba(201,168,76,0.04)",
                  border: `1px solid ${hall.accentColor}22`,
                  backdropFilter: "blur(8px)",
                  transition: "all 0.25s ease",
                }}
              >
                <span
                  className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: `${hall.accentColor}22`, color: hall.accentColor, fontSize: "10px" }}
                >
                  ✓
                </span>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.82rem",
                    fontWeight: 400,
                    color: "#d4c49a",
                    lineHeight: 1.5,
                  }}
                >
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
{/* Add Ons */}
<div
  className="px-4 md:px-8 mt-12"
  style={{ maxWidth: "960px", margin: "3rem auto 0" }}
>
  <div className="px-4 md:px-8">
    <div className="flex items-center gap-4 mb-6">
      <div
        className="flex-1"
        style={{
          height: "1px",
          background: `linear-gradient(90deg, transparent, ${hall.accentColor}55)`,
        }}
      />

      <h2
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.65rem",
          fontWeight: 600,
          letterSpacing: "0.3em",
          color: hall.accentColor,
        }}
      >
        ADD-ONS
      </h2>

      <div
        className="flex-1"
        style={{
          height: "1px",
          background: `linear-gradient(90deg, ${hall.accentColor}55, transparent)`,
        }}
      />
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {ADDONS.map((addon, i) => (
        <motion.div
          key={i}
          whileHover={{
            y: -3,
            boxShadow: `0 8px 30px ${hall.accentGlow}25`,
          }}
          className="rounded-xl p-4"
          style={{
            background: "rgba(201,168,76,0.04)",
            border: `1px solid ${hall.accentColor}22`,
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.82rem",
              color: "#d4c49a",
              lineHeight: 1.5,
            }}
          >
            {addon.name}
          </div>

          <div
            style={{
              marginTop: "10px",
              color: hall.accentColor,
              fontFamily: "Playfair Display, serif",
              fontSize: "1rem",
              fontWeight: 700,
            }}
          >
            {addon.price}
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</div>
      {/* Sticky Bottom Action Bar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{
          background: "rgba(10,8,0,0.95)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(201,168,76,0.2)",
        }}
      >
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 rounded-full cursor-pointer"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.15em",
            color: "#8a7a56",
            background: "rgba(201,168,76,0.08)",
            border: "1px solid rgba(201,168,76,0.25)",
          }}
        >
          <ChevronLeft size={14} />
          BACK
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.06, boxShadow: `0 0 40px ${hall.accentGlow}` }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onReserve(activeHall)}
          className="ml-0 px-5 py-3 rounded-full cursor-pointer"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: "#0a0800",
            background: `linear-gradient(135deg, ${hall.accentColor} 0%, #f5e6c8 50%, ${hall.accentColor} 100%)`,
            border: "none",
            boxShadow: `0 0 24px ${hall.accentGlow}55`,
            transition: "box-shadow 0.3s ease",
          }}
        >
          RESERVE NOW
        </motion.button>
      </div>
    </motion.div>
  );
}
