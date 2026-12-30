export const categories = [
  "Home Meals / Tiffins",
  "Custom Cakes",
  "Brownies & Desserts",
];
export const products = [
  // Category 0: Home Meals / Tiffins (5 items)
  [
    "curry",
    "Paneer curry tiffin",
    220,
    "Creamy tomato curry, steamed rice & salad",
    "Serves 1",
    0,
    true,
    true,
  ],
  [
    "biryani",
    "Dum chicken biryani",
    320,
    "Slow-cooked basmati, spiced chicken & raita",
    "Serves 1",
    0,
    false,
    true,
  ],
  [
    "samosa",
    "Aloo samosas",
    120,
    "Flaky pastry, spiced potato & mint chutney",
    "4 pieces",
    0,
    true,
    false,
  ],
  [
    "dal",
    "Dal makhani bowl",
    190,
    "Slow-simmered black lentils, jeera rice & pickled onion",
    "Serves 1",
    0,
    true,
    false,
  ],
  [
    "paratha",
    "Aloo paratha combo",
    160,
    "Two ghee-roasted stuffed parathas, curd & mango pickle",
    "2 pieces",
    0,
    true,
    true,
  ],
  // Category 1: Custom Cakes (5 items)
  [
    "saffron",
    "Saffron pistachio cake",
    1450,
    "Saffron sponge, rose petals & pistachio cream",
    "1 kg",
    1,
    true,
    true,
  ],
  [
    "truffle",
    "Dark chocolate truffle",
    1200,
    "Cocoa sponge, whipped ganache & chocolate drip",
    "1 kg",
    1,
    true,
    true,
  ],
  [
    "rainbow",
    "Rainbow celebration cake",
    1350,
    "Six layers of vanilla sponge and sprinkles",
    "1 kg",
    1,
    true,
    false,
  ],
  [
    "redvelvet",
    "Red velvet cream cake",
    1380,
    "Velvety cocoa sponge with tangy cream cheese frosting",
    "1 kg",
    1,
    true,
    true,
  ],
  [
    "mango",
    "Mango fresh cream cake",
    1290,
    "Alphonso mango layers, vanilla sponge & whipped cream",
    "1 kg",
    1,
    true,
    false,
  ],
  // Category 2: Brownies & Desserts (5 items)
  [
    "brownies",
    "Fudge brownies",
    360,
    "Dark chocolate with a crackly top",
    "Box of 4",
    2,
    true,
    true,
  ],
  [
    "cookies",
    "Chocolate chunk cookies",
    290,
    "Brown butter, chocolate chunks & sea salt",
    "Box of 6",
    2,
    true,
    false,
  ],
  [
    "cheesecake",
    "Blueberry cheesecake",
    240,
    "Baked cream cheese, berry compote & biscuit base",
    "1 slice",
    2,
    true,
    false,
  ],
  [
    "tiramisu",
    "Classic tiramisu jar",
    280,
    "Espresso-soaked ladyfingers & mascarpone cocoa cream",
    "1 jar",
    2,
    true,
    true,
  ],
  [
    "cupcakes",
    "Assorted cupcakes",
    420,
    "Salted caramel, chocolate fudge & vanilla bean swirls",
    "Box of 4",
    2,
    true,
    false,
  ],
].map(([id, name, price, desc, size, category, veg, bestseller]) => ({
  id,
  name,
  price,
  desc,
  size,
  category,
  veg,
  bestseller,
  image: "./images/" + id + (id === "saffron" ? ".png" : ".jpg"),
}));
export const inr = (amount) => "₹" + amount.toLocaleString("en-IN");
export const delivery = "Delivery";
export const pickup = "Pickup";
export const seedOrders = [
  {
    id: 1051,
    name: "Ananya R.",
    item: "Saffron pistachio cake",
    amount: 1450,
    slot: "11:00 AM",
    method: delivery,
    step: 0,
  },
  {
    id: 1050,
    name: "Kabir S.",
    item: "2 × Paneer curry tiffin",
    amount: 440,
    slot: "12:30 PM",
    method: delivery,
    step: 1,
  },
  {
    id: 1049,
    name: "Meera P.",
    item: "Fudge brownies",
    amount: 360,
    slot: "04:30 PM",
    method: pickup,
    step: 1,
  },
  {
    id: 1048,
    name: "Rohan K.",
    item: "Red velvet cream cake",
    amount: 1380,
    slot: "06:00 PM",
    method: delivery,
    step: 2,
  },
  {
    id: 1047,
    name: "Divya N.",
    item: "2 × Classic tiramisu jar, Assorted cupcakes",
    amount: 980,
    slot: "04:30 PM",
    method: pickup,
    step: 2,
  },
  {
    id: 1046,
    name: "Arjun M.",
    item: "Dum chicken biryani, Aloo paratha combo",
    amount: 480,
    slot: "12:30 PM",
    method: delivery,
    step: 3,
  },
];
export const seedRequests = [
  {
    flavor: "2-tier Belgian chocolate unicorn cake",
    size: "2 kg · Eggless",
    date: "This Saturday",
    message: "Happy 7th Birthday, Diya!",
    note: "Pastel lavender & gold buttercream swirls, less sweet.",
  },
  {
    flavor: "Mini mango mousse jars",
    size: "15 jars · Party box",
    date: "Next Wednesday",
    message: "No message",
    note: "Fresh Alphonso topping, sealed lids for office event.",
  },
];
export function statuses(method) {
  return [
    "New",
    "Baking / Cooking",
    method === delivery ? "Out for delivery" : "Ready for pickup",
    method === delivery ? "Delivered" : "Collected",
  ];
}
export function cartTotals(cart, sold, method) {
  const lines = products
    .filter((p) => cart[p.id] > 0)
    .map((p) => ({ ...p, qty: cart[p.id], blocked: !!sold[p.id] }));
  const count = lines.reduce((n, p) => n + p.qty, 0);
  const subtotal = lines.reduce((n, p) => n + p.qty * p.price, 0);
  const fee = method === delivery && count ? 49 : 0;
  return {
    lines,
    count,
    subtotal,
    fee,
    total: subtotal + fee,
    ready: !!count && !lines.some((p) => p.blocked),
  };
}
export function localDate(days = 0) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export const times = [
  "11:00 AM",
  "12:30 PM",
  "04:30 PM",
  "06:00 PM",
  "07:30 PM",
];
export const sales = [3250, 4850, 3920, 6850, 5120, 7620, 5980];
export const whatsappURL = (message) =>
  "https://wa.me/" +
  (import.meta.env?.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "") +
  "?text=" +
  encodeURIComponent(message);
