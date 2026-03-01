import React from "react";

export default function AboutCard() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="about"
      className="
        scroll-mt-[120px]
        mb-24

        /* MOBILE: BREAK OUT */
        relative
        left-1/2 right-1/2
        -ml-[50vw] -mr-[50vw]
        w-screen
        px-3

        /* TABLET + DESKTOP: NORMAL */
        sm:static
        sm:mx-auto
        sm:w-full
        sm:px-6
        lg:px-0
      "
    >
      {/* OUTER SOFT BORDER */}
      <div
        className="
          rounded-[28px]
          w-full
          max-w-none
          sm:max-w-full
        "
        style={{
          background:
            "linear-gradient(135deg, #c7bfff, #ffd6a5, #fbcfe8)",
        }}
      >
        {/* CARD */}
        <div
          className="
            relative
            overflow-hidden
            rounded-[26px]
            bg-white
            px-5 py-10
            sm:px-8 sm:py-12
            lg:px-16 lg:py-[72px]
          "
        >
          {/* RIGHT-SIDE GRADIENT GLOW */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                linear-gradient(
                  90deg,
                  rgba(255,255,255,1) 0%,
                  rgba(255,247,237,0.0) 45%,
                  rgba(253,242,248,0.35) 65%,
                  rgba(192,132,252,0.65) 100%
                )
              `,
            }}
          />

          {/* CONTENT */}
          <div
            className="
              relative
              w-full
              max-w-none
              lg:max-w-[620px]
              mx-auto
              lg:mx-0
              text-center
              lg:text-left
              flex
              flex-col
              items-center
              lg:items-start
            "
          >
            {/* PILL */}
            <div
              className="mb-2 inline-block rounded-full px-4 py-1.5 text-[15px] sm:text-[16px] font-medium"
              style={{
                background: "rgba(17,24,39,0.04)",
                color: "#111827",
              }}
            >
              About Us
            </div>

            {/* TITLE */}
            <h2
              className="
                font-heading
                font-semibold
                text-[36px]
                leading-tight
                sm:text-[44px]
                lg:text-[52px]
                text-black
              "
              style={{
                WebkitFontSmoothing: "antialiased",
                MozOsxFontSmoothing: "grayscale",
              }}
            >
              Veridia
            </h2>

            {/* BODY */}
            <p
              className="
                mt-5
                text-[16px]
                sm:text-[17px]
                lg:text-[18px]
                leading-relaxed
                text-[#3D3D3D]
              "
              style={{
                fontFamily:
                  '"Inter Display","Inter","Inter Display Placeholder",ui-sans-serif,system-ui,-apple-system',
              }}
            >
              Veridia was created to support the people who support mental
              health. Across India, clinicians spend countless hours on
              documentation, scheduling, and billing - time that takes them
              away from meaningful care.
            </p>

            <p
              className="
                mt-4
                text-[16px]
                sm:text-[17px]
                lg:text-[18px]
                leading-relaxed
                text-[#3D3D3D]
              "
              style={{
                fontFamily:
                  '"Inter Display","Inter","Inter Display Placeholder",ui-sans-serif,system-ui,-apple-system',
              }}
            >
              We built Veridia as a clinician-first platform that lightens
              this administrative load. Our AI doesn’t replace
              professionals; it assists them, turning complex back-office
              tasks into simple, seamless workflows.
            </p>

            <p
              className="
                mt-4
                text-[16px]
                sm:text-[17px]
                lg:text-[18px]
                leading-relaxed
                text-[#3D3D3D]
              "
              style={{
                fontFamily:
                  '"Inter Display","Inter","Inter Display Placeholder",ui-sans-serif,system-ui,-apple-system',
              }}
            >
              We stand by one promise:
            </p>

            <p
              className="
                mt-1
                text-[16px]
                sm:text-[17px]
                lg:text-[18px]
                font-semibold
                leading-relaxed
                text-[rgba(15,23,42,0.85)]
              "
            >
              Efficiency should support empathy - never replace it.
            </p>

            {/* CTA */}
            <div className="mt-8 sm:mt-10">
              <button
                onClick={scrollToContact}
                className="
                  rounded-xl
                  bg-black
                  px-7 py-4
                  text-[16px]
                  sm:text-[17px]
                  font-medium
                  text-white
                  transition
                  hover:opacity-90

                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-black
                  focus-visible:ring-offset-2
                "
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
