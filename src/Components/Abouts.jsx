
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

// ========================================
// COUNTER
// ========================================
function Counter({ target, suffix = "" }) {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.2,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 1800;
    const startTime = performance.now();
    let frame;

    const update = (time) => {
      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      const ease = 1 - Math.pow(1 - progress, 4);
      const value = ease * target;

      setCount(
        Number.isInteger(target)
          ? Math.floor(value)
          : Number(value.toFixed(1))
      );

      if (progress < 1) {
        frame = requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    };

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {Number.isInteger(target) ? count : count.toFixed(1)}
      {suffix}
    </span>
  );
}

// ========================================
// ANIMATION
// ========================================
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

// ========================================
// SKILLS
// ========================================
const skills = [
  "HTML",
  "CSS",
  "JAVASCRIPT",
  "REACT.JS",
  "TAILWIND CSS",
  "BOOTSTRAP",
  "PYTHON",
  "FASTAPI",
  "SQLITE",
  "POSTGRESQL",
];

// ========================================
// SKILL ITEM
// ========================================
function SkillItem({ skill }) {
  return (
    <div
      className="
        flex shrink-0 items-center justify-center
        rounded-full border border-gray-200
        px-4 py-3
        text-[10px] font-bold tracking-[1px]
        text-gray-600
        transition-all duration-300
        hover:border-black hover:bg-black hover:text-white
        sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-[1.5px]
      "
    >
      {skill}
    </div>
  );
}

// ========================================
// ABOUT COMPONENT
// ========================================
function Abouts() {
  const [skillsPaused, setSkillsPaused] = useState(false);

  return (
    <section
      id="about"
      className="
        relative isolate w-full overflow-hidden
        px-4 py-20
        sm:px-6 sm:py-28
        md:py-32
        lg:px-8 lg:py-40
      "
    >
      {/* ========================================
          SKILLS ANIMATION CSS
      ======================================== */}
      <style>{`
        @keyframes skillsScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .skills-track {
          display: flex;
          width: max-content;
          animation: skillsScroll 28s linear infinite;
          will-change: transform;
        }

        .skills-marquee:hover .skills-track,
        .skills-marquee.is-paused .skills-track,
        .skills-marquee:focus-within .skills-track {
          animation-play-state: paused !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-track {
            animation: none;
          }
        }
      `}</style>

      {/* ========================================
          BACKGROUND CIRCLES
      ======================================== */}
      <div
        className="
          pointer-events-none absolute
          -left-[220px] top-20
          h-[400px] w-[400px]
          rounded-full border border-black/[0.05]
          sm:-left-[250px] sm:h-[500px] sm:w-[500px]
          lg:-left-48 lg:h-[550px] lg:w-[550px]
        "
      >
        <div className="absolute inset-10 rounded-full border border-black/[0.05] sm:inset-12" />
        <div className="absolute inset-20 rounded-full border border-black/[0.05] sm:inset-24" />
        <div className="absolute inset-28 rounded-full border border-black/[0.05] sm:inset-36" />
      </div>

      {/* ========================================
          MAIN CONTAINER
      ======================================== */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* ========================================
            ABOUT CONTENT
        ======================================== */}
        <div
          className="
            grid w-full grid-cols-1
            gap-12
            sm:gap-16
            md:grid-cols-2 md:items-center md:gap-10
            lg:gap-20
          "
        >
          {/* LEFT SIDE */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            className="min-w-0"
          >
            <motion.p
              variants={fadeUp}
              className="
                mb-5
                text-[10px] font-bold tracking-[3px]
                text-gray-400
                sm:mb-6 sm:text-[11px] sm:tracking-[4px]
              "
            >
              GET TO KNOW ME
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="
                w-full
                text-[clamp(3.8rem,13vw,8rem)]
                font-extrabold leading-[0.88]
                tracking-[-0.065em]
                text-black
                sm:text-8xl
                lg:text-9xl
              "
            >
              ABOUT
              <br />
              ME<span className="text-gray-400">.</span>
            </motion.h2>

            {/* ARROW */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex items-center gap-3 sm:mt-10 sm:gap-4"
            >
              <div
                className="
                  flex h-11 w-11 shrink-0
                  items-center justify-center
                  rounded-full border border-gray-300
                  sm:h-14 sm:w-14
                "
              >
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-5 w-5 sm:h-6 sm:w-6"
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14m-6-6 6 6-6 6"
                  />
                </motion.svg>
              </div>

              <span
                className="
                  text-[9px] font-bold
                  tracking-[1.5px] text-gray-500
                  sm:text-[10px] sm:tracking-[3px]
                "
              >
                A LITTLE ABOUT MY JOURNEY
              </span>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            className="flex min-w-0 flex-col justify-center"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold tracking-[2px] text-gray-400 sm:text-sm"
            >
              WHO AM I?
            </motion.p>

            <motion.h3
              variants={fadeUp}
              className="
                mt-4
                text-[clamp(1.45rem,5vw,2.5rem)]
                font-bold leading-snug
                tracking-tight text-black
                sm:mt-6 sm:leading-relaxed
              "
            >
              I'm a passionate developer who loves building modern digital experiences.
            </motion.h3>

            <motion.p
              variants={fadeUp}
              className="
                mt-5 text-sm leading-7 text-gray-500
                sm:mt-7 sm:text-base sm:leading-8
              "
            >
              My name is Soeurn Makara. I'm a self-taught developer
              focused on creating clean, responsive, and user-friendly
              websites. I enjoy learning new technologies, solving
              problems, and turning ideas into real web applications.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="
                mt-4 text-sm leading-7 text-gray-500
                sm:mt-5 sm:text-base sm:leading-8
              "
            >
              My current journey focuses on Full Stack Development,
              working with React.js, JavaScript, Python, FastAPI,
              SQLite, and PostgreSQL. My goal is to keep improving
              my skills and build useful digital products.
            </motion.p>

            {/* INFORMATION TAGS */}
            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap gap-2 sm:mt-9 sm:gap-3"
            >
              {[
                "FRONTEND",
                "BACKEND",
                "DATABASE",
                "WEB DEVELOPMENT",
              ].map((item) => (
                <span
                  key={item}
                  className="
                    rounded-full border border-gray-200
                    px-3 py-2
                    text-[9px] font-bold tracking-[1px]
                    text-gray-600
                    transition-all duration-300
                    hover:border-black hover:bg-black hover:text-white
                    sm:px-5 sm:py-2.5 sm:text-[10px] sm:tracking-[1.5px]
                  "
                >
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* ========================================
            SKILLS AUTO SCROLL
        ======================================== */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 w-full sm:mt-24 lg:mt-28"
        >
          <div className="mb-5 flex items-center justify-between gap-3 sm:mb-7">
            <p className="text-[9px] font-bold tracking-[2px] text-gray-400 sm:text-[11px] sm:tracking-[4px]">
              TECHNOLOGIES I KNOW
            </p>

            <p className="text-[8px] font-semibold tracking-[1px] text-gray-400 sm:text-[9px] sm:tracking-[2px]">
              MY TECH STACK
            </p>
          </div>

          {/* SKILLS MARQUEE */}
          <div
            className={`skills-marquee relative w-full overflow-hidden border-y border-gray-200 py-5 sm:py-7 ${
              skillsPaused ? "is-paused" : ""
            }`}
            onMouseEnter={() => setSkillsPaused(true)}
            onMouseLeave={() => setSkillsPaused(false)}
            onTouchStart={() => setSkillsPaused(true)}
            onTouchEnd={() => setSkillsPaused(false)}
          >
            {/* RIGHT FADE ONLY */}
            <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-8  from-white to-transparent sm:w-16 md:w-24" />

            <div className="skills-track">

              {/* FIRST GROUP */}
              <div className="flex shrink-0 items-center gap-2 pr-2 sm:gap-4 sm:pr-4">
                {skills.map((skill) => (
                  <SkillItem key={skill} skill={skill} />
                ))}
              </div>

              {/* SECOND GROUP */}
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-2 pr-2 sm:gap-4 sm:pr-4"
              >
                {skills.map((skill, index) => (
                  <SkillItem
                    key={`${skill}-${index}`}
                    skill={skill}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ========================================
            DIVIDER
        ======================================== */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="my-16 h-px origin-left bg-gray-200 sm:my-20 lg:my-32"
        />

        {/* ========================================
            STATISTICS
        ======================================== */}
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 lg:gap-8">

          {/* EXPERIENCE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -5 }}
            className="min-w-0 border-l border-gray-300 pl-5 sm:pl-7"
          >
            <h3 className="text-5xl font-extrabold tracking-tight text-black sm:text-6xl lg:text-7xl">
              <Counter target={1.5} suffix="+" />
            </h3>

            <p className="mt-4 text-[9px] font-bold tracking-[2px] text-gray-400 sm:mt-5 sm:text-[10px] sm:tracking-[3px]">
              YEARS LEARNING
            </p>

            <p className="mt-3 max-w-xs text-sm leading-7 text-gray-500 sm:mt-4">
              Learning and practicing web development.
            </p>
          </motion.div>

          {/* PROJECTS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            whileHover={{ y: -5 }}
            className="min-w-0 border-l border-gray-300 pl-5 sm:pl-7"
          >
            <h3 className="text-5xl font-extrabold tracking-tight text-black sm:text-6xl lg:text-7xl">
              <Counter target={11} suffix="+" />
            </h3>

            <p className="mt-4 text-[9px] font-bold tracking-[2px] text-gray-400 sm:mt-5 sm:text-[10px] sm:tracking-[3px]">
              PROJECTS BUILT
            </p>

            <p className="mt-3 max-w-xs text-sm leading-7 text-gray-500 sm:mt-4">
              Creating websites and practicing real projects.
            </p>
          </motion.div>

          {/* TECHNOLOGIES */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            whileHover={{ y: -5 }}
            className="min-w-0 border-l border-gray-300 pl-5 sm:pl-7"
          >
            <h3 className="text-5xl font-extrabold tracking-tight text-black sm:text-6xl lg:text-7xl">
              <Counter target={10} suffix="+" />
            </h3>

            <p className="mt-4 text-[9px] font-bold tracking-[2px] text-gray-400 sm:mt-5 sm:text-[10px] sm:tracking-[3px]">
              TECHNOLOGIES
            </p>

            <p className="mt-3 max-w-xs text-sm leading-7 text-gray-500 sm:mt-4">
              Working with frontend, backend, and database technologies.
            </p>
          </motion.div>
        </div>

        {/* ========================================
            BOTTOM TEXT
        ======================================== */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-16 text-center sm:mt-20 lg:mt-24"
        >
          <p className="text-[8px] font-semibold tracking-[2px] text-gray-400 sm:text-[10px] sm:tracking-[4px]">
            ALWAYS LEARNING · ALWAYS BUILDING
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Abouts;
