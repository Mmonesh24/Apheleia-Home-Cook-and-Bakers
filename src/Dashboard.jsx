import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Truck,
  Users,
  IndianRupee,
  LockKeyhole,
  CalendarDays,
  ChartNoAxesColumn,
  Utensils,
  ClipboardList,
  Sparkles,
  Search,
  ExternalLink,
  MessageSquareHeart,
  CheckCircle2,
  LayoutGrid,
  Store,
} from "lucide-react";
import {
  categories,
  products,
  statuses,
  inr,
  sales,
  delivery,
  times,
} from "./data";
import { Label, Reveal, Select, Tilt, PageNav } from "./ui";

const easeOut = [0.22, 1, 0.36, 1];

function SalesChart({ revenue }) {
  const [selected, setSelected] = useState(6);
  const values = sales.map((v, i) => (i === 6 ? v + revenue : v));
  const maxVal = Math.max(...values);
  const totalWeek = values.reduce((a, b) => a + b, 0);
  const names = values.map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i - 6);
    return d.toLocaleDateString("en-IN", { weekday: "short" });
  });
  return (
    <div className="dash-card db-panel">
      <div className="db-panel-head">
        <h4>
          <ChartNoAxesColumn size={18} /> Sales &amp; revenue
        </h4>
        <span className="db-pill-subtle">7-day: {inr(totalWeek)}</span>
      </div>
      <div className="db-chart-summary">
        <b>{inr(values[selected])}</b>
        <span>
          {selected === 6 ? "Today" : names[selected]}
          {values[selected] === maxVal ? " · Peak day" : ""}
        </span>
      </div>
      <div className="chart db-chart flex">
        {values.map((v, i) => (
          <button
            key={i}
            aria-label={names[i] + " " + inr(v)}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <motion.i
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                delay: i * 0.05,
                duration: 0.6,
                ease: easeOut,
              }}
              style={{
                height: Math.max(16, (v / maxVal) * 84) + "%",
                transformOrigin: "bottom",
              }}
            />
            <span>{names[i]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function OrderQueue({
  orders,
  update,
  filter,
  setFilter,
  query = "",
  setQuery,
  compact = false,
}) {
  const q = query.trim().toLowerCase();
  const visible = orders.filter((o) => {
    const matchesStatus =
      filter === "all" ? true : filter === "active" ? o.step < 3 : o.step === 3;
    const matchesQuery =
      !q ||
      String(o.id).includes(q) ||
      o.name.toLowerCase().includes(q) ||
      o.item.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });
  return (
    <div className={"dash-card db-panel " + (compact ? "" : "db-panel-full")}>
      <div className="db-panel-head flex-wrap gap-3">
        <h4>
          <ClipboardList size={18} /> Live order queue
        </h4>
        <div className="flex items-center gap-2 flex-wrap">
          {!compact && setQuery && (
            <label className="db-search">
              <Search size={14} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search order or customer..."
                aria-label="Search orders"
              />
            </label>
          )}
          <div className="dash-filters flex gap-1" aria-label="Filter orders">
            {[
              ["all", "All"],
              ["active", "Active"],
              ["done", "Done"],
            ].map(([key, label]) => (
              <button
                key={key}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {filter === key && (
                  <motion.span
                    layoutId={compact ? "ov-filter-pill" : "ord-filter-pill"}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={"db-orders " + (compact ? "compact" : "")}>
        <AnimatePresence initial={false}>
          {visible.map((o) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: easeOut }}
              key={o.id}
              className="db-order-row"
            >
              <div className="db-order-main">
                <div className="db-order-top">
                  <b>
                    #{o.id} · {o.name}
                  </b>
                  <span
                    className={
                      "db-method-tag " +
                      (o.method === delivery ? "del" : "pick")
                    }
                  >
                    {o.method} · {o.slot}
                  </span>
                </div>
                <small>{o.item}</small>
                <div className="stage-bar" aria-hidden="true">
                  <i style={{ width: ((o.step + 1) / 4) * 100 + "%" }} />
                </div>
              </div>
              <div className="db-order-price">{inr(o.amount)}</div>
              <div className="db-order-status">
                <Select
                  aria-label={"Order " + o.id + " status"}
                  value={o.step}
                  onChange={(e) => update(o.id, Number(e.target.value))}
                >
                  {statuses(o.method).map((s, i) => (
                    <option value={i} key={s}>
                      {s}
                    </option>
                  ))}
                </Select>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {!visible.length && (
          <div className="db-empty">
            <CheckCircle2 size={24} />
            <p>No orders match this view.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ScheduleCard({ orders }) {
  const sorted = orders
    .filter((o) => o.step < 3)
    .sort(
      (a, b) =>
        Number(!!a.demo) - Number(!!b.demo) ||
        times.indexOf(a.slot) - times.indexOf(b.slot),
    );
  return (
    <div className="dash-card db-panel">
      <div className="db-panel-head">
        <h4>
          <CalendarDays size={18} /> Delivery &amp; pickup
        </h4>
        <span className="db-pill-subtle">{sorted.length} upcoming</span>
      </div>
      <div className="db-timeline">
        {sorted.slice(0, 5).map((o) => (
          <div className="time" key={o.id}>
            <span>
              {o.demo ? "Tomorrow" : "Today"} · {o.slot}
            </span>
            <b>
              #{o.id} · {o.name}
            </b>
            <small>
              {o.method} · {statuses(o.method)[o.step]}
            </small>
          </div>
        ))}
        {!sorted.length && (
          <div className="db-empty">
            <CheckCircle2 size={22} />
            <p>All orders completed for today.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function MenuControl({ sold, setSold, browse }) {
  const [cat, setCat] = useState(-1);
  const [q, setQ] = useState("");
  const soldCount = products.filter((p) => sold[p.id]).length;
  const visible = products.filter((p) => {
    const matchCat = cat === -1 || p.category === cat;
    const matchQ =
      !q.trim() || p.name.toLowerCase().includes(q.trim().toLowerCase());
    return matchCat && matchQ;
  });
  return (
    <div className="dash-card db-panel">
      <div className="db-panel-head flex-wrap gap-3">
        <div>
          <h4>
            <Utensils size={18} /> Menu availability
          </h4>
          <p className="db-panel-sub">
            {products.length - soldCount} available · {soldCount} sold out —
            updates storefront &amp; AI replies instantly.
          </p>
        </div>
        <label className="db-search">
          <Search size={14} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search dishes..."
            aria-label="Search menu items"
          />
        </label>
      </div>
      <div className="db-cat-pills flex flex-wrap gap-2">
        {[[-1, "All items"], ...categories.map((c, i) => [i, c])].map(
          ([id, label]) => (
            <button
              key={id}
              aria-pressed={cat === id}
              onClick={() => setCat(id)}
            >
              {label}
            </button>
          ),
        )}
      </div>
      <div className="db-stock-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => {
            const isSold = !!sold[p.id];
            return (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25, ease: easeOut }}
                className={"db-stock-card " + (isSold ? "is-sold" : "")}
              >
                <img src={p.image} loading="lazy" alt={p.name} />
                <div className="db-stock-info">
                  <button
                    className="db-stock-name"
                    onClick={() => browse(p.category)}
                    title="View in storefront"
                  >
                    {p.name} <ExternalLink size={12} />
                  </button>
                  <small>{inr(p.price)}</small>
                </div>
                <button
                  role="switch"
                  aria-checked={isSold}
                  aria-label={p.name + " sold out"}
                  className="switch"
                  onClick={() =>
                    setSold((prev) => ({ ...prev, [p.id]: !prev[p.id] }))
                  }
                >
                  <span>{isSold ? "Sold Out" : "Live"}</span>
                  <i />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

function RequestsView({ requests }) {
  const [quoted, setQuoted] = useState({});
  return (
    <div className="dash-card db-panel">
      <div className="db-panel-head">
        <div>
          <h4>
            <MessageSquareHeart size={18} /> Custom requests awaiting quote
          </h4>
          <p className="db-panel-sub">
            Bespoke cake and party enquiries submitted from your storefront.
          </p>
        </div>
        <span className="db-pill-subtle">{requests.length} requests</span>
      </div>
      {requests.length ? (
        <div className="grid md:grid-cols-2 gap-4">
          {requests.map((r, i) => {
            const done = !!quoted[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.35, ease: easeOut }}
                className="db-request-card"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className={"db-req-status " + (done ? "sent" : "")}>
                      {done ? "Quote preview sent" : "Awaiting quote"}
                    </span>
                    <h5>{r.flavor}</h5>
                  </div>
                  <span className="db-req-date">{r.date}</span>
                </div>
                <div className="db-req-meta">
                  <span>{r.size}</span>
                  {r.message && r.message !== "No message" && (
                    <span>“{r.message}”</span>
                  )}
                </div>
                {r.note && <p>{r.note}</p>}
                <button
                  className="db-req-btn"
                  disabled={done}
                  onClick={() => setQuoted((p) => ({ ...p, [i]: true }))}
                >
                  {done ? (
                    <>
                      <CheckCircle2 size={15} /> Quote sent (demo)
                    </>
                  ) : (
                    <>
                      <Sparkles size={15} /> Send quote preview
                    </>
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="db-empty">
          <MessageSquareHeart size={24} />
          <p>No custom requests yet.</p>
        </div>
      )}
    </div>
  );
}

export function Dashboard({
  orders,
  setOrders,
  sold,
  setSold,
  requests,
  browse,
  navigate,
}) {
  const [tab, setTab] = useState("overview");
  const [filter, setFilter] = useState("all");
  const [orderQuery, setOrderQuery] = useState("");
  const paid = orders.filter((o) => o.demo);
  const revenue = paid.reduce((n, o) => n + o.amount, 0);
  const activeCount = orders.filter((o) => o.step < 3).length;
  const soldCount = products.filter((p) => sold[p.id]).length;

  const metrics = [
    [ShoppingBag, "Today's orders", 24 + paid.length, "Active queue: " + activeCount],
    [IndianRupee, "Monthly revenue", inr(86450 + revenue), "0% commission kept"],
    [
      Truck,
      "Pending deliveries",
      orders.filter((o) => o.step < 3 && o.method === delivery).length,
      "Tomorrow's slots open",
    ],
    [Users, "Repeat customers", 38, "+6 new this week"],
  ];

  function update(id, step) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, step } : o)));
  }

  const navTabs = [
    ["overview", "Overview", LayoutGrid, null],
    ["orders", "Orders", ClipboardList, activeCount],
    ["menu", "Menu Control", Store, soldCount ? soldCount + " out" : null],
    ["requests", "Custom Quotes", MessageSquareHeart, requests.length],
  ];

  return (
    <section className="dashboard section inner-page" id="dashboard">
      <div className="wrap">
        <Reveal className="db-header flex items-end justify-between gap-6 flex-wrap">
          <div>
            <Label n="03">Business dashboard</Label>
            <h2>
              Your kitchen, <em>at a glance.</em>
            </h2>
          </div>
          <div className="db-live-badge flex items-center gap-2">
            <i className="live-dot" aria-hidden="true" />
            <LockKeyhole size={14} /> Apheleia Bakehouse · Private Demo
          </div>
        </Reveal>

        {/* Clean workspace tab bar */}
        <div className="db-tabs" role="tablist" aria-label="Dashboard sections">
          {navTabs.map(([key, label, Icon, badge]) => (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
            >
              {tab === key && (
                <motion.span
                  layoutId="db-workspace-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              <Icon size={16} />
              <b>{label}</b>
              {badge !== null && <em>{badge}</em>}
            </button>
          ))}
        </div>

        <div className="dashboard-glass db-shell">
          {/* Spacious KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 db-metrics">
            {metrics.map(([Icon, label, value, hint], i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.45, ease: easeOut }}
              >
                <Tilt className="dash-card db-kpi">
                  <div className="db-kpi-icon">
                    <Icon size={18} />
                  </div>
                  <b>{value}</b>
                  <span>{label}</span>
                  <small>{hint}</small>
                </Tilt>
              </motion.div>
            ))}
          </div>

          {/* Focused tab content — zero crowding */}
          <AnimatePresence mode="wait">
            {tab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: easeOut }}
                className="db-overview-grid"
              >
                <OrderQueue
                  orders={orders}
                  update={update}
                  filter={filter}
                  setFilter={setFilter}
                  compact
                />
                <div className="db-overview-side">
                  <SalesChart revenue={revenue} />
                  <ScheduleCard orders={orders} />
                </div>
              </motion.div>
            )}

            {tab === "orders" && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: easeOut }}
              >
                <OrderQueue
                  orders={orders}
                  update={update}
                  filter={filter}
                  setFilter={setFilter}
                  query={orderQuery}
                  setQuery={setOrderQuery}
                />
              </motion.div>
            )}

            {tab === "menu" && (
              <motion.div
                key="menu"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: easeOut }}
              >
                <MenuControl sold={sold} setSold={setSold} browse={browse} />
              </motion.div>
            )}

            {tab === "requests" && (
              <motion.div
                key="requests"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: easeOut }}
              >
                <RequestsView requests={requests} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <PageNav page="dashboard" navigate={navigate} />
    </section>
  );
}
