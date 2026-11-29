
import React, { useState } from "react";
import { motion } from "framer-motion";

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
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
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
// ICON COMPONENT
// ========================================
function Icon({ name, className = "h-5 w-5" }) {
  const icons = {
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </>
    ),
    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </>
    ),
  };

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}

// ========================================
// CONTACT INFORMATION
// ========================================
const contactInfo = [
  {
    number: "01",
    title: "LOCATION",
    value: "Sihanoukville, Cambodia",
    description: "Based in Cambodia",
    icon: "location",
  },
  {
    number: "02",
    title: "EMAIL ADDRESS",
    value: "soeunmakara85@gmail.com",
    description: "Feel free to contact me",
    icon: "email",
  },
];

// ========================================
// CONTACTS COMPONENT
// ========================================
function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      formData.subject || "Portfolio Contact"
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href =
      `mailto:soeunmakara85@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="
        relative isolate w-full
        overflow-hidden
        px-4 py-20
        sm:px-6 sm:py-28
        md:py-32
        lg:px-8 lg:py-40
      "
    >
      {/* =================================
          BACKGROUND CIRCLES
      ================================= */}
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 14,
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
        }}
        transition={{
          duration: 12,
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
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 16,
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

      {/* =================================
          MAIN CONTAINER
      ================================= */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* =================================
            SECTION HEADER
        ================================= */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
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
                GET IN TOUCH
              </p>
            </motion.div>

            {/* TITLE */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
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
              CONTACT<span className="text-gray-400">.</span>
            </motion.h2>
          </div>

          {/* DESCRIPTION */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.2,
            }}
            className="max-w-sm"
          >
            <p className="
              text-sm leading-7
              text-black/55 sm:text-base
            ">
              Have a project in mind or want to work together?
              Feel free to send me a message. I would love to
              hear from you.
            </p>

            <p className="
              mt-4 text-[9px] font-bold
              uppercase tracking-[2px]
              text-black/40
              sm:text-[10px] sm:tracking-[3px]
            ">
              LET'S CREATE SOMETHING GREAT TOGETHER
            </p>
          </motion.div>
        </motion.div>

        {/* =================================
            CONTACT CONTENT
        ================================= */}
        <div className="
          grid grid-cols-1
          gap-8
          lg:grid-cols-[0.8fr_1.2fr]
          lg:gap-12
        ">

          {/* =================================
              LEFT INFORMATION
          ================================= */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-col gap-5"
          >
            {/* INTRO CARD */}
            <motion.div
              variants={itemVariants}
              className="
                relative overflow-hidden
                rounded-[24px]
                border border-black/10
                bg-white p-6 sm:p-8
              "
            >
              <div className="
                mb-8 flex h-14 w-14
                items-center justify-center
                rounded-2xl border border-black/10
                bg-[#fafafa]
              ">
                <span className="
                  text-xl font-extrabold
                  tracking-tight text-black
                ">
                  M.
                </span>
              </div>

              <p className="
                text-[10px] font-bold
                uppercase tracking-[2px]
                text-black/40
              ">
                AVAILABLE FOR OPPORTUNITIES
              </p>

              <h3 className="
                mt-4 text-2xl font-bold
                tracking-tight text-black
                sm:text-3xl
              ">
                Let's talk about your next project.
              </h3>

              <p className="
                mt-4 text-sm leading-7
                text-black/50
              ">
                I'm interested in web development,
                creative ideas, and opportunities to
                grow as a developer.
              </p>

              <div className="
                pointer-events-none absolute
                -right-16 -top-16
                h-48 w-48 rounded-full
                border border-black/[0.05]
              " />
            </motion.div>

            {/* CONTACT INFORMATION */}
            {contactInfo.map((item) => (
              <motion.div
                key={item.number}
                variants={itemVariants}
                whileHover={{
                  x: 5,
                  transition: { duration: 0.25 },
                }}
                className="
                  group flex items-start gap-4
                  rounded-[20px]
                  border border-black/10
                  bg-white p-5 sm:p-6
                  transition-all duration-300
                  hover:border-black/30
                  hover:shadow-[0_15px_35px_rgba(0,0,0,0.05)]
                "
              >
                <div className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-xl border border-black/10
                  bg-[#fafafa]
                  transition-all duration-300
                  group-hover:bg-black
                  group-hover:text-white
                ">
                  <Icon name={item.icon} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="
                    text-[9px] font-bold
                    uppercase tracking-[2px]
                    text-black/40
                  ">
                    {item.title}
                  </p>

                  <p className="
                    mt-2 
                    text-sm font-bold text-black
                    sm:text-base
                  ">
                    {item.value}
                  </p>

                  <p className="
                    mt-1 text-xs text-black/40
                  ">
                    {item.description}
                  </p>
                </div>

                <span className="
                  text-black/30
                  transition-all duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-hover:text-black
                ">
                  <Icon name="arrow" className="h-4 w-4" />
                </span>
              </motion.div>
            ))}

            {/* LOCATION NOTE */}
            <motion.div
              variants={itemVariants}
              className="
                overflow-hidden rounded-[20px]
                border border-black/10
                bg-[#fafafa] p-5 sm:p-6
              "
            >
              <div className="flex items-center justify-between">
                <p className="
                  text-[9px] font-bold
                  uppercase tracking-[2px]
                  text-black/40
                ">
                  BASED IN
                </p>

                <Icon name="location" className="h-5 w-5 text-black/50" />
              </div>

              <h3 className="
                mt-4 text-xl font-bold
                tracking-tight text-black
              ">
                Sihanoukville
              </h3>

              <p className="
                mt-1 text-sm text-black/45
              ">
                Cambodia · Southeast Asia
              </p>
            </motion.div>
          </motion.div>

          {/* =================================
              RIGHT CONTACT FORM
          ================================= */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              rounded-[24px]
              border border-black/10
              bg-white p-5
              sm:p-8 md:p-10
            "
          >
            {/* FORM HEADER */}
            <div className="
              mb-8 flex items-center
              justify-between gap-4
            ">
              <div>
                <p className="
                  text-[9px] font-bold
                  uppercase tracking-[2px]
                  text-black/40
                ">
                  SEND A MESSAGE
                </p>

                <h3 className="
                  mt-2 text-2xl font-bold
                  tracking-tight text-black
                  sm:text-3xl
                ">
                  Let's Connect.
                </h3>
              </div>

              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  hidden h-12 w-12
                  items-center justify-center
                  rounded-full border border-black/10
                  sm:flex
                "
              >
                <Icon name="send" />
              </motion.div>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* NAME */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="
                    mb-2 block
                    text-[10px] font-bold
                    uppercase tracking-[1.5px]
                    text-black/60
                  "
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  autoComplete="name"
                  className="
                    w-full rounded-xl
                    border border-black/10
                    bg-[#fafafa]
                    px-4 py-4
                    text-sm text-black
                    outline-none
                    transition-all duration-300
                    placeholder:text-black/30
                    focus:border-black
                    focus:bg-white
                    focus:ring-2 focus:ring-black/5
                  "
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="
                    mb-2 block
                    text-[10px] font-bold
                    uppercase tracking-[1.5px]
                    text-black/60
                  "
                >
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  className="
                    w-full rounded-xl
                    border border-black/10
                    bg-[#fafafa]
                    px-4 py-4
                    text-sm text-black
                    outline-none
                    transition-all duration-300
                    placeholder:text-black/30
                    focus:border-black
                    focus:bg-white
                    focus:ring-2 focus:ring-black/5
                  "
                />
              </div>

              {/* SUBJECT */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="
                    mb-2 block
                    text-[10px] font-bold
                    uppercase tracking-[1.5px]
                    text-black/60
                  "
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className="
                    w-full rounded-xl
                    border border-black/10
                    bg-[#fafafa]
                    px-4 py-4
                    text-sm text-black
                    outline-none
                    transition-all duration-300
                    placeholder:text-black/30
                    focus:border-black
                    focus:bg-white
                    focus:ring-2 focus:ring-black/5
                  "
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="
                    mb-2 block
                    text-[10px] font-bold
                    uppercase tracking-[1.5px]
                    text-black/60
                  "
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                  rows={5}
                  className="
                    w-full resize-y rounded-xl
                    border border-black/10
                    bg-[#fafafa]
                    px-4 py-4
                    text-sm leading-7 text-black
                    outline-none
                    transition-all duration-300
                    placeholder:text-black/30
                    focus:border-black
                    focus:bg-white
                    focus:ring-2 focus:ring-black/5
                  "
                />
              </div>

              {/* SUBMIT BUTTON */}
              <motion.button
                type="submit"
                whileHover={{
                  y: -3,
                  boxShadow: "0px 12px 25px rgba(0,0,0,0.15)",
                }}
                whileTap={{ scale: 0.97 }}
                className="
                  group flex w-full
                  items-center justify-center
                  gap-3 rounded-full
                  bg-black px-6 py-4
                  text-xs font-bold
                  uppercase tracking-[2px]
                  text-white
                  transition-all duration-300
                  hover:bg-black/85
                "
              >
                Send Message

                <motion.span
                  whileHover={{ x: 5, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon name="arrow" className="h-4 w-4" />
                </motion.span>
              </motion.button>

              <p className="
                text-center text-[10px]
                leading-6 text-black/35
              ">
                Your email application will open with your message prepared.
              </p>
            </form>
          </motion.div>
        </div>

        {/* =================================
            BOTTOM INFORMATION
        ================================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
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
          <p className="
            text-center text-[9px]
            font-bold uppercase tracking-[2px]
            text-black/40
            sm:text-left sm:text-[10px]
            sm:tracking-[3px]
          ">
            LET'S CONNECT · LET'S BUILD
          </p>

          <p className="text-sm font-medium text-black">
            Thank you for visiting my portfolio.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Contacts;
