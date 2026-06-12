import { useEffect, useRef } from "react";
import { motion } from "motion/react";

interface LandingPageProps {
  onViewHalls: () => void;
}

export function LandingPage({ onViewHalls }: LandingPageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; alpha: number; alphaDir: number;
    }[] = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.6 - 0.2,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random(),
        alphaDir: Math.random() > 0.5 ? 1 : -1,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.alphaDir * 0.008;
        if (p.alpha >= 1) p.alphaDir = -1;
        if (p.alpha <= 0) p.alphaDir = 1;
        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha * 0.8})`;
        ctx.shadowColor = "rgba(212, 175, 55, 0.6)";
        ctx.shadowBlur = 8;
        ctx.fill();
      });

      // Light streaks
      for (let i = 0; i < 3; i++) {
        const x = (Date.now() / 8000 + i * 0.33) % 1;
        const grad = ctx.createLinearGradient(
          canvas.width * x - 100, 0,
          canvas.width * x + 100, canvas.height
        );
        grad.addColorStop(0, "rgba(212,175,55,0)");
        grad.addColorStop(0.5, "rgba(212,175,55,0.04)");
        grad.addColorStop(1, "rgba(212,175,55,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(canvas.width * x - 100, 0, 200, canvas.height);
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#241d01" }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1764974345467-f301662dbb3d?w=1920&h=1080&fit=crop&auto=format)`,
          filter: "blur(.9px) brightness(.33)",
        }}
      />
      {/* Dark overlay with gold gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(96, 78, 4, 0.7) 0%, rgba(251, 204, 15, 0.3) 40%, rgba(10,8,0,0.6) 70%, rgba(10,8,0,0.95) 100%)",
        }}
      />
      {/* Gold ambient glow center */}
      <div
        className="absolute"
        style={{
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "60vw",
          height: "40vh",
          background:
            "radial-gradient(ellipse, rgba(201,168,76,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        {/* Logo */}
        <motion.div
  initial={{ opacity: 0, y: -30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, ease: "easeOut" }}
  className="mb-6 flex items-center gap-3 sm:gap-4"
>
  <img
    src="/image/0000.png"
    alt="Sunny Point Hotel"
    style={{
      width: "clamp(48px, 8vw, 70px)",
height: "clamp(48px, 8vw, 70px)",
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
        fontSize: "clamp(1.4rem, 4vw, 2rem)",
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
       fontSize: "clamp(0.45rem, 1.5vw, 0.7rem)",
        letterSpacing: "0.45em",
        marginTop: "6px",
        
      }}
    >
      HOTEL
    </div>
  </div>
</motion.div>

        

        <motion.h1
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "Playfair Display, serif",
            fontWeight: 900,
            fontSize: "clamp(4rem, 14vw, 11rem)",
            lineHeight: 0.9,
            color: "transparent",
            backgroundImage:
              "linear-gradient(135deg, #c9a84c 0%, #f0d98a 40%, #c9a84c 60%, #8a6e2a 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            textShadow: "none",
            letterSpacing: "-0.02em",
          }}
        >
          RENT-A-PLACE
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="my-6"
          style={{
            height: "1px",
            width: "160px",
            background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          style={{
            fontFamily: "Playfair Display, serif",
            fontStyle: "italic",
            fontSize: "clamp(1rem, 2.5vw, 1.5rem)",
            color: "#d4c49a",
            maxWidth: "560px",
            lineHeight: 1.6,
          }}
        >
          WITH OUTSIDE CATERER
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.8 }}
          whileHover={{ scale: 1.06, boxShadow: "0 0 50px rgba(201,168,76,0.6)" }}
          whileTap={{ scale: 0.97 }}
          onClick={onViewHalls}
          className="mt-10 px-12 py-4 uppercase cursor-pointer"
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            fontSize: "0.85rem",
            letterSpacing: "0.25em",
            color: "#0a0800",
            background: "linear-gradient(135deg, #c9a84c 0%, #f0d98a 50%, #c9a84c 100%)",
            borderRadius: "100px",
            border: "none",
            boxShadow: "0 0 30px rgba(201,168,76,0.35), 0 4px 20px rgba(0,0,0,0.4)",
            transition: "box-shadow 0.3s ease",
          }}
        >
          VIEW HALLS
        </motion.button>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #0a0800, transparent)",
          zIndex: 2,
        }}
      />
    </div>
  );
}
