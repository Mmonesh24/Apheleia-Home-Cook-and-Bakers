import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCheck,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
} from "framer-motion";
import { Label, SocialIcon, Tilt, PageNav } from "./ui";
import { products, inr, statuses } from "./data";

const benefits = [
  [
    "Automatic replies to customers",
    "Share menus automatically",
    "Order confirmation messages",
    "Order status updates",
    "Answer common questions",
  ],
  [
    "Automatic DM replies",
    "Comment-to-DM automation",
    "Share menu and order links",
    "Help turn enquiries into orders",
  ],
];
function Profile({ ig = false }) {
  return (
    <div className="profile flex gap-3 items-center">
      <img alt="" src="./images/saffron.png" />
      <div>
        <b>Apheleia Bakehouse</b>
        <small>{ig ? "Home Kitchen & Bakery" : "Online"}</small>
      </div>
      <SocialIcon ig={ig} />
    </div>
  );
}
function Typing() {
  return (
    <div aria-label="Typing" role="status" className="typing bubble">
      <i />
      <i />
      <i />
    </div>
  );
}
function WhatsappDemo({ browse, sold, orders }) {
  const prompts = [
    "Send today's menu",
    "Check order status",
    "Do you do eggless?",
    "Delivery time & fee?",
    "Best sellers today",
    "Bulk / party orders",
  ];
  const [messages, setMessages] = useState([]),
    [typing, setTyping] = useState(false),
    [draft, setDraft] = useState("");
  const timer = useRef(),
    chat = useRef(null);
  const order = orders[0];
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    chat.current.scrollTop = chat.current.scrollHeight;
  }, [messages, typing]);
  function replyFor(text, idx) {
    const t = text.toLowerCase();
    if (idx === 0 || t.includes("menu"))
      return {
        text: "Here’s today’s menu. Tap a category to order.",
        action: 0,
      };
    if (idx === 1 || t.includes("status") || t.includes("order"))
      return {
        text:
          "Order #" +
          order.id +
          " · " +
          statuses(order.method)[order.step] +
          ". " +
          order.method +
          " " +
          (order.demo ? "tomorrow" : "today") +
          " at " +
          order.slot +
          ".",
      };
    if (idx === 2 || t.includes("eggless"))
      return {
        text: "Yes! We bake eggless cakes on request. Tell us your flavour, size and date.",
        action: 2,
      };
    if (idx === 3 || t.includes("deliver") || t.includes("fee"))
      return {
        text: "Delivery is ₹49 flat across town (or free pickup!). Slots run 11:00 AM to 7:30 PM tomorrow.",
      };
    if (idx === 4 || t.includes("best") || t.includes("popular"))
      return {
        text: "Top picks right now: Dum chicken biryani (₹320), Saffron pistachio cake (₹1,450) & Fudge brownies (₹360)!",
        action: 0,
      };
    if (idx === 5 || t.includes("bulk") || t.includes("party"))
      return {
        text: "We love party orders! Share your headcount and date — we’ll send a custom quote within 30 mins.",
        action: 2,
      };
    return {
      text: "Thanks for messaging Apheleia Bakehouse! Tap a category below or send a custom cake request anytime.",
      action: 0,
    };
  }
  function push(text, idx = -1) {
    const clean = text.trim();
    if (!clean || typing) return;
    const response = replyFor(clean, idx);
    setMessages((prev) => [...prev, { text: clean, mine: true }]);
    setDraft("");
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((prev) => [...prev, response]);
      setTyping(false);
    }, 820);
  }
  function reset() {
    clearTimeout(timer.current);
    setTyping(false);
    setMessages([]);
  }
  return (
    <Tilt className="simulator whatsapp" base={-5}>
      <Profile />
      <div className="chat" ref={chat} aria-live="polite">
        <div className="today">Today</div>
        <div className="bubble">
          Hi! Welcome to Apheleia Bakehouse. What can we help you with today?
        </div>
        {order.demo && (
          <div className="bubble">
            Order #{order.id} confirmed! {order.method} tomorrow at {order.slot}
            .
          </div>
        )}
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              key={i}
              className={"bubble " + (m.mine ? "mine" : "")}
            >
              {m.text}
              {m.mine && <CheckCheck size={15} />}
              {m.action === 0 &&
                [0, 1, 2].map((c) => {
                  const available = products.find(
                    (p) => p.category === c && !sold[p.id],
                  );
                  const fallback = products.find((p) => p.category === c);
                  return (
                    <button
                      key={c}
                      className="message-product"
                      onClick={() => browse(c)}
                    >
                      <img alt="" src={(available || fallback).image} />
                      <span>
                        {available?.name || ["Tiffins", "Cakes", "Desserts"][c]}
                      </span>
                      <b>{available ? inr(available.price) : "Sold Out"}</b>
                    </button>
                  );
                })}
              {m.action === 2 && (
                <button className="chat-link" onClick={() => browse(1, true)}>
                  Request an eggless or custom order
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {typing && <Typing />}
      </div>
      <form
        className="wa-input flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          push(draft);
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message (e.g. menu, delivery, eggless)"
          aria-label="Test WhatsApp message"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!draft.trim() || typing}
        >
          <Send size={16} />
        </button>
      </form>
      <div className="prompts">
        <div className="flex items-center justify-between mb-2">
          <small style={{ margin: 0 }}>Try a customer question</small>
          {!!messages.length && (
            <button className="reset-link" onClick={reset}>
              <RotateCcw size={13} /> Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {prompts.map((p, i) => (
            <motion.button
              whileTap={{ scale: 0.94 }}
              key={i}
              disabled={typing}
              onClick={() => push(p, i)}
            >
              {p}
            </motion.button>
          ))}
        </div>
      </div>
    </Tilt>
  );
}
const igPosts = [
  {
    id: "saffron",
    category: 1,
    caption:
      "Saffron, pistachios & a little rose. Our signature celebration cake.",
    likes: 284,
    comments: [
      "Price?",
      "Menu please!",
      "How to order?",
      "Eggless available?",
      "Delivery today?",
      "Party box?",
    ],
  },
  {
    id: "biryani",
    category: 0,
    caption:
      "Fragrant dum chicken biryani sealed with saffron & slow-cooked to order.",
    likes: 412,
    comments: [
      "Price?",
      "Menu please!",
      "How to order?",
      "Delivery today?",
      "Party box?",
    ],
  },
  {
    id: "brownies",
    category: 2,
    caption:
      "Crackly-top dark chocolate fudge brownies fresh out of the oven.",
    likes: 349,
    comments: [
      "Price?",
      "Menu please!",
      "Eggless available?",
      "How to order?",
      "Party box?",
    ],
  },
];
function InstagramDemo({ browse, sold }) {
  const [postIndex, setPostIndex] = useState(0),
    [comment, setComment] = useState(""),
    [typing, setTyping] = useState(false),
    [liked, setLiked] = useState({});
  const timer = useRef();
  const post = igPosts[postIndex];
  const product =
    products.find((p) => p.id === post.id) ||
    products.find((p) => p.id === "saffron");
  useEffect(() => () => clearTimeout(timer.current), []);
  function select(c) {
    clearTimeout(timer.current);
    setComment(c);
    setTyping(!!c);
    if (c) timer.current = setTimeout(() => setTyping(false), 950);
  }
  function replyText(c) {
    if (c === "Price?")
      return sold[product.id]
        ? `The ${product.name.toLowerCase()} is sold out today. See our other items here!`
        : `Our ${product.name.toLowerCase()} is ${inr(product.price)} (${product.size}).`;
    if (c === "Menu please!")
      return "Here’s our live menu with 15 fresh meals, cakes and desserts!";
    if (c === "Eggless available?")
      return "Yes! Eggless bakes are made to order. Tap below to send a custom request.";
    if (c === "Delivery today?")
      return "Tomorrow’s slots start at 11:00 AM (₹49 delivery or free pickup!).";
    if (c === "Party box?")
      return "We customize party boxes & tiered cakes! Tell us your headcount and date.";
    return "Pick your favourites and choose delivery or pickup at checkout.";
  }
  function switchPost(dir) {
    select("");
    setPostIndex((i) => (i + dir + igPosts.length) % igPosts.length);
  }
  const isLiked = !!liked[post.id];
  return (
    <Tilt className="simulator instagram" base={5}>
      <AnimatePresence mode="wait" initial={false}>
        {!comment ? (
          <motion.div
            key="post"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Profile ig />
            <div className="post-wrap">
              <AnimatePresence mode="wait">
                <motion.img
                  key={post.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="post"
                  src={product.image}
                  alt={product.name}
                  onDoubleClick={() =>
                    setLiked((p) => ({ ...p, [post.id]: true }))
                  }
                />
              </AnimatePresence>
              <button
                className="post-nav prev"
                aria-label="Previous post"
                onClick={() => switchPost(-1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                className="post-nav next"
                aria-label="Next post"
                onClick={() => switchPost(1)}
              >
                <ChevronRight size={18} />
              </button>
              <div className="post-dots">
                {igPosts.map((p, i) => (
                  <i key={p.id} className={i === postIndex ? "on" : ""} />
                ))}
              </div>
            </div>
            <div className="caption">
              <div className="flex items-center gap-4">
                <motion.button
                  whileTap={{ scale: 1.35 }}
                  aria-label="Like post"
                  className={"like-btn " + (isLiked ? "liked" : "")}
                  onClick={() =>
                    setLiked((p) => ({ ...p, [post.id]: !p[post.id] }))
                  }
                >
                  <Heart fill={isLiked ? "currentColor" : "none"} />
                </motion.button>
                <MessageCircle />
                <Send />
                <span className="like-count">
                  {post.likes + (isLiked ? 1 : 0)} likes
                </span>
                <Bookmark className="ml-auto" />
              </div>
              <p>
                <b>Apheleia Bakehouse</b> {post.caption}
              </p>
              <small>Tap a comment to trigger an instant DM</small>
              <div className="flex gap-2 flex-wrap">
                {post.comments.map((c) => (
                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    key={c}
                    onClick={() => select(c)}
                  >
                    {c}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dm"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-center">
              <button aria-label="Back to post" onClick={() => select("")}>
                <ChevronLeft />
              </button>
              <Profile ig />
            </header>
            <div className="dm" aria-live="polite">
              <small>You commented on this post</small>
              <img src={product.image} alt={product.name} />
              <div className="bubble mine">{comment}</div>
              {typing ? (
                <Typing />
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                >
                  <small>Automatic DM reply</small>
                  <div className="bubble">
                    {replyText(comment)}
                    <button
                      className="chat-link"
                      onClick={() =>
                        browse(
                          comment === "Menu please!" ? -1 : post.category,
                          comment === "Eggless available?" ||
                            comment === "Party box?",
                        )
                      }
                    >
                      <ShoppingBag size={16} />{" "}
                      {comment === "Eggless available?" ||
                      comment === "Party box?"
                        ? "Send custom request"
                        : "View menu & order"}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
            <button className="replay" onClick={() => select("")}>
              <RotateCcw size={16} />
              Try another comment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Tilt>
  );
}
function ScrollBand({ ig = false, children, copy }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: raw } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const progress = useSpring(raw, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
    restDelta: 0.0005,
  });
  const p = reduced ? raw : progress;
  const cardY = useTransform(p, [0, 0.45, 0.6, 1], [68, 0, 0, -52]);
  const cardScale = useTransform(p, [0, 0.42, 0.62, 1], [0.92, 1, 1, 0.96]);
  const cardRotateY = useTransform(
    p,
    [0, 0.45, 0.6, 1],
    ig ? [-12, 0, 0, 7] : [12, 0, 0, -7],
  );
  const cardRotateX = useTransform(p, [0, 0.45, 0.6, 1], [8, 0, 0, -5]);
  const copyY = useTransform(p, [0, 0.48, 1], [42, 0, -28]);
  const copyOpacity = useTransform(p, [0.06, 0.28, 0.78, 0.98], [0, 1, 1, 0.35]);
  const orbY = useTransform(p, [0, 1], [-60, 80]);
  const orbScale = useTransform(p, [0, 0.5, 1], [0.85, 1.15, 0.9]);
  return (
    <div
      ref={ref}
      id={ig ? "instagram" : "whatsapp"}
      className={"auto-band " + (ig ? "ig-band" : "wa-band")}
    >
      <motion.div
        aria-hidden="true"
        className={"auto-orb " + (ig ? "ig" : "wa")}
        style={reduced ? undefined : { y: orbY, scale: orbScale }}
      />
      <div className="wrap grid md:grid-cols-2 gap-12 items-center auto-grid">
        <motion.div
          className="feature-copy"
          style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          {copy}
        </motion.div>
        <motion.div
          className="example"
          style={
            reduced
              ? undefined
              : {
                  y: cardY,
                  scale: cardScale,
                  rotateY: cardRotateY,
                  rotateX: cardRotateX,
                  transformPerspective: 1200,
                }
          }
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
export function AutomationPage({ orders, sold, browse, navigate }) {
  const pageRef = useRef(null);
  const reduced = useReducedMotion();
  const [chapter, setChapter] = useState(0);
  const { scrollYProgress: raw } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(raw, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.0005,
  });
  const progress = reduced ? raw : smooth;
  const lineScale = useTransform(progress, [0.05, 0.9], [0, 1]);
  useMotionValueEvent(raw, "change", (v) => setChapter(v > 0.48 ? 1 : 0));
  const jump = (id) =>
    document.getElementById(id)?.scrollIntoView({
      behavior: reduced ? "instant" : "smooth",
      block: "center",
    });
  return (
    <section
      ref={pageRef}
      id="automation"
      className="section automation auto-page inner-page"
    >
      <div className="wrap auto-hero">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Label n="02">AI Automation</Label>
          <h1>
            WhatsApp &amp; Instagram, <em>on autopilot.</em>
          </h1>
          <p className="auto-lead">
            Reply instantly to menu requests, order checks, and post comments —
            even while your hands are covered in flour. Scroll to try both live
            demos.
          </p>
        </motion.div>
      </div>
      <div className="auto-sticky-bar">
        <div className="auto-pills" role="tablist" aria-label="Jump to channel">
          {[
            [0, "whatsapp", "WhatsApp AI"],
            [1, "instagram", "Instagram AI"],
          ].map(([idx, id, label]) => (
            <button
              key={id}
              role="tab"
              aria-selected={chapter === idx}
              onClick={() => jump(id)}
            >
              {chapter === idx && (
                <motion.span
                  layoutId="auto-chapter-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              <b>0{idx + 2}</b> {label}
            </button>
          ))}
        </div>
        <div className="auto-rail" aria-hidden="true">
          <motion.i style={{ scaleX: progress }} />
        </div>
      </div>

      <div className="auto-flow">
        <div className="auto-spine" aria-hidden="true">
          <motion.i style={{ scaleY: lineScale }} />
        </div>

        <ScrollBand
          copy={
            <>
              <Label n="02">WhatsApp AI</Label>
              <h2>
                Replies while <br />
                you <em>cook.</em>
              </h2>
              <ul>
                {benefits[0].map((item, i) => (
                  <motion.li
                    className="flex items-center gap-3"
                    key={item}
                    initial={reduced ? false : { opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      delay: i * 0.06,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Check size={17} />
                    {item}
                  </motion.li>
                ))}
              </ul>
              <div className="sim-tip flex items-center gap-2">
                <Sparkles size={16} />
                Tap a quick question or type your own message below.
              </div>
            </>
          }
        >
          <WhatsappDemo orders={orders} sold={sold} browse={browse} />
        </ScrollBand>

        <div className="auto-bridge wrap" aria-hidden="true">
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="bridge-badge"
          >
            <Sparkles size={15} />
            Connected to the same live menu &amp; order queue
          </motion.div>
        </div>

        <ScrollBand
          ig
          copy={
            <>
              <Label n="03">Instagram AI</Label>
              <h2>
                From comment <br />
                to <em>customer.</em>
              </h2>
              <ul>
                {benefits[1].map((item, i) => (
                  <motion.li
                    className="flex items-center gap-3"
                    key={item}
                    initial={reduced ? false : { opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      delay: i * 0.06,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Check size={17} />
                    {item}
                  </motion.li>
                ))}
              </ul>
              <div className="sim-tip flex items-center gap-2">
                <Sparkles size={16} />
                Switch between 3 posts, double-tap to like, or tap any comment.
              </div>
            </>
          }
        >
          <InstagramDemo sold={sold} browse={browse} />
        </ScrollBand>
      </div>

      <PageNav page="automation" navigate={navigate} />
    </section>
  );
}
