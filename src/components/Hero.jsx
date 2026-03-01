import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="
        relative
        min-h-screen
        flex flex-col
        items-center
        justify-center
        text-center
        scroll-mt-[120px]
      "
    >
      {/* background decorative container (keeps hero-bg CSS) */}
      <div className="hero-bg absolute inset-0 -z-10" aria-hidden="true" />

      {/* HERO TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="
          hero-title
          font-heading
          font-normal
          max-w-[1200px]
          text-center
          px-4
        "
      >
        Efficiency that supports Empathy
      </motion.h1>

      {/* SUBTITLE */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.06 }}
        className="mt-4 text-[18px] text-black/70 max-w-[760px] font-inter"
      >
         Reducing administrative burden to support clinical care.
      </motion.p>

      {/* CTA */}
      <motion.button
        onClick={() => navigate("/waitlist")}
        whileHover={{ scale: 1.05, opacity: 0.95, backgroundColor: "#3d3d3d" }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="
          mt-8
          bg-black
          text-white
          px-8
          py-3
          font-inter
          font-medium
          rounded-xl
          shadow-md
          cta-fixed-size
        "
        style={{
          /* allow CSS media queries to control size - fallback */
          width: 160,
          height: 59,
        }}
      >
        Join Waitlist
      </motion.button>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-12 flex flex-col items-center text-[10px] tracking-[0.25em] text-black/40">
        <motion.div
          className="scroll-anim"
          initial={{ y: 0, opacity: 1 }}
          animate={{ y: 14, opacity: 0 }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
        >
          SCROLL
        </motion.div>

        <motion.div
          className="w-px bg-black/30 mt-1 scroll-anim"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 26, opacity: 1 }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
        />
      </div>
    </section>
  );
}


