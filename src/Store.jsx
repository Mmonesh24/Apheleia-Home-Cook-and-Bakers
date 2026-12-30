import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Plus,
  Minus,
  Truck,
  Store as Shop,
  CreditCard,
  ChefHat,
  Trash2,
  Check,
  CalendarClock,
  Clock3,
  Smartphone,
  Sparkles,
  Leaf,
  Flame,
  ArrowRight,
} from "lucide-react";
import {
  categories,
  products,
  inr,
  localDate,
  delivery,
  pickup,
  times,
  cartTotals,
} from "./data";
import {
  Label,
  Reveal,
  Tilt,
  Select,
  Success,
  Panel,
  PageNav,
  go,
} from "./ui";

function Quantity({ product, qty, change }) {
  return (
    <div className="quantity flex items-center">
      <button
        aria-label={"Remove one " + product.name}
        onClick={() => change(product.id, -1)}
      >
        {qty === 1 ? <Trash2 size={16} /> : <Minus size={16} />}
      </button>
      <b aria-live="polite">{qty}</b>
      <button
        disabled={qty >= 99}
        aria-label={"Add one " + product.name}
        onClick={() => change(product.id, 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
export function Storefront({
  category,
  setCategory,
  cart,
  sold,
  change,
  open,
  count,
  navigate,
}) {
  const [filter, setFilter] = useState("all");
  const totalAmount = cartTotals(cart, sold, delivery).subtotal;
  const visible = products.filter((p) => {
    const matchCat = category === -1 || p.category === category;
    const matchFilter =
      filter === "all" ||
      (filter === "bestseller" && p.bestseller) ||
      (filter === "veg" && p.veg);
    return matchCat && matchFilter;
  });
  const tabs = [[-1, "All Menu"], ...categories.map((cat, i) => [i, cat])];
  return (
    <section id="store" className="store section inner-page">
      <div className="wrap">
        <Reveal className="store-head flex justify-between items-end gap-6 flex-wrap">
          <div>
            <Label n="01">Live storefront</Label>
            <h2>Apheleia Bakehouse</h2>
            <p>
              Home Kitchen &amp; Bakery <span>·</span> {products.length} fresh
              items today <span>·</span> Powered by Apheleia
            </p>
          </div>
          <div className="store-actions flex items-center gap-3">
            <button className="btn light" onClick={() => open("custom")}>
              <ChefHat size={20} />
              Custom request
            </button>
            <button className="btn dark" onClick={() => open("cart")}>
              <ShoppingBag size={18} />
              Cart{" "}
              <motion.span
                key={count}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 450, damping: 18 }}
                className="counter"
              >
                {count}
              </motion.span>
            </button>
          </div>
        </Reveal>

        <div className="store-controls flex items-center justify-between gap-4 flex-wrap">
          <div className="tabs flex" aria-label="Menu categories">
            {tabs.map(([id, label]) => (
              <button
                key={id}
                aria-pressed={category === id}
                onClick={() => setCategory(id)}
              >
                {label}
                {category === id && (
                  <motion.i
                    className="tab-underline"
                    layoutId="store-tab-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="filter-chips flex gap-2" aria-label="Quick filters">
            {[
              ["all", "All", Sparkles],
              ["bestseller", "Bestsellers", Flame],
              ["veg", "Pure Veg", Leaf],
            ].map(([key, label, Icon]) => (
              <button
                key={key}
                aria-pressed={filter === key}
                className="chip"
                onClick={() => setFilter(key)}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="product-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(i * 0.04, 0.28),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Tilt className={"product " + (sold[p.id] ? "sold" : "")}>
                  <div className="photo">
                    <img loading="lazy" src={p.image} alt={p.name} />
                    <span>{sold[p.id] ? "Sold Out" : p.size}</span>
                    {!sold[p.id] && (p.bestseller || p.veg) && (
                      <div className="photo-badges flex gap-1.5">
                        {p.bestseller && (
                          <b className="badge best">
                            <Flame size={12} /> Bestseller
                          </b>
                        )}
                        {p.veg && (
                          <b className="badge veg">
                            <Leaf size={12} /> Veg
                          </b>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="product-body">
                    <h3>{p.name}</h3>
                    <p>{p.desc}</p>
                    <div className="flex justify-between items-center gap-1">
                      <b>{inr(p.price)}</b>
                      {cart[p.id] && !sold[p.id] ? (
                        <Quantity
                          product={p}
                          qty={cart[p.id]}
                          change={change}
                        />
                      ) : (
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          className="add"
                          disabled={!!sold[p.id]}
                          onClick={() => change(p.id, 1)}
                        >
                          {sold[p.id] ? (
                            "Sold Out"
                          ) : (
                            <>
                              <Plus size={16} /> Add to Cart
                            </>
                          )}
                        </motion.button>
                      )}
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {!visible.length && (
          <div className="empty">
            <Sparkles size={34} />
            <h3>No dishes match this filter</h3>
            <button
              className="btn dark"
              onClick={() => {
                setFilter("all");
                setCategory(-1);
              }}
            >
              Show all items
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {count > 0 && (
          <motion.button
            className="floating-cart"
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            onClick={() => open("cart")}
          >
            <span className="floating-cart-count">{count}</span>
            <span>
              <b>{inr(totalAmount)}</b>
              <small>View cart &amp; checkout</small>
            </span>
            <ArrowRight size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <PageNav page="store" navigate={navigate} />
    </section>
  );
}
export function Cart({ cart, sold, change, close, checkout, navigate }) {
  const [method, setMethod] = useState(delivery),
    [slot, setSlot] = useState(times[0]),
    [payment, setPayment] = useState("UPI");
  const [confirmed, setConfirmed] = useState(null);
  const { lines, count, total, subtotal, fee, ready } = cartTotals(
    cart,
    sold,
    method,
  );
  function confirm() {
    if (!ready || confirmed) return;
    setConfirmed(
      checkout({
        method,
        slot,
        amount: total,
        payment,
        item: lines.map((p) => p.qty + " × " + p.name).join(", "),
      }),
    );
  }
  return (
    <Panel drawer title="Your cart" close={close}>
      {confirmed ? (
        <Success title="Order confirmed">
          <p>
            Order #{confirmed.id} · {inr(total || confirmed.amount)}
            <br />
            {method} tomorrow at {slot}.
          </p>
          <p>Demo payment via {payment}. No charge was made.</p>
          <button
            className="btn"
            onClick={() => {
              close();
              requestAnimationFrame(() =>
                navigate ? navigate("dashboard") : go("dashboard"),
              );
            }}
          >
            Track on dashboard
          </button>
        </Success>
      ) : !count ? (
        <div className="empty">
          <ShoppingBag size={42} />
          <h3>Your cart is empty</h3>
          <p>Pick something from Apheleia Bakehouse.</p>
          <button className="btn dark" onClick={close}>
            Browse menu
          </button>
        </div>
      ) : (
        <div className="cart-content">
          {lines.map((p) => (
            <div className="line flex gap-3 items-center" key={p.id}>
              <img alt="" src={p.image} />
              <div className="grow">
                <b>{p.name}</b>
                <p>
                  {p.blocked
                    ? "Sold Out · Remove to continue"
                    : inr(p.price * p.qty)}
                </p>
              </div>
              {p.blocked ? (
                <button
                  aria-label={"Remove " + p.name}
                  onClick={() => change(p.id, -p.qty)}
                >
                  <Trash2 />
                </button>
              ) : (
                <Quantity product={p} qty={p.qty} change={change} />
              )}
            </div>
          ))}
          <h4>How would you like your order?</h4>
          <div className="segmented flex">
            {[delivery, pickup].map((m) => (
              <button
                key={m}
                aria-pressed={method === m}
                onClick={() => setMethod(m)}
              >
                {m === delivery ? <Truck size={19} /> : <Shop size={19} />}
                {m}
              </button>
            ))}
          </div>
          <label>
            <span className="flex items-center gap-2">
              <Clock3 size={16} />
              Tomorrow’s {method.toLowerCase()} slot
            </span>
            <Select value={slot} onChange={(e) => setSlot(e.target.value)}>
              {times.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </Select>
          </label>
          <h4>
            Online payment <small>Preview</small>
          </h4>
          <div className="segmented flex">
            {["UPI", "Card", "GPay"].map((m) => (
              <button
                key={m}
                aria-pressed={payment === m}
                onClick={() => setPayment(m)}
              >
                {m === "Card" ? (
                  <CreditCard size={18} />
                ) : m === "UPI" ? (
                  <Smartphone size={18} />
                ) : (
                  <b className="gpay">G</b>
                )}
                {m}
              </button>
            ))}
          </div>
          <div className="costs">
            <p>
              Subtotal <span>{inr(subtotal)}</span>
            </p>
            <p>
              {method} fee <span>{fee ? inr(fee) : "Free"}</span>
            </p>
            <p>
              Total <span>{inr(total)}</span>
            </p>
          </div>
          <button className="btn w-full" disabled={!ready} onClick={confirm}>
            <Check size={18} />
            Simulate payment · {inr(total)}
          </button>
          <p className="hint text-center">
            Demo checkout only. You won’t be charged.
          </p>
        </div>
      )}
    </Panel>
  );
}
export function Custom({ close, save }) {
  const [done, setDone] = useState(null);
  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    save(data);
    setDone(data);
  }
  return (
    <Panel close={close} title="Custom Food & Cake Request">
      {done ? (
        <Success title="Request added">
          <p>
            Your request for {done.flavor} on {done.date} is in the demo
            dashboard for a quote.
          </p>
          <button onClick={close} className="btn dark">
            Back to menu
          </button>
        </Success>
      ) : (
        <form onSubmit={submit} className="form-grid">
          <label>
            Dish or cake flavour
            <input
              name="flavor"
              required
              pattern=".*\S.*"
              maxLength={80}
              placeholder="e.g. Eggless chocolate cake"
            />
          </label>
          <label>
            Weight or servings
            <input
              name="size"
              required
              maxLength={40}
              pattern=".*\S.*"
              placeholder="1 kg or 8 servings"
            />
          </label>
          <label>
            Required date
            <input type="date" name="date" min={localDate(1)} required />
          </label>
          <label>
            Custom message
            <input
              name="message"
              maxLength={120}
              placeholder="Happy birthday, Nila!"
            />
          </label>
          <label>
            Reference note
            <textarea
              rows={2}
              name="note"
              maxLength={500}
              placeholder="Colours, design or dietary preferences"
            />
          </label>
          <button className="btn">
            <CalendarClock size={18} />
            Submit demo request
          </button>
        </form>
      )}
    </Panel>
  );
}
