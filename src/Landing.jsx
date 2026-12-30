import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  Play,
  CalendarDays,
  Check,
  X,
  ShoppingBag,
  CheckCheck,
  Sparkles,
  ChevronDown,
  Quote,
  Mouse,
} from "lucide-react";
import { Reveal, Label, SocialIcon } from "./ui";
import Frames from "./Frames";

const easeOut = [0.22, 1, 0.36, 1];

const painPoints = [
  "Answering “Price please?” 40 times a day while baking",
  "Losing custom cake dates buried inside WhatsApp chats",
  "Chasing UPI screenshots and guessing delivery slots",
  "Losing 25–30% margin to big food delivery apps",
];

const winPoints = [
  "One clean menu link that answers prices & sizes 24/7",
  "Instant WhatsApp & Instagram replies while your hands are full",
  "Every order, time slot & custom request in one live queue",
  "0% aggregator commission — keep every rupee you earn",
];

const stories = [
  {
    quote:
      "I used to lose two hours every evening replying to price messages. Now customers just tap my link, pick a slot, and pay.",
    name: "Priya K.",
    role: "Custom cake baker · Sample story",
    tag: "Saved 12+ hrs/week",
  },
  {
    quote:
      "When I sell out of dum biryani, one toggle updates my menu immediately. No more awkward apology texts after orders come in.",
    name: "Sameer A.",
    role: "Weekend kitchen · Sample story",
    tag: "Zero double-bookings",
  },
  {
    quote:
      "Every ‘Price?’ comment on my brownie reels gets a polite DM with the menu link right away. My weekend boxes sell out faster now.",
    name: "Nandini R.",
    role: "Dessert box studio · Sample story",
    tag: "More repeat orders",
  },
];

const faqs = [
  [
    "Do I need any technical skills to run it?",
    "Not at all. If you can tap a toggle on WhatsApp, you can run your Apheleia dashboard. We handle setup, layout, and updates for you.",
  ],
  [
    "Does Apheleia take a commission on my orders?",
    "No. Unlike aggregator apps that take 25–30% per order, your storefront is your own brand and your customer relationship stays yours.",
  ],
  [
    "What happens when a dish runs out during the day?",
    "Open Menu Control, flip that dish to Sold Out, and it updates on your live storefront and AI replies instantly — preventing checkout on unavailable items.",
  ],
  [
    "Can customers still message me on WhatsApp and Instagram?",
    "Yes — and that's the magic. Automated replies answer common questions, share today's menu link, and check order status so you only step in when needed.",
  ],
  [
    "How do custom cakes and bulk party orders work?",
    "Customers submit flavour, weight, date, and reference notes via a simple Custom Request form. Every request lands neatly under Awaiting Quote in your dashboard.",
  ],
];

function useIsMobile() {
  const [mobile, setMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= 767,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return mobile;
}

function ParallaxCompare({ children, side = "left" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const { scrollYProgress: raw } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const p = useSpring(raw, { stiffness: 110, damping: 26, restDelta: 0.0005 });
  const x = useTransform(
    reduced ? raw : p,
    [0, 0.42, 0.72, 1],
    reduced || isMobile
      ? [0, 0, 0, 0]
      : side === "left"
        ? [-44, 0, 0, -18]
        : [44, 0, 0, 18],
  );
  const y = useTransform(
    reduced ? raw : p,
    [0, 0.38, 0.85, 1],
    reduced ? [0, 0, 0, 0] : isMobile ? [28, 0, 0, -12] : [0, 0, 0, 0],
  );
  const rotateY = useTransform(
    reduced ? raw : p,
    [0, 0.42, 0.7, 1],
    reduced || isMobile
      ? [0, 0, 0, 0]
      : side === "left"
        ? [10, 0, 0, -4]
        : [-10, 0, 0, 4],
  );
  const opacity = useTransform(
    reduced ? raw : p,
    [0.04, 0.3, 0.85, 1],
    [0.25, 1, 1, 0.7],
  );
  return (
    <motion.div
      ref={ref}
      style={
        reduced
          ? undefined
          : { x, y, rotateY, opacity, transformPerspective: 1200 }
      }
    >
      {children}
    </motion.div>
  );
}

export function LandingBackdrop() {
  const reduced = useReducedMotion();
  const { scrollYProgress: raw } = useScroll();
  const spring = useSpring(raw, {
    stiffness: 95,
    damping: 26,
    mass: 0.45,
    restDelta: 0.0002,
  });
  const progress = reduced ? raw : spring;
  return (
    <motion.div
      className="landing-backdrop"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: easeOut }}
    >
      <Frames progress={progress} persistent />
      <div className="vignette" />
      <div className="grain" />
    </motion.div>
  );
}

export default function Landing({ book, navigate }) {
  const heroRef = useRef(null);
  const reduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState(0);

  const { scrollYProgress: heroRaw } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroP = useSpring(heroRaw, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.0005,
  });
  const heroContentY = useTransform(reduced ? heroRaw : heroP, [0, 1], [0, 74]);
  const heroOpacity = useTransform(reduced ? heroRaw : heroP, [0, 0.88], [1, 0.12]);
  const floatOrderY = useTransform(reduced ? heroRaw : heroP, [0, 1], [0, -70]);
  const floatReplyY = useTransform(reduced ? heroRaw : heroP, [0, 1], [0, -45]);

  const scrollPastHero = () =>
    document.getElementById("compare")?.scrollIntoView({
      behavior: reduced ? "instant" : "smooth",
    });

  return (
    <div id="home" className="landing landing-glass">

      {/* 1. Full-viewport editorial hero */}
      <section ref={heroRef} className="lp-hero">
        <motion.div
          aria-hidden="true"
          className="lp-float lp-float-order"
          initial={reduced ? false : { opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.38, duration: 0.7, ease: easeOut }}
          style={reduced ? undefined : { y: floatOrderY }}
        >
          <span className="order-icon">
            <ShoppingBag size={20} />
          </span>
          <div>
            <strong>New order received</strong>
            <small>Saffron cake · ₹1,450</small>
          </div>
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="lp-float lp-float-reply"
          initial={reduced ? false : { opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.55, duration: 0.7, ease: easeOut }}
          style={reduced ? undefined : { y: floatReplyY }}
        >
          <SocialIcon />
          <div>
            <strong>Auto-reply sent</strong>
            <small>
              WhatsApp · Menu shared <CheckCheck size={14} />
            </small>
          </div>
        </motion.div>

        <motion.div
          className="wrap lp-hero-content"
          style={reduced ? undefined : { y: heroContentY, opacity: heroOpacity }}
        >
          <motion.span
            className="lp-eyebrow"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: easeOut }}
          >
            <Sparkles size={14} /> Made for home cooks &amp; bakers
          </motion.span>
          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7, ease: easeOut }}
          >
            More cooking
            <br />
            &amp; baking.
            <br />
            <em>Less paperwork.</em>
          </motion.h1>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.65, ease: easeOut }}
          >
            Your own storefront, instant WhatsApp &amp; Instagram replies, and a
            private kitchen dashboard — built so you stop losing orders inside
            endless chats.
          </motion.p>
          <motion.div
            className="hero-actions flex gap-4 flex-wrap"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.6, ease: easeOut }}
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn shimmer-btn"
              onClick={() => navigate("store")}
            >
              <Play fill="currentColor" size={16} />
              Explore Live Demo
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn outline"
              onClick={() => navigate("contact")}
            >
              <CalendarDays size={18} />
              Book a Quick Demo
            </motion.button>
          </motion.div>
          <motion.div
            className="lp-hero-note"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.42, duration: 0.65 }}
          >
            <span>0% commission</span>
            <i />
            <span>No tech skills needed</span>
            <i />
            <span>Try the live demo free</span>
          </motion.div>
        </motion.div>

        <button
          className="lp-scroll-cue"
          onClick={scrollPastHero}
          aria-label="Scroll to explore more"
        >
          <Mouse size={20} />
          <span>Scroll</span>
        </button>
      </section>

      {/* 2. Problem vs. Solution (Persuasion / Empathy) */}
      <section id="compare" className="section lp-section lp-compare">
        <div className="wrap">
          <Reveal className="lp-section-head">
            <Label n="01">Sound familiar?</Label>
            <h2>
              Great food deserves <em>better than chat chaos.</em>
            </h2>
            <p>
              When orders live inside scattered DMs and notebooks, busy baking
              days turn stressful fast. Here’s what changes with Apheleia.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6 lp-compare-grid">
            <ParallaxCompare side="left">
              <div className="compare-card before">
                <span className="compare-tag">Without Apheleia</span>
                <h3>What steals your time every day</h3>
                <ul>
                  {painPoints.map((text, i) => (
                    <motion.li
                      key={text}
                      initial={reduced ? false : { opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: i * 0.06, duration: 0.45, ease: easeOut }}
                    >
                      <span className="mark bad">
                        <X size={15} />
                      </span>
                      {text}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </ParallaxCompare>
            <ParallaxCompare side="right">
              <div className="compare-card after">
                <span className="compare-tag good">With Apheleia</span>
                <h3>How calm your kitchen can feel</h3>
                <ul>
                  {winPoints.map((text, i) => (
                    <motion.li
                      key={text}
                      initial={reduced ? false : { opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: i * 0.06, duration: 0.45, ease: easeOut }}
                    >
                      <span className="mark good">
                        <Check size={15} />
                      </span>
                      {text}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </ParallaxCompare>
          </div>
        </div>
      </section>

      {/* 3. Social Proof (Illustrative home kitchen stories) */}
      <section className="section lp-section lp-quotes">
        <div className="wrap">
          <Reveal className="lp-section-head">
            <Label n="02">Why cooks love it</Label>
            <h2>
              Built around <em>real kitchen days.</em>
            </h2>
            <p>Illustrative stories showing how home cooks &amp; bakers use Apheleia.</p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {stories.map((s, i) => (
              <motion.div
                key={s.name}
                initial={reduced ? false : { opacity: 0, y: 28, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: easeOut }}
                style={{ transformPerspective: 1000 }}
              >
                <div className="lp-quote-card">
                  <div className="flex items-center justify-between">
                    <Quote size={24} className="quote-icon" />
                    <span className="quote-tag">{s.tag}</span>
                  </div>
                  <blockquote>“{s.quote}”</blockquote>
                  <footer>
                    <b>{s.name}</b>
                    <small>{s.role}</small>
                  </footer>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ Accordion */}
      <section className="section lp-section lp-faq">
        <div className="wrap lp-faq-wrap">
          <Reveal className="lp-section-head">
            <Label n="03">Quick answers</Label>
            <h2>
              Questions before you <em>say yes.</em>
            </h2>
          </Reveal>
          <div className="faq-list">
            {faqs.map(([q, a], i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div
                  key={q}
                  className={"faq-item " + (isOpen ? "open" : "")}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.05, duration: 0.45, ease: easeOut }}
                >
                  <button
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  >
                    <span>{q}</span>
                    <ChevronDown size={19} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: easeOut }}
                        className="faq-answer"
                      >
                        <p>{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Dramatic Closing CTA floating over the saffron cake */}
      <section className="lp-final-cta">
        <div className="wrap">
          <Reveal className="lp-cta-box">
            <div className="lp-logo-halo">
              <img
                src="./images/apheleia-logo.png"
                width="64"
                height="64"
                alt=""
              />
            </div>
            <h2>
              Ready to trade paperwork for <em>more baking?</em>
            </h2>
            <p>
              Take the 2-minute live demo or book a friendly walkthrough tailored
              to your kitchen’s menu.
            </p>
            <div className="hero-actions flex justify-center gap-4 flex-wrap">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn shimmer-btn"
                onClick={() => navigate("contact")}
              >
                <CalendarDays size={18} />
                Book a Quick Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn outline"
                onClick={() => navigate("store")}
              >
                <Play fill="currentColor" size={16} />
                Explore Live Demo
              </motion.button>
            </div>
            <small className="lp-cta-reassure">
              Free walkthrough · No obligation · Built for independent kitchens
            </small>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
