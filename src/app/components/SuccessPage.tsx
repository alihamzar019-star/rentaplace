import { motion } from "motion/react";
import { Facebook, Instagram, MessageCircle } from "lucide-react";

interface SuccessPageProps {
  onHome: () => void;
}

export function SuccessPage({ onHome }: SuccessPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4"
      style={{ background: "#0a0800" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1764974345467-f301662dbb3d?w=1920&h=1080&fit=crop&auto=format)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(6px) brightness(0.15)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, rgba(10,8,0,0.95) 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Logo */}
<motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  className="flex items-center gap-3 sm:gap-4 mb-12"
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

        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
          className="relative mb-8 flex items-center justify-center"
          style={{ width: "100px", height: "100px" }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "rgba(201,168,76,0.08)",
              border: "2px solid rgba(201,168,76,0.5)",
              boxShadow: "0 0 50px rgba(201,168,76,0.3)",
            }}
          />
          <motion.svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            <motion.path
              d="M10 25 L20 36 L38 14"
              stroke="#c9a84c"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            />
          </motion.svg>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          style={{
            fontFamily: "Playfair Display, serif",
            fontWeight: 800,
            fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
            color: "transparent",
            backgroundImage: "linear-gradient(135deg, #c9a84c 0%, #f0d98a 50%, #c9a84c 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            lineHeight: 1.1,
          }}
        >
          Thank You!
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="my-5"
          style={{
            height: "1px",
            width: "120px",
            background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "clamp(0.85rem, 2vw, 1rem)",
            color: "#8a7a56",
            maxWidth: "400px",
            lineHeight: 1.8,
          }}
        >
          Your inquiry has been received successfully. Our team will contact you shortly.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(201,168,76,0.5)" }}
          whileTap={{ scale: 0.97 }}
          onClick={onHome}
          className="mt-10 px-10 py-4 rounded-full cursor-pointer uppercase"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: "#0a0800",
            background: "linear-gradient(135deg, #c9a84c 0%, #f0d98a 50%, #c9a84c 100%)",
            border: "none",
            boxShadow: "0 0 25px rgba(201,168,76,0.3)",
            transition: "box-shadow 0.3s ease",
          }}
        >
          BACK TO HOME
        </motion.button>

        {/* Social */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.7 }}
          className="flex items-center gap-6 mt-12"
        >
          {[
            { icon: <Facebook size={20} />, label: "Facebook" },
            { icon: <Instagram size={20} />, label: "Instagram" },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.35 6.35 0 00-.79-.05A6.34 6.34 0 003.15 15.3a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
                </svg>
              ),
              label: "TikTok",
            },
            { icon: <MessageCircle size={20} />, label: "Messenger" },
          ].map((s, i) => (
            <motion.button
              key={i}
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
      </div>
    </motion.div>
  );
}
