import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ITEMS = [
  "Billing headaches",
  "Working after hours",
  "Disorganized workflows",
  "Task overload",
];

const ITEM_HEIGHT_MOBILE = 50;
const ITEM_HEIGHT_DESKTOP = 68;

const VISIBLE_COUNT = 5;
const CENTER_INDEX = Math.floor(VISIBLE_COUNT / 2);
const LOOP = Array.from({ length: 200 }, () => ITEMS).flat();

export default function WaveGoodbye() {
  const [index, setIndex] = useState(ITEMS.length);
  const [itemHeight, setItemHeight] = useState(
    typeof window !== "undefined" && window.innerWidth >= 768
      ? ITEM_HEIGHT_DESKTOP
      : ITEM_HEIGHT_MOBILE
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => i + 1);
    }, 1600);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setItemHeight(
        window.innerWidth >= 768
          ? ITEM_HEIGHT_DESKTOP
          : ITEM_HEIGHT_MOBILE
      );
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="py-24 md:py-40 lg:py-48">
      <div className="max-w-[1100px] mx-auto flex flex-col lg:flex-row items-start lg:items-center gap-6 px-4">

        {/* LEFT — STATIC TEXT */}
        <div
          className="
            text-[28px]
            sm:text-[32px]
            md:text-[44px]
            lg:text-[52px]
            font-semibold
            text-left
          "
          style={{
            fontFamily: '"Inter Display","Inter Display Placeholder",sans-serif',
          }}
        >
          Wave goodbye to
        </div>

        {/* RIGHT — CONVEYOR */}
        <div
          className="relative overflow-hidden w-full lg:w-auto"
          style={{ height: itemHeight * VISIBLE_COUNT }}
        >
          <motion.div
            animate={{ y: -(index - CENTER_INDEX) * itemHeight }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="flex flex-col"
          >
            {LOOP.map((item, i) => {
              const distance = Math.abs(i - index);
              const isActive = distance === 0;

              let opacity = 0;
              if (distance === 0) opacity = 1;
              else if (distance === 1) opacity = 0.5;
              else if (distance === 2) opacity = 0.25;

              return (
                <div
                  key={`${item}-${i}`}
                  className="flex items-center"
                  style={{ height: itemHeight }}
                >
                  <span
                    className="
                      text-[26px]
                      sm:text-[26px]
                      md:text-[44px]
                      lg:text-[52px]
                      font-semibold
                      whitespace-nowrap
                      text-left
                    "
                    style={{
                      fontFamily:
                        '"Inter Display","Inter Display Placeholder",sans-serif',
                      opacity,
                      background: isActive
                        ? "linear-gradient(90deg,#ec4899,#f97316,#8b5cf6)"
                        : "none",
                      WebkitBackgroundClip: isActive ? "text" : "unset",
                      WebkitTextFillColor: isActive
                        ? "transparent"
                        : "rgba(0,0,0,0.22)",
                      color: isActive
                        ? "transparent"
                        : "rgba(0,0,0,0.22)",
                      transition: "opacity 0.35s ease",
                    }}
                  >
                    {item}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
