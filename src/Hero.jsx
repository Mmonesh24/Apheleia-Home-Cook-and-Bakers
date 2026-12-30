import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import {
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Mouse,
  Menu,
  X,
  CheckCheck,
  CalendarDays,
  Play,
  ChartNoAxesCombined,
  Store,
  Check,
} from "lucide-react";
import { Brand, SocialIcon, go, pages } from "./ui";
import Frames from "./Frames";
import { products, inr, sales } from "./data";

const links = pages.slice(1);
export function Nav({ book, page, navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.0005,
  });
  const reduce = useReducedMotion();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));
  const solid = scrolled || page !== "home";
  return (
    <header className={"navbar " + (solid ? "solid" : "")}>
      <div className="wrap flex items-center justify-between">
        <Brand badge navigate={navigate} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([id, title]) => (
            <a
              href={"#" + id}
              key={id}
              aria-current={page === id ? "page" : undefined}
              className={page === id ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                navigate(id);
              }}
            >
              {title}
              {page === id && (
                <motion.i
                  className="nav-indicator"
                  layoutId="active-nav"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                />
              )}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button className="btn nav-cta" onClick={book}>
            Book a Quick Demo
          </button>
        </div>
      </div>
      {page === "home" && (
        <motion.div
          className="page-progress"
          style={{ scaleX: reduce ? scrollYProgress : smoothProgress }}
        />
      )}
    </header>
  );
}
const stories = [
  [
    <>
      More cooking
      <br />
      &amp; baking.
      <br />
      <em>Less paperwork.</em>
    </>,
    "From taking orders to replying to customers, we make running your food business a little easier.",
  ],
  [
    <>
      Less
      <br />
      <em>paperwork.</em>
    </>,
    "Let customers choose a dish, pick a time and pay online. Every order lands in your kitchen queue.",
  ],
  [
    <>
      Automated
      <br />
      <em>
        WhatsApp &amp;
        <br />
        Instagram.
      </em>
    </>,
    "Turn a comment into a menu link and a question into an instant reply, even when your hands are full.",
  ],
  [
    <>
      Your Private
      <br />
      Business
      <br />
      <em>Dashboard.</em>
    </>,
    "See what’s selling, plan your next delivery and update the menu from one place.",
  ],
];
function Note({ whatsapp = false }) {
  return (
    <div
      className={"note flex items-center " + (whatsapp ? "reply" : "new-order")}
    >
      {whatsapp ? (
        <SocialIcon />
      ) : (
        <span className="order-icon">
          <ShoppingBag size={21} />
        </span>
      )}
      <div>
        <strong>{whatsapp ? "Auto-reply sent" : "New order received"}</strong>
        <small>
          {whatsapp ? "WhatsApp" : "Pistachio cake · ₹1,450"}{" "}
          {whatsapp && <CheckCheck size={15} />}
        </small>
      </div>
    </div>
  );
}
function Scene({ index }) {
  if (index === 0)
    return (
      <>
        <Note />
        <Note whatsapp />
      </>
    );
  if (index === 1)
    return (
      <div className="scene-center">
        <div className="mini-menu">
          <Store size={28} />
          <h3>Apheleia Bakehouse</h3>
          <p>Today’s menu</p>
          {["curry", "saffron", "brownies"].map((id) => {
            const item = products.find((p) => p.id === id);
            return (
              <div key={item.id} className="flex gap-3 items-center">
                <img alt="" src={item.image} />
                <b>{item.name}</b>
                <span>{inr(item.price)}</span>
              </div>
            );
          })}
          <Note />
        </div>
      </div>
    );
  if (index === 2)
    return (
      <div className="scene-center">
        <div className="mini-phone">
          <div className="notch" />
          <div className="flex gap-2 items-center">
            <SocialIcon ig />
            <b>Instagram</b>
          </div>
          <img alt="" src="./images/saffron.png" />
          <p>Menu please!</p>
          <p>Just sent you today’s menu in a DM.</p>
          <div className="flex items-center gap-2">
            <SocialIcon />
            <b>WhatsApp</b>
          </div>
          <p>
            Your cake is confirmed for 4:30 PM. <CheckCheck size={16} />
          </p>
        </div>
      </div>
    );
  return (
    <div className="scene-center">
      <div className="mini-dash">
        <div className="flex gap-3 items-center">
          <ChartNoAxesCombined />
          Monthly revenue
        </div>
        <h3>₹86,450</h3>
        <div className="flex gap-3 items-end">
          {sales.map((n, i) => (
            <motion.i
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                delay: i * 0.04,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ height: n / 70 }}
            />
          ))}
        </div>
        <p>
          <Check size={18} /> Order #1048 <span>New</span>
        </p>
        <p>
          <Check size={18} /> Order #1047 <span>Cooking</span>
        </p>
      </div>
    </div>
  );
}
const smoothEase = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function Layer({ i, progress, active }) {
  const reduce = useReducedMotion();
  const at = i / 4,
    end = at + 0.25;
  const input = [
    Math.max(0, at - 0.07),
    at + 0.06,
    end - 0.06,
    Math.min(1, end + 0.07),
  ];
  const opacity = useTransform(
    progress,
    input,
    [i ? 0 : 1, 1, 1, i === 3 ? 1 : 0],
    { ease: smoothEase },
  );
  const y = useTransform(
    progress,
    input,
    [i ? 32 : 0, 0, 0, i === 3 ? 0 : -28],
    { ease: smoothEase },
  );
  const rotateY = useTransform(
    progress,
    input,
    [i ? 22 : 0, 0, 0, i === 3 ? 0 : -15],
    { ease: smoothEase },
  );
  const rotateX = useTransform(
    progress,
    input,
    [i ? 7 : 0, 0, 0, i === 3 ? 0 : 5],
    { ease: smoothEase },
  );
  const z = useTransform(
    progress,
    input,
    [i ? -160 : 0, 0, 0, i === 3 ? 0 : -120],
    { ease: smoothEase },
  );
  return (
    <motion.div
      aria-hidden="true"
      className={"stage frame-" + i}
      style={reduce ? { opacity } : { opacity, rotateY, rotateX, z, y }}
    >
      {active && <Scene index={i} />}
    </motion.div>
  );
}
export default function Hero({ book, navigate }) {
  const target = useRef(null),
    reduced = useReducedMotion();
  const { scrollYProgress: rawProgress } = useScroll({
    target,
    offset: ["start start", "end end"],
  });
  const springProgress = useSpring(rawProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.45,
    restDelta: 0.0002,
  });
  const p = reduced ? rawProgress : springProgress;
  // Share the same clamped progress with the canvas and CSS layers. A derived
  // value keeps per-scene offsets on the same timeline in Chromium and Safari.
  const sceneProgress = useTransform(() => Math.min(1, Math.max(0, p.get())));
  const [index, setIndex] = useState(0);
  useMotionValueEvent(p, "change", (v) =>
    setIndex(Math.min(3, Math.max(0, Math.floor(v * 4)))),
  );
  function slide(n) {
    const el = target.current;
    const offset = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top:
        offset +
        (el.offsetHeight - el.firstElementChild.offsetHeight) *
          [0, 0.375, 0.625, 0.875][n],
      behavior: reduced ? "instant" : "smooth",
    });
  }
  return (
    <section id="top" ref={target} className="story">
      <div className="sticky-stage">
        <Frames progress={p} />
        <div className="vignette" />
        <div className="grain" />
        {stories.map((_, i) => (
          <Layer
            key={i}
            i={i}
            progress={sceneProgress}
            active={Math.abs(index - i) <= 1}
          />
        ))}
        <div className="hero-content wrap">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: reduced ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -14 }}
              transition={{
                duration: reduced ? 0 : 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h1>{stories[index][0]}</h1>
              <p>{stories[index][1]}</p>
            </motion.div>
          </AnimatePresence>
          <div className="hero-actions flex gap-4">
            <button
              className="btn"
              onClick={() => (navigate ? navigate("store") : go("store"))}
            >
              <Play fill="currentColor" size={16} />
              Explore Live Demo
            </button>
            <button className="btn outline" onClick={book}>
              <CalendarDays size={18} />
              Request Your Demo
            </button>
          </div>
        </div>
        <div className="hero-foot wrap flex items-center justify-between">
          <button
            className="scroll-hint flex items-center gap-3"
            onClick={() =>
              index === 3
                ? navigate
                  ? navigate("store")
                  : go("store")
                : slide(index + 1)
            }
          >
            <Mouse size={22} />
            <span>Scroll to explore</span>
          </button>
          <div className="steps flex gap-3 items-center">
            <span>0{index + 1}</span>
            <div className="flex gap-1.5">
              {stories.map((_, i) => (
                <button
                  key={i}
                  aria-label={"Show scene " + (i + 1)}
                  aria-current={i === index ? "step" : undefined}
                  onClick={() => slide(i)}
                />
              ))}
            </div>
            04
          </div>
          <div className="flex gap-3">
            {[-1, 1].map((v) => (
              <button
                key={v}
                className="icon-btn"
                aria-label={v === 1 ? "Next scene" : "Previous scene"}
                onClick={() => slide((index + v + 4) % 4)}
              >
                {v === 1 ? <ChevronRight /> : <ChevronLeft />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
