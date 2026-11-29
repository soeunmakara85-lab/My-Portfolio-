
import React from "react";
import { motion } from "framer-motion";

// ========================================
// PROJECT DATA
// ========================================
const projects = [
  {
    number: "01",
    title: "Master Code",
    category: "Education Platform",
    description:
      "A technology learning platform where users can explore programming courses, follow learning roadmaps, and discover practical projects.",
    tags: ["Learning Platform", "Courses", "Roadmap"],
    url: "https://mastercode.wasmer.app/",
    image: "/Project2.jpg",
  },
  {
    number: "02",
    title: "E-Store",
    category: "E-Commerce Website",
    description:
      "An online store project designed to provide a digital shopping experience through a modern website interface.",
    tags: ["E-Commerce", "Online Store", "Web Design"],
    url: "https://e-store-zl79.onrender.com/",
    image: "/Projects3.jpg",
  },
  {
    number: "03",
    title: "Burger Hub",
    category: "Food Ordering Website",
    description:
      "A food ordering website featuring a menu, food categories, shopping cart, special offers, and customer reviews.",
    tags: ["Food Ordering", "Shopping Cart", "UI Design"],
    url: "https://shop-gurger.wasmer.app/",
    image: "/projects4.jpg",
  },
  {
    number: "04",
    title: "Growly",
    category: "Business Software",
    description:
      "An all-in-one growth software landing page for local businesses, featuring lead management, automated follow-ups, and a dashboard preview.",
    tags: ["SaaS", "Business", "Dashboard"],
    url: "https://growthsoftware.wasmer.app/",
    image: "/Projects1.jpg",
  },
];

// ========================================
// ARROW ICON
// ========================================
function ArrowIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

// ========================================
// PROJECT IMAGE
// ========================================
function ProjectImage({ project }) {
  const [imageError, setImageError] = React.useState(false);

  return (
    <div
      className="relative w-full overflow-hidden bg-[#f5f5f5]"
      style={{ aspectRatio: "16 / 10" }}
    >
      {!imageError ? (
        <img
          src={project.image}
          alt={`${project.title} website screenshot`}
          loading="lazy"
          onError={() => setImageError(true)}
          className="
            absolute inset-0
            h-full w-full
            object-contain object-center
            transition-transform
            duration-700 ease-out
            group-hover:scale-[1.04]
          "
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold tracking-widest text-black/40">
            {project.title}
          </span>
        </div>
      )}

      {/* IMAGE OVERLAY */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          bg-black/[0.02]
          transition-colors duration-500
          group-hover:bg-black/[0.05]
        "
      />

      {/* PROJECT NUMBER */}
      <div
        className="
          absolute bottom-4 right-4
          flex h-10 w-10
          items-center justify-center
          rounded-full
          border border-black/10
          bg-white/95
          text-[10px] font-bold
          text-black shadow-sm
        "
      >
        {project.number}
      </div>

      {/* VIEW WEBSITE */}
      <div
        className="
          absolute bottom-4 left-4
          flex items-center gap-2
          rounded-full
          border border-black/10
          bg-white/95
          px-3 py-2
          opacity-100 shadow-sm
          transition-all duration-300
          sm:opacity-0
          sm:group-hover:opacity-100
        "
      >
        <span className="h-1.5 w-1.5 rounded-full bg-black" />

        <span
          className="
            text-[8px] font-bold
            uppercase tracking-[1.5px]
            text-black
          "
        >
          View Website
        </span>
      </div>
    </div>
  );
}

// ========================================
// PROJECT CARD
// ========================================
function ProjectCard({ project, index }) {
  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${project.title} website`}
      initial={{
        opacity: 0,
        y: 45,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: 0.7,
        delay: (index % 2) * 0.12,
        ease: "easeOut",
      }}
      whileHover={{
        y: -7,
      }}
      className="
        group block min-w-0
        overflow-hidden
        rounded-[20px]
        border border-black/10
        bg-white
        transition-all duration-500
        hover:border-black/30
        hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-black
        focus-visible:ring-offset-4
      "
    >
      {/* WEBSITE SCREENSHOT */}
      <div className="relative overflow-hidden">
        <ProjectImage project={project} />

        {/* CATEGORY */}
        <div
          className="
            absolute left-4 top-4 z-10
            max-w-[80%]
            rounded-full
            border border-black/10
            bg-white/95
            px-3 py-1.5
            sm:left-6 sm:top-6
          "
        >
          <span
            className="
              block truncate
              text-[8px] font-bold
              uppercase tracking-[1.5px]
              text-black/70
              sm:text-[9px]
            "
          >
            {project.category}
          </span>
        </div>
      </div>

      {/* PROJECT INFORMATION */}
      <div className="p-5 sm:p-7 md:p-8">

        {/* NUMBER */}
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-[2px] text-black/35">
            PROJECT {project.number}
          </span>

          <span
            className="
              h-px w-10 bg-black/20
              transition-all duration-500
              group-hover:w-16
              group-hover:bg-black
            "
          />
        </div>

        {/* TITLE */}
        <div className="flex items-center justify-between gap-4">
          <h3
            className="
              text-2xl font-bold
              tracking-tight text-black
              transition-transform duration-300
              group-hover:translate-x-1
              sm:text-3xl
            "
          >
            {project.title}
          </h3>

          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-full
              border border-black/10
              text-black
              transition-all duration-300
              group-hover:border-black
              group-hover:bg-black
              group-hover:text-white
            "
          >
            <ArrowIcon
              className="
                h-4 w-4
                transition-transform duration-300
                group-hover:rotate-45
              "
            />
          </div>
        </div>

        {/* DESCRIPTION */}
        <p className="mt-4 min-h-[84px] text-sm leading-7 text-black/55">
          {project.description}
        </p>

        {/* TAGS */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag, tagIndex) => (
            <motion.span
              key={tag}
              initial={{
                opacity: 0,
                y: 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.4,
                delay: 0.15 + tagIndex * 0.08,
              }}
              className="
                rounded-full
                border border-black/10
                px-3 py-1.5
                text-[9px] font-semibold
                text-black/55
                transition-all duration-300
                group-hover:border-black/30
              "
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* BOTTOM LINK */}
        <div
          className="
            mt-7 flex items-center
            justify-between gap-3
            border-t border-black/10
            pt-5
          "
        >
          <span
            className="
              text-[9px] font-bold
              uppercase tracking-[1.5px]
              text-black sm:text-[10px]
            "
          >
            Visit Live Project
          </span>

          <span
            className="
              flex items-center gap-2
              text-[9px] font-semibold
              uppercase tracking-[1.5px]
              text-black/45
              transition-colors
              group-hover:text-black
              sm:text-[10px]
            "
          >
            Explore

            <ArrowIcon
              className="
                h-3.5 w-3.5
                transition-transform duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1
              "
            />
          </span>
        </div>
      </div>
    </motion.a>
  );
}

// ========================================
// PROJECTS COMPONENT
// ========================================
function Projects() {
  return (
    <section
      id="projects"
      className="
        relative isolate w-full
        overflow-hidden
        px-4 py-20
        sm:px-6 sm:py-28
        md:py-32
        lg:px-8 lg:py-40
      "
    >
      {/* BACKGROUND CIRCLES */}
      <div
        className="
          pointer-events-none absolute
          -right-48 top-20
          h-[450px] w-[450px]
          rounded-full border border-black/[0.04]
        "
      />

      <div
        className="
          pointer-events-none absolute
          -right-32 top-36
          h-[320px] w-[320px]
          rounded-full border border-black/[0.04]
        "
      />

      <div
        className="
          pointer-events-none absolute
          -left-40 bottom-10
          h-[350px] w-[350px]
          rounded-full border border-black/[0.04]
        "
      />

      {/* MAIN CONTAINER */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* SECTION HEADING */}
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="
            mb-12 flex flex-col
            justify-between gap-8
            md:mb-16
            md:flex-row md:items-end
          "
        >
          <div>
            <motion.div
              initial={{
                opacity: 0,
                x: -20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
              }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-black" />

              <p
                className="
                  text-[10px] font-bold
                  uppercase tracking-[3px]
                  text-black/45
                  sm:text-xs sm:tracking-[4px]
                "
              >
                MY SELECTED WORK
              </p>
            </motion.div>

            <motion.h2
              initial={{
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                delay: 0.1,
              }}
              className="
                text-[clamp(3.2rem,10vw,7rem)]
                font-extrabold
                leading-[0.9]
                tracking-[-0.065em]
                text-black
              "
            >
              PROJECTS<span className="text-gray-400">.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.2,
            }}
            className="max-w-sm"
          >
            <p className="text-sm leading-7 text-black/55 sm:text-base">
              A collection of websites and digital experiences I've created
              while learning, building, and improving my development skills.
            </p>

            <p
              className="
                mt-4 text-[9px] font-bold
                uppercase tracking-[2px]
                text-black/40
                sm:text-[10px] sm:tracking-[3px]
              "
            >
              04 PROJECTS / 2026
            </p>
          </motion.div>
        </motion.div>

        {/* PROJECT GRID */}
        <div
          className="
            grid grid-cols-1
            gap-6 sm:gap-8
            md:grid-cols-2
          "
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* BOTTOM TEXT */}
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            mt-16 flex flex-col
            items-center justify-between
            gap-5 border-t border-black/10
            pt-8 sm:mt-20
            sm:flex-row
          "
        >
          <p
            className="
              text-center text-[9px]
              font-bold uppercase tracking-[2px]
              text-black/40
              sm:text-left sm:text-[10px]
              sm:tracking-[3px]
            "
          >
            ALWAYS LEARNING · ALWAYS BUILDING
          </p>

          <p className="text-sm font-medium text-black">
            More projects coming soon.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
