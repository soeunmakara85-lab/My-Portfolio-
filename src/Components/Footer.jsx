
import React from "react";
import { motion } from "framer-motion";

// ========================================
// ICON COMPONENT
// ========================================
function Icon({ name, className = "h-5 w-5" }) {
  const icons = {
    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </>
    ),
    up: (
      <>
        <path d="m18 15-6-6-6 6" />
      </>
    ),
    github: (
      <>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {icons[name]}
    </svg>
  );
}

// ========================================
// FOOTER DATA
// ========================================
const navigation = [
  { name: "HOME", href: "#home" },
  { name: "ABOUT", href: "#about" },
  { name: "PROJECTS", href: "#projects" },
  { name: "SKILLS", href: "#skills" },
  { name: "CONTACT", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/",
    icon: "github",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: "linkedin",
  },
  {
    name: "Email",
    href: "mailto:soeunmakara85@gmail.com",
    icon: "email",
  },
];

// ========================================
// FOOTER COMPONENT
// ========================================
function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="
      relative isolate overflow-hidden
      border-t border-black/10
      bg-white
      px-4 pb-8 pt-16
      sm:px-6 sm:pt-20
      lg:px-8
    ">

      {/* =================================
          BACKGROUND CIRCLES
      ================================= */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          -right-32 -top-48
          h-[350px] w-[350px]
          rounded-full border border-black/[0.04]
        "
      />

      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          -right-20 -top-36
          h-[230px] w-[230px]
          rounded-full border border-black/[0.04]
        "
      />

      {/* =================================
          MAIN CONTENT
      ================================= */}
      <div className="
        relative z-10 mx-auto
        max-w-7xl
      ">

        {/* TOP FOOTER */}
        <div className="
          grid grid-cols-1 gap-12
          pb-14
          md:grid-cols-2
          lg:grid-cols-[1.3fr_0.7fr_0.7fr]
          lg:gap-16
        ">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <a
              href="#home"
              className="
                inline-flex items-center gap-2
                text-2xl font-extrabold
                tracking-[-1.5px] text-black
              "
            >
              MAKARA
              <span className="text-gray-400">.</span>
            </a>

            <p className="
              mt-5 max-w-sm
              text-sm leading-7
              text-black/50
            ">
              A passionate developer focused on
              building modern, responsive, and
              meaningful digital experiences.
            </p>

            <p className="
              mt-6 text-[10px] font-bold
              uppercase tracking-[2px]
              text-black/40
            ">
              FULL STACK DEVELOPER
            </p>
          </motion.div>

          {/* NAVIGATION */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.15,
            }}
          >
            <h3 className="
              mb-6 text-[10px] font-bold
              uppercase tracking-[3px]
              text-black/40
            ">
              NAVIGATION
            </h3>

            <div className="flex flex-col items-start gap-4">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="
                    group flex items-center gap-2
                    text-xs font-bold
                    tracking-[1.5px]
                    text-black/65
                    transition-colors
                    hover:text-black
                  "
                >
                  <span className="
                    text-[9px] text-black/30
                  ">
                    0{index + 1}
                  </span>

                  {item.name}

                  <span className="
                    opacity-0 transition-all
                    group-hover:translate-x-1
                    group-hover:opacity-100
                  ">
                    <Icon name="arrow" className="h-3 w-3" />
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* SOCIAL LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
          >
            <h3 className="
              mb-6 text-[10px] font-bold
              uppercase tracking-[3px]
              text-black/40
            ">
              LET'S CONNECT
            </h3>

            <div className="flex flex-col gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target={
                    social.name === "Email"
                      ? undefined
                      : "_blank"
                  }
                  rel={
                    social.name === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  whileHover={{ x: 5 }}
                  className="
                    group flex items-center
                    justify-between
                    rounded-xl border
                    border-black/10
                    px-4 py-3
                    transition-all duration-300
                    hover:border-black/30
                    hover:bg-[#fafafa]
                  "
                >
                  <span className="
                    flex items-center gap-3
                    text-xs font-semibold
                    text-black/65
                    group-hover:text-black
                  ">
                    <Icon
                      name={social.icon}
                      className="h-4 w-4"
                    />

                    {social.name}
                  </span>

                  <Icon
                    name="arrow"
                    className="
                      h-4 w-4 text-black/30
                      transition-all duration-300
                      group-hover:-translate-y-1
                      group-hover:translate-x-1
                      group-hover:text-black
                    "
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* BIG FOOTER TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
            overflow-hidden
            border-y border-black/10
            py-8 sm:py-12
          "
        >
          <p className="
            text-center
            text-[clamp(3rem,12vw,10rem)]
            font-extrabold
            leading-none
            tracking-[-0.08em]
            text-black/[0.035]
            select-none
          ">
            MAKARA.
          </p>
        </motion.div>

        {/* BOTTOM FOOTER */}
        <div className="
          flex flex-col
          items-center justify-between
          gap-5 pt-7
          sm:flex-row
        ">
          <p className="
            text-center text-[10px]
            font-medium tracking-wide
            text-black/40
            sm:text-left
          ">
            © {currentYear} MAKARA. All rights reserved.
          </p>

          <p className="
            text-[10px] font-medium
            tracking-wide text-black/40
          ">
            DESIGNED & BUILT WITH PASSION.
          </p>

          {/* BACK TO TOP */}
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{
              y: -4,
              backgroundColor: "#000000",
              color: "#ffffff",
            }}
            whileTap={{ scale: 0.9 }}
            className="
              flex h-11 w-11
              items-center justify-center
              rounded-full
              border border-black/15
              bg-white text-black
              transition-colors duration-300
            "
            aria-label="Back to top"
          >
            <Icon name="up" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
