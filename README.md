# Apheleia • Saffron & Crumb

## Open the finished demo

Extract the entire ZIP, then double-click **OPEN-DEMO.html** in a modern browser. Keep the **dist** folder beside it. Photos, fonts and script are local. Only the optional WhatsApp handoff needs an internet connection. The root index.html is the development entry point.

## Try the four demos

1. Scroll the opening section or use its four scene buttons. Select **Explore Live Demo**, add a meal and a cake, then open **Cart**. Switch delivery to pickup to remove the ₹49 delivery fee. Choose a slot and simulate a payment.
2. In the dashboard change the new order’s status. Use **Check order status** in WhatsApp to see it. **Send today's menu** shares available dishes and opens their categories.
3. Select **Price?** or **Menu please!** under the Instagram post. Follow the automatic DM back to the menu.
4. In **Menu control**, toggle a dish to Sold Out, then click its name to see it in the storefront. Any cart containing it blocks checkout until that dish is removed or restocked. Custom requests appear in the queue under **Awaiting quote**. Click chart bars to inspect daily revenue.

## Edit on Windows, macOS or Linux

Use Node.js 22.12+ and npm. Open this folder in VS Code, then run these commands in its terminal.

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. To test and rebuild the web and offline versions, run

```sh
npm test
npm run build
node scripts/offline.mjs
npm run preview
```

Deploy the contents of **dist/** to a static host over HTTPS. The Vite build uses relative paths so it also works in a subdirectory.

## Contact and scope

Copy **.env.example** to **.env.local** and set **VITE_WHATSAPP_NUMBER** to a public WhatsApp business number, digits only including the country code. Restart the dev server or rebuild as above. Without a number, WhatsApp opens its recipient picker. The forms prepare a draft. The visitor chooses whether to send it. No contact details are saved by the demo.

This is a client-side demonstration. Orders, inventory, custom requests and conversations are held in memory and reset on reload. The dashboard is an illustrative owner view. There is no live checkout, authentication, external AI service, order fulfillment or message transmission by the site. Sample sales, customers and queue entries are fictional. Replace these with authenticated services before accepting real orders.

## Project map

- **src/Hero.jsx**, **src/Frames.jsx** — scroll sequence, navigation and canvas rendering.
- **src/Store.jsx**, **src/data.js** — storefront, cart, inventory, pricing and delivery.
- **src/Social.jsx**, **src/Dashboard.jsx** — interactive messaging and business controls.
- **src/main.jsx**, **src/ui.jsx**, **src/style.css** — shared state, forms, design system and responsive layout.
- **public/** — local photographs and mark. See **licenses/** for credits and notices.
- **tests/** — cart and availability regression checks using Node's built-in test runner.

