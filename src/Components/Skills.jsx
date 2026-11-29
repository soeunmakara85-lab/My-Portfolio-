
import React from "react";
import { motion } from "framer-motion";

// ========================================
// SKILLS DATA
// ========================================
const skills = [
  {
    number: "01",
    name: "HTML",
    category: "Frontend",
    description: "Building structured and semantic web pages.",
    level: "Frontend Development",
    symbol: "H",
  },
  {
    number: "02",
    name: "CSS",
    category: "Frontend",
    description: "Creating responsive and modern user interfaces.",
    level: "Frontend Development",
    symbol: "C",
  },
  {
    number: "03",
    name: "JavaScript",
    category: "Frontend",
    description: "Building interactive and dynamic applications.",
    level: "Programming Language",
    symbol: "JS",
  },
  {
    number: "04",
    name: "React.js",
    category: "Frontend",
    description: "Developing reusable and component-based interfaces.",
    level: "Frontend Framework",
    symbol: "R",
  },
  {
    number: "05",
    name: "Tailwind CSS",
    category: "Frontend",
    description: "Designing responsive layouts with utility classes.",
    level: "CSS Framework",
    symbol: "T",
  },
  {
    number: "06",
    name: "Bootstrap",
    category: "Frontend",
    description: "Building responsive websites with UI components.",
    level: "CSS Framework",
    symbol: "B",
  },
  {
    number: "07",
    name: "Python",
    category: "Backend",
    description: "Learning backend programming and application logic.",
    level: "Programming Language",
    symbol: "PY",
  },
  {
    number: "08",
    name: "FastAPI",
    category: "Backend",
    description: "Building backend APIs with Python.",
    level: "Backend Framework",
    symbol: "FA",
  },
  {
    number: "09",
    name: "SQLite",
    category: "Database",
    description: "Working with lightweight relational databases.",
    level: "Database",
    symbol: "SQ",
  },
  {
    number: "10",
    name: "PostgreSQL",
    category: "Database",
    description: "Working with relational database systems.",
    level: "Database",
    symbol: "PG",
  },
  {
    number: "11",
    name: "Git",
    category: "Tools",
    description: "Managing source code and development history.",
    level: "Version Control",
    symbol: "G",
  },
  {
    number: "12",
    name: "GitHub",
    category: "Tools",
    description: "Managing repositories and sharing projects.",
    level: "Development Platform",
    symbol: "GH",
  },
];

// ========================================
// ANIMATION VARIANTS
// ========================================
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ========================================
// SKILL CARD
// ========================================
function SkillCard({ skill }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
      className="
        group relative overflow-hidden
        rounded-[20px]
        border border-black/10
        bg-white
        p-6 sm:p-7
        transition-all duration-500
        hover:border-black/30
        hover:shadow-[0_20px_50px_rgba(0,0,0,0.07)]
      "
    >
      {/* TOP LINE */}
      <div className="mb-8 flex items-center justify-between">
        <span className="text-[10px] font-bold tracking-[2px] text-black/35">
          {skill.number}
        </span>

        <span
          className="
            rounded-full border border-black/10
            px-3 py-1.5
            text-[8px] font-bold uppercase
            tracking-[1.5px] text-black/50
          "
        >
          {skill.category}
        </span>
      </div>

      {/* SKILL SYMBOL */}
      <motion.div
        whileHover={{
          scale: 1.12,
          rotate: 8,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 12,
        }}
        className="
          mb-7 flex h-14 w-14
          items-center justify-center
          rounded-2xl border border-black/10
          bg-[#fafafa]
          transition-all duration-500
          group-hover:border-black
          group-hover:bg-black
        "
      >
        <span
          className="
            text-lg font-extrabold
            tracking-tight text-black
            transition-colors duration-500
            group-hover:text-white
          "
        >
          {skill.symbol}
        </span>
      </motion.div>

      {/* SKILL NAME */}
      <h3
        className="
          text-xl font-bold
          tracking-tight text-black
          transition-transform duration-300
          group-hover:translate-x-1
          sm:text-2xl
        "
      >
        {skill.name}
      </h3>

      {/* DESCRIPTION */}
      <p
        className="
          mt-3 min-h-[56px]
          text-sm leading-7
          text-black/50
        "
      >
        {skill.description}
      </p>

      {/* BOTTOM */}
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
            text-black/40
          "
        >
          {skill.level}
        </span>

        <motion.span
          className="
            text-black/40
            transition-colors duration-300
            group-hover:text-black
          "
          whileHover={{ rotate: 45 }}
          transition={{ duration: 0.25 }}
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </motion.span>
      </div>

      {/* HOVER DECORATION */}
      <motion.div
        className="
          pointer-events-none absolute
          -right-12 -top-12
          h-32 w-32 rounded-full
          border border-black/[0.04]
        "
        initial={{ scale: 1 }}
        whileHover={{ scale: 1.5 }}
        transition={{ duration: 0.7 }}
      />
    </motion.div>
  );
}

// ========================================
// SKILLS COMPONENT
// ========================================
function Skills() {
  return (
    <section
      id="skills"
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
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          -left-48 top-20
          h-[450px] w-[450px]
          rounded-full border border-black/[0.04]
        "
      />

      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          -left-32 top-36
          h-[320px] w-[320px]
          rounded-full border border-black/[0.04]
        "
      />

      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          -right-48 bottom-10
          h-[450px] w-[450px]
          rounded-full border border-black/[0.04]
        "
      />

      <motion.div
        animate={{
          y: [0, 15, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          -right-32 bottom-28
          h-[320px] w-[320px]
          rounded-full border border-black/[0.04]
        "
      />

      {/* MAIN CONTAINER */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* SECTION HEADER */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="
            mb-12 flex flex-col
            justify-between gap-8
            md:mb-16
            md:flex-row md:items-end
          "
        >
          <div>
            {/* LABEL */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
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
                WHAT I WORK WITH
              </p>
            </motion.div>

            {/* TITLE */}
            <motion.h2
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                text-[clamp(3.2rem,10vw,7rem)]
                font-extrabold
                leading-[0.9]
                tracking-[-0.065em]
                text-black
              "
            >
              SKILLS<span className="text-gray-400">.</span>
            </motion.h2>
          </div>

          {/* DESCRIPTION */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="max-w-sm"
          >
            <p
              className="
                text-sm leading-7
                text-black/55 sm:text-base
              "
            >
              Technologies and tools I use to build modern,
              responsive, and interactive web applications.
              Always learning and improving my development skills.
            </p>

            <p
              className="
                mt-4 text-[9px] font-bold
                uppercase tracking-[2px]
                text-black/40
                sm:text-[10px] sm:tracking-[3px]
              "
            >
              12 TECHNOLOGIES / FULL STACK DEVELOPMENT
            </p>
          </motion.div>
        </motion.div>

        {/* SKILL CATEGORIES */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="
            mb-8 flex flex-wrap
            items-center gap-3
          "
        >
          {["Frontend", "Backend", "Database", "Tools"].map(
            (category, index) => (
              <motion.span
                key={category}
                variants={cardVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.2 },
                }}
                className="
                  rounded-full
                  border border-black/10
                  bg-white
                  px-4 py-2
                  text-[9px] font-bold
                  uppercase tracking-[1.5px]
                  text-black/55
                  sm:text-[10px]
                "
              >
                <span className="mr-2 text-black">
                  0{index + 1}
                </span>
                {category}
              </motion.span>
            )
          )}
        </motion.div>

        {/* SKILLS GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.02,
          }}
          className="
            grid grid-cols-2
            gap-3
            sm:gap-5
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {skills.map((skill) => (
            <SkillCard
              key={skill.number}
              skill={skill}
            />
          ))}
        </motion.div>

        {/* BOTTOM INFORMATION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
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
            LEARNING · BUILDING · IMPROVING
          </p>

          <p className="text-sm font-medium text-black">
            Always growing as a developer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
