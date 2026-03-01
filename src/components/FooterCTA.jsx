import { useNavigate, useLocation } from "react-router-dom";

export default function FooterCTA() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleContactClick = () => {
    // If already on home, just scroll
    if (location.pathname === "/" || location.pathname === "/home") {
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
      });
    } 
    // Otherwise navigate to home and tell it where to scroll
    else {
      navigate("/", { state: { scrollTo: "contact" } });
    }
  };

  return (
    <section className="mb-12">
      <div className="bg-white p-6 rounded-2xl shadow-soft-xl flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* TEXT */}
        <div className="text-center md:text-left">
          <h3 className="font-bold text-xl leading-snug md:leading-normal">
            Have Questions? We're Here to Help!
          </h3>
          <p className="text-l text-black/60 mt-1 leading-relaxed">
            Reach out to our support team for any queries or assistance.
          </p>
        </div>

        {/* BUTTON */}
        <div className="mt-3 md:mt-0 flex justify-center md:block">
          <button
  onClick={handleContactClick}
  className="
    bg-black
    text-white
    py-2
    px-4
    rounded-md

    transition-all
    duration-200
    ease-out

    hover:-translate-y-[1px]
    hover:shadow-lg
    hover:bg-black/90

    active:translate-y-0
    active:shadow-md

    focus:outline-none
    focus-visible:ring-2
    focus-visible:ring-black/40
    focus-visible:ring-offset-2
    focus-visible:ring-offset-white
  "
>
  Contact Us
</button>

        </div>

      </div>
    </section>
  );
}
