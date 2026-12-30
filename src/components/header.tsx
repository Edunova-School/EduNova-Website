// import logo from "../assets/EDUNOVA VERTICAL.webp";
// import { Link, useLocation } from "react-router-dom";
// import { useState } from "react";
// const navLinks = [
//   { label: "Home", path: "/" },
//   { label: "Programs", path: "/program" },
//   { label: "Admissions", path: "/admission" },
//   { label: "About", path: "/about" },
//   { label: "Contact", path: "/contact" },
// ];

// export default function Header() {
//   const location = useLocation();
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="relative">
//       <div className="bg-[#F8FAFC] py-2 px-4 ">
//         <div className="flex justify-between">
//           <img
//             src={logo}
//             alt="EduNova"
//             className="h-[65px] w-[90px] md:w-[95px] lg:h-[85px] lg:w-[130px]"
//           />
//           <nav className="hidden md:flex items-center gap-4 lg:gap-8">
//             {navLinks.map((navLink, index) => {
//              const isActive =
//   navLink.path === "/"
//     ? location.pathname === "/"
//     : location.pathname === navLink.path ||
//       location.pathname.startsWith(`${navLink.path}/`);
//               return (
//                 <Link
//                   key={index}
//                   to={navLink.path}
//                   className={`relative px-3 py-2 rounded-md text-sm lg:text-lg whitespace-nowrap
//   transition-all duration-300 ease-in-out
//   ${
//     isActive
//       ? "text-[#1E3A8A] font-semibold bg-[#1E3A8A]/[0.06]"
//       : "text-[#1E3A8A]/70 font-medium hover:text-[#1E3A8A] hover:bg-[#1E3A8A]/[0.04]"
//   }
//   after:content-[''] after:absolute after:left-3 after:right-3
//   after:bottom-0 after:h-[2px] after:rounded-full
//   after:bg-[#B8901F] after:transition-transform after:duration-300
//   ${isActive ? "after:scale-x-100" : "after:scale-x-0"}
// `}
//                 >
//                   {navLink.label}
//                 </Link>
//               );
//             })}
//           </nav>
//           <div className="hidden md:flex items-center gap-3 lg:gap-6">
//             <a
//               href="https://edu-nova-portal-b77l.vercel.app/"
//               className="bg-[#1E3A8A] text-xs lg:text-sm font-medium text-white/90 px-3 py-2 lg:px-4 lg:py-2.5 rounded-sm hover:-translate-y-[2px] hover:shadow-sm transition-all duration-300 whitespace-nowrap"
//             >
//               Portal login
//             </a>
//             <a
//               href="https://edu-nova-admission-8dg7.vercel.app/"
//               className="bg-[#B8901F] text-[#1E3A8A] text-xs lg:text-sm font-semibold px-3 py-2 lg:px-4 lg:py-2.5 rounded-sm transition-all duration-300 hover:-translate-y-[2px] hover:shadow-sm whitespace-nowrap"
//             >
//               Apply now
//             </a>
//           </div>
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             aria-label="Toggle menu"
//             aria-expanded={isOpen}
//             className="flex md:hidden pr-6 flex-col justify-center items-center gap-1.5 w-10 h-10 cursor-pointer"
//           >
//             <span
//               className={`block w-6 h-[1.5px] bg-[#1E3A8A] transition-all duration-300 origin-center ${isOpen ? "rotate-45 translate-y-[7px]" : ""}`}
//             />
//             <span
//               className={`block w-6 h-[1.5px] bg-[#1E3A8A] transition-all duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}
//             />
//             <span
//               className={`block w-6 h-[1.5px] bg-[#1E3A8A] transition-all duration-300 origin-center ${isOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
//             />
//           </button>
//         </div>
//       </div>

//       {isOpen && (
//         <nav className="absolute z-10 left-0 right-0 flex flex-col md:hidden bg-[#F8FAFC] text-sm font-medium">
//           {navLinks.map((navLink, index) => {
//             const isActive =
//   navLink.path === "/"
//     ? location.pathname === "/"
//     : location.pathname === navLink.path ||
//       location.pathname.startsWith(`${navLink.path}/`);
//             return (
//               <Link
//                 key={index}
//                 to={navLink.path}
//                 onClick={() => setIsOpen(false)}
//                 className={`relative px-4 py-3 border-b border-[#1E3A8A]/10
//   transition-all duration-200
//   ${
//     isActive
//       ? "text-[#1E3A8A] font-semibold bg-[#1E3A8A]/[0.06] border-l-[3px] border-l-[#B8901F]"
//       : "text-[#1E3A8A]/75 hover:bg-[#1E3A8A]/[0.03]"
//   }
// `}
//               >
//                 {navLink.label}
//               </Link>
//             );
//           })}
//           <div className="flex mb-3 justify-center gap-5 mt-2 mx-4">
//             <a
//               href="https://edu-nova-portal-b77l.vercel.app/"
//               onClick={() => setIsOpen(false)}
//               className="bg-[#1E3A8A] text-md font-medium text-[#B8901F] text-center w-full px-3 py-2.5 rounded-sm hover:-translate-y-[2px] hover:shadow-sm transition-all duration-300"
//             >
//               Portal login
//             </a>
//             <a
//               href="https://edu-nova-admission-8dg7.vercel.app/"
//               onClick={() => setIsOpen(false)}
//               className="bg-[#B8901F] text-[#1E3A8A] text-md font-semibold text-center w-full px-3 py-2.5 rounded-sm transition-all duration-300 hover:-translate-y-[2px] hover:shadow-sm"
//             >
//               Apply now
//             </a>
//           </div>
//         </nav>
//       )}
//     </div>
//   );
// }

import logo from "../assets/EDUNOVA VERTICAL.webp";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Programs", path: "/program" },
  { label: "Admissions", path: "/admission" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Header() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [showLaunchPopup, setShowLaunchPopup] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const previousScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const previousY = previousScrollY.current;

      // Always show the header at the top
      if (currentScrollY <= 10) {
        setIsHeaderVisible(true);
      } 
      // Scrolling down: hide header
      else if (currentScrollY > previousY + 5) {
        setIsHeaderVisible(false);
      } 
      // Scrolling up: show header
      else if (currentScrollY < previousY - 5) {
        setIsHeaderVisible(true);
      }

      previousScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const openLaunchPopup = () => {
    setIsOpen(false);
    setShowLaunchPopup(true);
  };

  return (
    <>
      <div className={`sticky top-0 z-50 transition-all duration-300 ease-in-out ${isHeaderVisible ? "translate-y-0 opacity-100": "-translate-y-full opacity-0 pointer-events-none"}`}>
        <div className="bg-[#F8FAFC] py-2 px-4">
          <div className="flex justify-between">
            <img
              src={logo}
              alt="EduNova"
              className="h-[65px] w-[90px] md:w-[95px] lg:h-[85px] lg:w-[130px]"
            />

            <nav className="hidden md:flex items-center gap-4 lg:gap-8">
              {navLinks.map((navLink, index) => {
                const isActive =
                  navLink.path === "/"
                    ? location.pathname === "/"
                    : location.pathname === navLink.path ||
                      location.pathname.startsWith(`${navLink.path}/`);

                return (
                  <Link
                    key={index}
                    to={navLink.path}
                    className={`relative px-3 py-2 rounded-md text-sm lg:text-lg whitespace-nowrap
                    transition-all duration-300 ease-in-out
                    ${
                      isActive
                        ? "text-[#1E3A8A] font-semibold bg-[#1E3A8A]/[0.06]"
                        : "text-[#1E3A8A]/70 font-medium hover:text-[#1E3A8A] hover:bg-[#1E3A8A]/[0.04]"
                    }
                    after:content-[''] after:absolute after:left-3 after:right-3
                    after:bottom-0 after:h-[2px] after:rounded-full
                    after:bg-[#B8901F] after:transition-transform after:duration-300
                    ${isActive ? "after:scale-x-100" : "after:scale-x-0"}`}
                  >
                    {navLink.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop buttons */}
            <div className="hidden md:flex items-center gap-3 lg:gap-6">
              <button
                type="button"
                onClick={openLaunchPopup}
                className="bg-[#1E3A8A] text-xs lg:text-sm font-medium text-white/90 px-3 py-2 lg:px-4 lg:py-2.5 rounded-sm hover:-translate-y-[2px] hover:shadow-sm transition-all duration-300 whitespace-nowrap"
              >
                Portal login
              </button>

              <a
              href="https://edu-nova-admission-8dg7.vercel.app/"
              onClick={() => setIsOpen(false)}
              className="bg-[#B8901F] text-[#1E3A8A] text-md font-semibold text-center w-full px-3 py-2.5 rounded-sm transition-all duration-300 hover:-translate-y-[2px] hover:shadow-sm"
            >
              Apply now
            </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              className="flex md:hidden pr-6 flex-col justify-center items-center gap-1.5 w-10 h-10 cursor-pointer"
            >
              <span
                className={`block w-6 h-[1.5px] bg-[#1E3A8A] transition-all duration-300 origin-center ${
                  isOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />

              <span
                className={`block w-6 h-[1.5px] bg-[#1E3A8A] transition-all duration-300 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />

              <span
                className={`block w-6 h-[1.5px] bg-[#1E3A8A] transition-all duration-300 origin-center ${
                  isOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isOpen && (
          <nav className="absolute z-10 left-0 right-0 flex flex-col md:hidden bg-[#F8FAFC] text-sm font-medium">
            {navLinks.map((navLink, index) => {
              const isActive =
                navLink.path === "/"
                  ? location.pathname === "/"
                  : location.pathname === navLink.path ||
                    location.pathname.startsWith(`${navLink.path}/`);

              return (
                <Link
                  key={index}
                  to={navLink.path}
                  onClick={() => setIsOpen(false)}
                  className={`relative px-4 py-3 border-b border-[#1E3A8A]/10 transition-all duration-200
                  ${
                    isActive
                      ? "text-[#1E3A8A] font-semibold bg-[#1E3A8A]/[0.06] border-l-[3px] border-l-[#B8901F]"
                      : "text-[#1E3A8A]/75 hover:bg-[#1E3A8A]/[0.03]"
                  }`}
                >
                  {navLink.label}
                </Link>
              );
            })}

            <div className="flex mb-3 justify-center gap-5 mt-2 mx-4">
              <button
                type="button"
                onClick={openLaunchPopup}
                className="bg-[#1E3A8A] text-md font-medium text-[#B8901F] text-center w-full px-3 py-2.5 rounded-sm hover:-translate-y-[2px] hover:shadow-sm transition-all duration-300"
              >
                Portal login
              </button>

               <a
              href="https://edu-nova-admission-8dg7.vercel.app/"
              onClick={() => setIsOpen(false)}
              className="bg-[#B8901F] text-[#1E3A8A] text-md font-semibold text-center w-full px-3 py-2.5 rounded-sm transition-all duration-300 hover:-translate-y-[2px] hover:shadow-sm"
            >
              Apply now
            </a>
            </div>
          </nav>
        )}
      </div>

      {/* Santa Nova popup */}
      {showLaunchPopup && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050B16]/75 backdrop-blur-sm px-5 py-8"
          onClick={() => setShowLaunchPopup(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="launch-popup-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-[#F8FAFC] rounded-3xl overflow-hidden shadow-2xl animate-[popupIn_0.35s_ease-out]"
          >
            {/* Decorative top section */}
            <div className="relative bg-[#0B1524] px-7 pt-9 pb-10 text-center overflow-hidden">
              <div className="absolute top-3 left-5 text-white/20 text-xl">✦</div>
              <div className="absolute top-8 right-7 text-[#B8901F]/50 text-2xl">✧</div>
              <div className="absolute bottom-4 left-10 text-[#B8901F]/40">✦</div>
              <div className="absolute bottom-7 right-12 text-white/20">✧</div>

              <div className="relative text-6xl mb-5">
                🎅🏽
              </div>

              <p className="text-[#B8901F] font-mono text-[11px] uppercase tracking-[0.25em] mb-3">
                A little Christmas announcement
              </p>

              <h2
                id="launch-popup-title"
                className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight"
              >
                Ho Ho Hold On!
              </h2>

              <p className="text-white/60 text-sm mt-3">
                Santa Nova has a message for you...
              </p>
            </div>

            {/* Message */}
            <div className="px-7 py-8 text-center">
              <p className="text-[#14263F] text-base leading-relaxed">
                Santa Nova is still wrapping things up! 🎁
              </p>

              <p className="text-black/55 text-sm leading-relaxed mt-3">
                The EduNova portal is ready, but it isn't under your Christmas
                tree just yet. We're saving the big reveal for the official
                launch.
              </p>

              <p className="font-serif italic text-[#B8901F] text-lg mt-5">
                Good things are worth the wait!
              </p>

              <button
                type="button"
                onClick={() => setShowLaunchPopup(false)}
                className="mt-7 w-full bg-[#0B1524] text-white font-semibold text-sm py-3.5 px-6 rounded-xl transition-all duration-300 hover:bg-[#14263F] hover:-translate-y-0.5 hover:shadow-lg"
              >
                Okay, Santa! 😂
              </button>

              <p className="text-[10px] text-black/35 mt-5 tracking-wider uppercase">
                EduNova University · Coming Soon
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
