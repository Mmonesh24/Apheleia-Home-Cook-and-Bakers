import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { Send } from "lucide-react";
import { cartTotals, seedOrders, seedRequests, whatsappURL } from "./data";
import {
  Brand,
  Panel,
  Reveal,
  WhatsApp,
  Select,
  Success,
  PageNav,
  MobileTabBar,
  pages,
} from "./ui";
import { Nav } from "./Hero";
import Landing, { LandingBackdrop } from "./Landing";
import AtelierBackdrop from "./AtelierBackdrop";
import { Cart, Storefront, Custom } from "./Store";
import { AutomationPage } from "./Social";
import { Dashboard } from "./Dashboard";
import "./style.css";

const recipient = !!import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, "");
function ContactForm() {
  const [message, setMessage] = useState("");
  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setMessage(
      `Hi Apheleia! I’d like to book a quick demo. I’m ${data.name.trim()}, a ${data.business}. My WhatsApp number is ${data.phone.trim()}.` +
        (data.handle.trim() ? " Instagram: " + data.handle.trim() : ""),
    );
  }
  return (
    <>
      <form onSubmit={submit} className="form-grid" hidden={!!message}>
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            required
            pattern=".*\S.*"
            placeholder="Your name"
            maxLength={70}
          />
        </label>
        <label>
          Business type
          <Select name="business" defaultValue="" required>
            <option value="" disabled>
              Select business type
            </option>
            <option>Home Cook</option>
            <option>Baker</option>
          </Select>
        </label>
        <label>
          WhatsApp number
          <input
            type="tel"
            autoComplete="tel"
            name="phone"
            required
            pattern="[+]?[0-9]{8,15}"
            title="8–15 digits, optionally starting with +"
            placeholder="+91XXXXXXXXXX"
          />
        </label>
        <label>
          Instagram handle <small>(optional)</small>
          <input name="handle" maxLength={31} placeholder="@yourkitchen" />
        </label>
        <button className="btn">
          <Send size={17} /> Drop Us a Message
        </button>
      </form>
      {message && (
        <Success title="Your message is ready">
          <p>{message}</p>
          <p>
            {recipient
              ? "Open WhatsApp to send your request."
              : "Select the Apheleia contact in WhatsApp to send this draft."}
          </p>
          <button className="edit" onClick={() => setMessage("")}>
            Edit details
          </button>
        </Success>
      )}
      <a
        className="whatsapp-link"
        target="_blank"
        rel="noopener noreferrer"
        href={whatsappURL(
          message || "Hi Apheleia! I’d love a quick demo for my food business.",
        )}
      >
        <WhatsApp /> {message ? "Continue to WhatsApp" : "Chat on WhatsApp"}
      </a>
    </>
  );
}
const validPages = new Set(pages.map(([k]) => k));
const legacyAlias = { whatsapp: "automation", instagram: "automation" };
const getPage = () => {
  const h = window.location.hash.replace(/^#/, "");
  if (legacyAlias[h]) return legacyAlias[h];
  return validPages.has(h) ? h : "home";
};
function App() {
  const [page, setPage] = useState(getPage);
  const [modal, open] = useState("");
  const [category, setCategory] = useState(-1);
  const [sold, setSold] = useState({});
  const [cart, setCart] = useState({});
  const [orders, setOrders] = useState(seedOrders);
  const [requests, setRequests] = useState(seedRequests);
  const count = cartTotals(cart, sold).count;
  const book = () => navigate("contact"),
    close = () => open("");
  useEffect(() => {
    const sync = () => {
      setPage(getPage());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function navigate(next) {
    const target = validPages.has(next) ? next : "home";
    window.location.hash = target === "home" ? "" : "#" + target;
    setPage(target);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function change(id, by) {
    if (by > 0 && sold[id]) return;
    setCart((prev) => ({
      ...prev,
      [id]: Math.min(99, Math.max(0, (prev[id] || 0) + by)),
    }));
  }
  function browse(c, custom = false) {
    setCategory(c);
    if (custom) {
      navigate("store");
      open("custom");
    } else navigate("store");
  }
  function checkout(data) {
    const order = {
      ...data,
      id: orders[0].id + 1,
      name: "Demo customer",
      demo: true,
      step: 0,
    };
    setOrders((prev) => [order, ...prev]);
    setCart({});
    return order;
  }
  const pageMotion = {
    initial: { opacity: 0, y: 18, scale: 0.992 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -14, scale: 0.994 },
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  };
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {page === "home" ? (
          <LandingBackdrop key="cake-bg" />
        ) : (
          <AtelierBackdrop key="atelier-bg" />
        )}
      </AnimatePresence>
      <Nav book={book} page={page} navigate={navigate} />
      <main className="page-shell">
        <AnimatePresence mode="wait">
          {page === "home" && (
            <motion.div key="home" {...pageMotion}>
              <Landing book={book} navigate={navigate} />
            </motion.div>
          )}
          {page === "store" && (
            <motion.div key="store" {...pageMotion}>
              <Storefront
                {...{
                  category,
                  setCategory,
                  sold,
                  cart,
                  change,
                  open,
                  count,
                  navigate,
                }}
              />
            </motion.div>
          )}
          {page === "automation" && (
            <motion.div key="automation" {...pageMotion}>
              <AutomationPage {...{ orders, sold, browse, navigate }} />
            </motion.div>
          )}
          {page === "dashboard" && (
            <motion.div key="dashboard" {...pageMotion}>
              <Dashboard
                {...{
                  orders,
                  setOrders,
                  sold,
                  setSold,
                  requests,
                  browse,
                  navigate,
                }}
              />
            </motion.div>
          )}
          {page === "contact" && (
            <motion.div key="contact" {...pageMotion}>
              <section id="contact" className="section contact inner-page">
                <Reveal className="wrap">
                  <div className="contact-glass">
                    <div className="lp-logo-halo">
                      <img
                        src="./images/apheleia-logo.png"
                        width="64"
                        height="64"
                        alt=""
                      />
                    </div>
                    <h2>
                      Want to see <em>how it works?</em>
                    </h2>
                    <p>
                      We'd love to show you a quick demo for your business. Just
                      drop us a message!
                    </p>
                    <div className="contact-form">
                      <ContactForm />
                    </div>
                  </div>
                </Reveal>
                <PageNav page="contact" navigate={navigate} />
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <footer>
        <div className="wrap flex justify-between items-center gap-6 flex-wrap">
          <Brand navigate={navigate} />
          <p>
            You cook &amp; bake. We handle the tech. Made for home cooks &amp;
            bakers.
          </p>
        </div>
      </footer>
      <MobileTabBar page={page} navigate={navigate} />
      {modal === "demo" && (
        <Panel title="Book a Quick Demo" close={close}>
          <ContactForm />
        </Panel>
      )}
      {modal === "cart" && (
        <Cart {...{ cart, sold, change, close, checkout, navigate }} />
      )}
      {modal === "custom" && (
        <Custom
          close={close}
          save={(request) => setRequests((prev) => [request, ...prev])}
        />
      )}
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
