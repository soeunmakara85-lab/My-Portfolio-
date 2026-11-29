
import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const navLinks = [
    { name: "HOME", href: "#home" },
    { name: "ABOUTS", href: "#about" },
    { name: "PROJECTS", href: "#projects" },
    { name: "SKILLS", href: "#skills" },
  ];

  const sectionIds = [
    "home",
    "about",
    "projects",
    "skills",
    "contact",
  ];

  // NAVIGATION CLICK
  const handleNavClick = (event, href) => {
    event.preventDefault();

    const sectionId = href.replace("#", "");
    const section = document.getElementById(sectionId);

    setActiveLink(href);
    setMenuOpen(false);

    if (section) {
      const sectionPosition =
        section.getBoundingClientRect().top + window.scrollY - 110;

      window.history.replaceState(null, "", href);

      window.scrollTo({
        top: sectionPosition,
        behavior: "smooth",
      });
    }
  };

  // ACTIVE LINK WHILE SCROLLING
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        let currentSection = "#home";
        const scrollPosition = window.scrollY + 180;

        sectionIds.forEach((id) => {
          const section = document.getElementById(id);

          if (section && section.offsetTop <= scrollPosition) {
            currentSection = `#${id}`;
          }
        });

        setActiveLink(currentSection);
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="fixed left-0 top-0 z-50 w-full px-4 pt-5">

      {/* NAVBAR */}
      <nav
        className="
          mx-auto flex w-full max-w-4xl
          items-center justify-between
          rounded-full
          border border-gray-200
          bg-white
          px-7 py-3
          shadow-[0_8px_35px_rgba(0,0,0,0.15)]
          backdrop-blur-xl
          transition-all duration-300
        "
      >

        {/* LOGO */}
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, "#home")}
          className="
            shrink-0 text-base font-extrabold
            tracking-wide text-black
          "
        >
          MAKARA
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-5 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(event) =>
                handleNavClick(event, link.href)
              }
              className={`
                nav-link whitespace-nowrap
                text-[11px] font-semibold tracking-wide
                transition-all duration-300
                ${
                  activeLink === link.href
                    ? "active-link text-black"
                    : "text-gray-600 hover:text-black"
                }
              `}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP CONTACT */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            onClick={(event) =>
              handleNavClick(event, "#contact")
            }
            className="
              flex shrink-0 items-center gap-2
              rounded-full
              bg-black px-5 py-2.5
              text-[11px] font-semibold text-white
              shadow-md
              transition-all duration-300
              hover:-translate-y-0.5
            "
          >
            CONTACT

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              className="h-3.5 w-3.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="
              flex h-8 w-8 items-center justify-center
              rounded-full
              bg-white text-black
              shadow-sm
              transition-all duration-300
              hover:bg-gray-100
            "
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE DROPDOWN */}
      <div
        className={`
          mx-auto mt-3 w-full max-w-4xl
          overflow-hidden rounded-3xl
          border border-gray-200
          bg-white
          shadow-[0_12px_35px_rgba(0,0,0,0.15)]
          transition-all duration-300 md:hidden
          ${
            menuOpen
              ? "max-h-96 translate-y-0 p-4 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-2 border-transparent p-0 opacity-0"
          }
        `}
      >
        <div className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(event) =>
                handleNavClick(event, link.href)
              }
              className={`
                rounded-xl px-4 py-2.5
                text-xs font-semibold
                transition-all duration-200
                ${
                  activeLink === link.href
                    ? "bg-gray-100 text-black"
                    : "text-gray-700 hover:bg-gray-100 hover:text-black"
                }
              `}
            >
              {link.name}
            </a>
          ))}

          {/* MOBILE CONTACT */}
          <a
            href="#contact"
            onClick={(event) =>
              handleNavClick(event, "#contact")
            }
            className="
              mt-2 flex items-center justify-center gap-2
              rounded-full
              bg-black px-5 py-2.5
              text-xs font-semibold text-white
              shadow-md
              transition-all duration-300
            "
          >
            CONTACT
            <span>↗</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
