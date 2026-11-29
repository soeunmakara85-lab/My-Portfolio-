
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

// Animation settings
const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

// Animated Counter
function Counter({ target, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 1800;
    const startTime = performance.now();
    let animationFrame;

    const updateCounter = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCounter);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);

    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

function Home() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32"
    >
      {/* Background Circles */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="pointer-events-none absolute -right-40 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full border border-black/[0.06] md:-right-20 md:h-[750px] md:w-[750px]"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 90,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-12 rounded-full border border-black/[0.06]"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 120,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-24 rounded-full border border-black/[0.06]"
        />
      </motion.div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* FULL STACK DEVELOPER - Always Visible */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-20 mb-12 text-center md:mb-16"
        >
          <p className="text-xs font-semibold tracking-[6px] text-gray-400 md:text-sm">
            FULL STACK DEVELOPER
          </p>
        </motion.div>

        {/* Three Column Layout */}
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1fr_1.1fr_0.7fr] md:gap-10">

          {/* LEFT CONTENT */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
            className="order-2 text-center md:order-1 md:text-left"
          >
            <motion.p
              variants={fadeUp}
              className="mb-5 text-[10px] font-semibold tracking-[3px] text-gray-400"
            >
              HELLO, I'M
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-6xl font-extrabold tracking-[-2px] text-black sm:text-5xl lg:text-7xl"
            >
              SOEURN
              <br />
              MAKARA<span className="text-gray-400">.</span>
            </motion.h1>

            {/* Location */}
            <motion.div
              variants={fadeUp}
              className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500 md:justify-start"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                />
                <circle cx="12" cy="10" r="2.5" />
              </svg>

              <span>Sihanoukville, Cambodia</span>
            </motion.div>

            {/* Role */}
            <motion.p
              variants={fadeUp}
              className="mt-4 text-xs font-bold tracking-[2px] text-gray-700"
            >
              DEVELOPER · PROGRAMMER
            </motion.p>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-7 max-w-sm text-sm leading-7 text-gray-500 md:mx-0"
            >
              I build modern, responsive web applications
              with clean design and powerful functionality.
              Passionate about creating digital experiences
              and learning new technologies.
            </motion.p>

            {/* Button */}
            <motion.a
              variants={fadeUp}
              href="#projects"
              whileHover={{ y: -5, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-black px-7 py-4 text-[10px] font-bold tracking-[2px] text-white shadow-lg transition-colors duration-300 hover:bg-gray-800"
            >
              VIEW PROJECTS

              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
                animate={{ x: [0, 4, 0] }}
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
            </motion.a>
          </motion.div>

          {/* CENTER IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="order-1 flex justify-center md:order-2"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full max-w-[320px] sm:max-w-[360px]"
            >
              {/* Image Frame */}
              <div className="absolute -right-3 -top-3 h-full w-full border border-black/20" />

              {/* Image */}
              <div
                className="relative overflow-hidden bg-gray-100"
                style={{ aspectRatio: "4 / 5.5" }}
              >
                <motion.img
                  initial={{ scale: 1.15, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.5 }}
                  src="/profile.png"
                  alt="Soeurn Makara"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Image Label */}
              <motion.div
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="absolute -bottom-5 -left-3 bg-black px-5 py-3 text-white"
              >
                <p className="text-[9px] font-semibold tracking-[3px]">
                  PORTFOLIO 2026
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT STATISTICS */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="order-3 flex flex-row justify-center gap-8 border-t border-gray-200 pt-8 text-center md:flex-col md:items-end md:gap-12 md:border-l md:border-t-0 md:pr-2 md:pt-0 md:text-right"
          >
            <motion.div whileHover={{ y: -5 }}>
              <h2 className="text-3xl font-extrabold tracking-tight text-black md:text-5xl">
                <Counter target={1} suffix="+" />
              </h2>
              <p className="mt-2 text-[9px] font-semibold tracking-[2px] text-gray-400">
                EXPERIENCE
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -5 }}>
              <h2 className="text-3xl font-extrabold tracking-tight text-black md:text-5xl">
                <Counter target={11} suffix="+" />
              </h2>
              <p className="mt-2 text-[9px] font-semibold tracking-[2px] text-gray-400">
                PROJECTS
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -5 }}>
              <h2 className="text-3xl font-extrabold tracking-tight text-black md:text-5xl">
                <Counter target={100} suffix="%" />
              </h2>
              <p className="mt-2 text-[9px] font-semibold tracking-[2px] text-gray-400">
                RESPONSIVE
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Home;
