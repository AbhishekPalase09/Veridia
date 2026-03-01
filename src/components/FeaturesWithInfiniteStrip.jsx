import {
  Folder,
  Activity,
  FilePenLine,
  History
} from "lucide-react";

import { motion } from "framer-motion";

/* ================== DATA ================== */
const TOP_FEATURES = [
  {
    icon: Folder,
    title: "Session Management",
    desc: "Easily upload and share project files securely.",
    color: "#FF4F4F",
  },
  {
    icon: Activity,
    title: "Progress Tracking",
    desc: "Keep your team aligned with real-time updates.",
    color: "#2FB67D",
  },
  {
    icon: FilePenLine,
    title: "Editable Note Sections",
    desc: "Log work hours directly within the platform.",
    color: "#F59E0B",
  },
  {
    icon: History,
    title: "Version History",
    desc: "Organize tasks with editable tags for quick filtering.",
    color: "#7C5AF8",
  },
];


const STRIP_FEATURES = [
  { label: "AI Documentation", color: "#FF2F2F" },
  { label: "Integrated Billing", color: "#D511FD" },
  { label: "Charge Capture", color: "#5DC983" },
  { label: "Instant Superbills", color: "#8A43E1" },
  { label: "Client Records", color: "#F2BE00" },
  { label: "Treatment Notes", color: "#5E6AD2" },
];

/* ================== COMPONENT ================== */

export default function FeaturesWithInfiniteStrip() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fffdfc] to-[#f7f5f2] py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* ================= TOP FEATURES ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {TOP_FEATURES.map((item, i) => (
            <div
              key={i}
              className="relative flex flex-col gap-3 px-6 py-4 sm:gap-4 sm:py-10"

            >
              {/* Icon */}
              <div
  className="h-10 w-10 flex items-center justify-center rounded-md"
  style={{ color: item.color }}
  aria-hidden
>
  <item.icon size={22} strokeWidth={1.75} />
</div>


              {/* Title */}
              <h3 className="text-[20px] font-semibold text-black">
                {item.title}
              </h3>

              {/* Description */}
              <p className="max-w-[320px] text-[15px] text-black/60">
                {item.desc}
              </p>

              {/* MOBILE horizontal divider */}
              {i < TOP_FEATURES.length - 1 && (
                <div className="block sm:hidden mt-2 h-px w-full bg-black/10" />
              )}

              {/* DESKTOP vertical divider */}
              {i < TOP_FEATURES.length - 1 && (
                <div
                  className="absolute right-0 top-6 bottom-6 hidden lg:block w-px"
                  style={{
                    background: "linear-gradient(#00000012,#00000008)",
                  }}
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>

        {/* ================= CENTER DIVIDER ================= */}
                <div className="relative my-12 flex items-center justify-center px-6 gap-4">

                  {/* Left line */}
                  <div className="flex items-center gap-2 flex-1 justify-end max-w-[72px] sm:max-w-none">
                    <div className="h-px w-full bg-black/10" />
                    <span className="h-1 w-1 rounded-full bg-black/20" />
                  </div>

                  {/* Center pill */}
                  <span
                    className="
                      rounded-full
                      bg-white
                      px-4 sm:px-5
                      py-2
                      text-[14px] sm:text-[17px]
                      font-medium
                      text-black
                      shadow
                      whitespace-nowrap
                      text-center
                      flex-shrink-0
                    "
                  >
                    Other Interesting Features
                  </span>

                  {/* Right line */}
                  <div className="flex items-center gap-2 flex-1 max-w-[72px] sm:max-w-none">
                    <span className="h-1 w-1 rounded-full bg-black/20" />
                    <div className="h-px w-full bg-black/10" />
                  </div>

                </div>


        {/* ================= INFINITE STRIP ================= */}
        <div className="relative overflow-hidden py-6">

          {/* Fade left */}
          <div
            className="
              pointer-events-none absolute left-0 top-0 z-20 h-full
              w-[80px] sm:w-[220px]
              bg-gradient-to-r
              from-[#f7f5f2]/80 sm:from-[#f7f5f2]
              to-transparent
            "
          />

          {/* Fade right */}
          <div
            className="
              pointer-events-none absolute right-0 top-0 z-20 h-full
              w-[80px] sm:w-[220px]
              bg-gradient-to-l
              from-[#f7f5f2]/80 sm:from-[#f7f5f2]
              to-transparent
            "
          />

          <motion.div
            className="flex w-max gap-4 px-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 28,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {[...STRIP_FEATURES, ...STRIP_FEATURES].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl bg-white px-5 py-3 shadow-sm"
              >
                <span
                  className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-[14px] sm:text-base font-medium text-black">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
