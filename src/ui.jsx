import React, { useRef, useEffect } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import {
  X,
  Check,
  ChevronDown,
  Instagram,
  ArrowLeft,
  ArrowRight,
  Home,
  Store,
  MessageCircle,
  LayoutDashboard,
  Mail,
} from "lucide-react";

export const pages = [
  ["home", "Home"],
  ["store", "Live Storefront"],
  ["automation", "AI Automation"],
  ["dashboard", "Dashboard"],
  ["contact", "Contact"],
];

const mobileItems = [
  ["home", "Home", Home],
  ["store", "Store", Store],
  ["automation", "AI Auto", MessageCircle],
  ["dashboard", "Dash", LayoutDashboard],
  ["contact", "Contact", Mail],
];

export function MobileTabBar({ page, navigate }) {
  return (
    <nav className="mobile-tabbar" aria-label="Quick page navigation">
      {mobileItems.map(([key, label, Icon]) => {
        const active = page === key;
        return (
          <button
            key={key}
            aria-current={active ? "page" : undefined}
            className={active ? "active" : ""}
            onClick={() => navigate(key)}
          >
            {active && (
              <motion.span
                className="mobile-tab-pill"
                layoutId="mobile-tab-glow"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <Icon size={19} strokeWidth={active ? 2.3 : 1.8} />
            <b>{label}</b>
          </button>
        );
      })}
    </nav>
  );
}

export function go(id) {
  if (pages.some(([key]) => key === id)) {
    window.location.hash = id === "home" ? "" : "#" + id;
    return;
  }
  document
    .getElementById(id)
    ?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
}
export function Brand({ badge = false, navigate }) {
  return (
    <a
      href="#home"
      onClick={(e) => {
        if (navigate) {
          e.preventDefault();
          navigate("home");
        }
      }}
      className="brand flex items-center gap-2"
    >
      <img width="38" height="38" alt="" src="./images/apheleia-logo.png" />
      apheleia
      {badge && (
        <span>
          For Home Cooks
          <br />
          &amp; Bakers
        </span>
      )}
    </a>
  );
}
export function PageNav({ page, navigate }) {
  const idx = pages.findIndex(([key]) => key === page);
  if (idx <= 0) return null;
  const prev = pages[idx - 1];
  const next = pages[idx + 1];
  return (
    <div className="page-nav wrap">
      <button className="page-nav-btn" onClick={() => navigate(prev[0])}>
        <ArrowLeft size={16} />
        <span>
          <small>Previous</small>
          <b>{prev[1]}</b>
        </span>
      </button>
      <div className="page-dots" aria-label="Page indicator">
        {pages.slice(1).map(([key, label], i) => (
          <button
            key={key}
            aria-label={`Go to ${label}`}
            aria-current={page === key ? "page" : undefined}
            onClick={() => navigate(key)}
          >
            {page === key && (
              <motion.span
                layoutId="page-dot-pill"
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
              />
            )}
            <span>0{i + 1}</span>
          </button>
        ))}
      </div>
      {next ? (
        <button
          className="page-nav-btn next"
          onClick={() => navigate(next[0])}
        >
          <span>
            <small>Next page</small>
            <b>{next[1]}</b>
          </span>
          <ArrowRight size={16} />
        </button>
      ) : (
        <button
          className="page-nav-btn next"
          onClick={() => navigate("store")}
        >
          <span>
            <small>Explore again</small>
            <b>Live Storefront</b>
          </span>
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
}
export function WhatsApp({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M12 1.6a10.3 10.3 0 1 1-5 19.3l-5.5 1.5L3 17A10.3 10.3 0 0 1 12 1.6Zm0 1.9a8.4 8.4 0 0 0-7.2 12.8l.3.5-.9 3L7.3 19l.4.2A8.4 8.4 0 1 0 12 3.5Zm-3.4 3.7c.5 0 .7.1.9.6l1 2.2c.2.5-.3 1-.8 1.5-.2.2-.3.4-.1.7a7 7 0 0 0 3.4 3c.3.1.5 0 .7-.2l1-1.3c.2-.3.4-.3.8-.2l2.2 1.1c.4.2.3.8.2 1.3-.3 1.3-1.7 2-3 1.9-1.9-.2-4.5-1.6-6.1-3.4-1.5-1.6-2.4-3.4-2.2-4.9.1-1.1.9-2.3 2-2.3Z"
      />
    </svg>
  );
}
export function SocialIcon({ ig = false }) {
  return (
    <span className={"social-icon " + (ig ? "insta" : "wa")}>
      {ig ? <Instagram size={23} /> : <WhatsApp size={26} />}
    </span>
  );
}
export function Reveal({ children, className = "" }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Tilt({ children, className = "", base = 0 }) {
  const reduced = useReducedMotion();
  const px = useMotionValue(50),
    py = useMotionValue(50);
  const rx = useSpring(0, { stiffness: 150, damping: 24, mass: 0.8 });
  const ry = useSpring(reduced ? 0 : base, {
    stiffness: 150,
    damping: 24,
    mass: 0.8,
  });
  const sheen = useMotionTemplate`radial-gradient(circle at ${px}% ${py}%,#ffffff27,transparent 52%)`;
  function move(e) {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    px.set(x * 100);
    py.set(y * 100);
    rx.set((0.5 - y) * 8);
    ry.set((x - 0.5) * 10);
  }
  return (
    <motion.div
      className={"tilt " + className}
      onPointerMove={move}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(reduced ? 0 : base);
      }}
      style={{ transformPerspective: 1200, rotateX: rx, rotateY: ry }}
    >
      {children}
      {!reduced && (
        <motion.span
          aria-hidden
          className="sheen"
          style={{ background: sheen }}
        />
      )}
    </motion.div>
  );
}
export function Panel({ drawer = false, title, close, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current,
      prior = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    d.showModal();
    return () => {
      d.close();
      document.body.style.overflow = overflow;
      prior?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      className={drawer ? "drawer" : "modal"}
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="panel-inside">
        <header className="flex items-center justify-between gap-4">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={close} aria-label="Close">
            <X size={20} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
export function Select({ children, ...props }) {
  return (
    <div className="select">
      <select {...props}>{children}</select>
      <ChevronDown size={16} />
    </div>
  );
}
export function Success({ title, children }) {
  return (
    <div className="success text-center" role="status">
      <span>
        <Check size={30} />
      </span>
      <h3>{title}</h3>
      {children}
    </div>
  );
}
export function Label({ n, children }) {
  return (
    <div className="label flex items-center gap-3">
      <span>{n}</span>
      {children}
    </div>
  );
}
