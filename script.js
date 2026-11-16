// ✏️ EDIT THIS LIST: one entry per product.
//   name  - product name shown on the tag
//   note  - optional short note ("any colour", "size M")
//   store - shop name shown on the tag (also used for the Shop filter)
//   price - in rupees, just the number
//   link  - the product page URL (copy it from the shop's address bar)
//   image - optional: put a photo in the images folder and write "images/filename.jpg"
const WISHLIST = [
  { name: "Colors Queen Gloss Stick", note: "Shade 03 – Cocoa. Hydrating, high shine, 3.6g.", store: "Amazon", price: 349, link: "https://www.amazon.in/dp/B0FRRTRJHC", image: "https://m.media-amazon.com/images/I/51lwMhyHAGL._SL1080_.jpg" },
  { name: "Dot & Key Barrier Repair Hydrating Lip Balm", note: "Cherry Crimson, high tinted. SPF 50, 4.5g.", store: "Amazon", price: 199, link: "https://www.amazon.in/dp/B0DCBGMDPS", image: "https://m.media-amazon.com/images/I/51NlPWM8pSL._SL1500_.jpg" },
  { name: "Cocoaberry Tinted Lip Butter Balm", note: "Sheer buttery tint with kojic acid and squalane.", store: "CeCe Beauty", price: 179, link: "https://cecebeauty.in/product/cocoaberry-tinted-lip-butter-balm/", image: "https://i0.wp.com/cecebeauty.in/wp-content/uploads/2026/02/ChatGPT-Image-Feb-22-2026-01_58_03-PM.png?fit=600%2C600&ssl=1" },
  { name: "Maybelline Lifter Glaze Oil Balm", note: "Acai Glaze. 2.8g.", store: "Nykaa", price: 649, link: "https://www.nykaa.com/maybelline-new-york-lifter-glaze-oil-balm/p/30408690?skuId=30408685", image: "images/maybelline-lifter-glaze.jpg" },
  { name: "कRAVE Crème Lipstick", note: "Shade 11 – Flirt.", store: "MARS Cosmetics", price: 299, link: "https://marscosmetics.in/products/%E0%A4%95rave-creme-lipstick?variant=55109999624416", image: "https://cdn.shopify.com/s/files/1/0450/5069/1744/files/11_Shade_ob.jpg?v=1790233708&width=600" },
  { name: "Mello Mousse Lip Tint", note: "Shade 02 – Cherry.", store: "MARS Cosmetics", price: 299, link: "https://marscosmetics.in/products/mello-mousse-lip-tint?variant=53783496884448", image: "https://cdn.shopify.com/s/files/1/0450/5069/1744/files/LT03_2_ws.jpg?v=1785829927&width=600" },
  { name: "Mello Mousse Lip Tint", note: "Shade 08 – Toast.", store: "MARS Cosmetics", price: 299, link: "https://marscosmetics.in/products/mello-mousse-lip-tint?variant=53783497081056", image: "https://cdn.shopify.com/s/files/1/0450/5069/1744/files/LT03_8_ws.jpg?v=1785830000&width=600" },
  { name: "Glitter Liquid Eyeshadow", note: "Shade Gravity.", store: "MARS Cosmetics", price: 249, link: "https://marscosmetics.in/products/glitter-liquid-eyeshadow?variant=37360002105504", image: "https://cdn.shopify.com/s/files/1/0450/5069/1744/products/Gravity.jpg?v=1766143760&width=600" },
  { name: "Colors Queen Moon Star Glitter Eyeshadow Palette", note: "Shade 02. 6 shimmery glitter colours.", store: "Amazon", price: 261, link: "https://www.amazon.in/dp/B09TB1BL12", image: "https://m.media-amazon.com/images/I/81IZtzN+GtL._SL1500_.jpg" },
  { name: "Invisible Necklace Chain", note: "Gold tone with a green stone pendant.", store: "Meesho", price: 138, link: "https://www.meesho.com/s/p/fhmbtn", image: "images/meesho-1.jpg" },
  { name: "Green Lotus Kundan Invisible Necklace", note: "Gold plated, adjustable.", store: "Meesho", price: 148, link: "https://www.meesho.com/s/p/djfcr0", image: "images/meesho-2.jpg" },
  { name: "Gold-Tone Heart Hoop Earrings", note: "Minimal heart-shaped hoops.", store: "Meesho", price: 152, link: "https://www.meesho.com/s/p/hl22b5", image: "images/meesho-5.jpg" },
  { name: "Boho Black Filigree Danglers", note: "Vintage oxidised finish.", store: "Meesho", price: 166, link: "https://www.meesho.com/s/p/hfae3x", image: "images/meesho-7.jpg" },
  { name: "Oxidised Elephant Earrings", note: "Oxidised silver with pearl beads. Set of 2.", store: "Meesho", price: 164, link: "https://www.meesho.com/s/p/99dci8", image: "images/meesho-8.jpg" },
  { name: "Cloud Rain Drop Earrings", note: "Light blue clouds with silver raindrops.", store: "Meesho", price: 159, link: "https://www.meesho.com/s/p/9y5bl4", image: "images/meesho-9.jpg" },
  { name: "Metallic Diet Coke Star Bling Bag Charm", note: "Mini Diet Coke can and a silver star on a D-hook.", store: "Saneleven", price: 194, link: "https://saneleven.in/products/metallic-diet-coke-star-bling-d-hook-bag-charm", image: "https://saneleven.in/cdn/shop/files/DCSTAR2.jpg?v=1788351306&width=600" },
  { name: "Blossom Starry Cute Love Phone Charm", note: "Pink flower, heart and star on a phone strap.", store: "Case N Cover", price: 120, link: "https://casencovers.in/products/blossom-starry-cute-love-phone-charm?variant=52982510518503", image: "https://casencovers.in/cdn/shop/files/FullSizeRender_1a5d2a77-9ca5-4788-9f26-945c42f6d177.jpg?v=1791011761&width=600" },
  { name: "Wide Palazzo Pants", note: "Light blue chambray. Size 8XL-50.", store: "Zivakey", price: 1299, link: "https://zivakey.com/products/women-grey-solid-wide-palazzo-pants-wfpb?variant=45745711972421", image: "https://cdn.shopify.com/s/files/1/0760/9011/4117/files/chambray_pants_pocket_detail_1.webp?v=1789327498&width=600" },
  { name: "Hania Lucknowi Chikankari Kurti", note: "Green cotton. Size 50 (5XL).", store: "Chikirpolo", price: 1495, link: "https://chikirpolo.com/products/lucknow-chikankari-kurti-cotton?variant=51502519222571", image: "https://cdn.shopify.com/s/files/1/0713/5445/0219/files/GRNPPN.jpg?v=1783399599&width=600" },
  { name: "Flower Lucknowi Chikankari Kurti", note: "Purple cotton. Size 50 (5XL).", store: "Chikirpolo", price: 1495, link: "https://chikirpolo.com/products/lucknowi-chikankari-kurti-cotton-12?variant=51746423210283", image: "https://cdn.shopify.com/s/files/1/0713/5445/0219/files/FLWRPRPL.jpg?v=1768827934&width=600" },
  { name: "Flower Lucknowi Chikankari Kurti", note: "Green cotton. Size 50 (5XL).", store: "Chikirpolo", price: 1495, link: "https://chikirpolo.com/products/lucknowi-chikankari-kurti-cotton-12?variant=51746420916523", image: "https://cdn.shopify.com/s/files/1/0713/5445/0219/files/FLWRGREEN.jpg?v=1768832145&width=600" },
  { name: "Adya Chikankari Dyed Short Kurti", note: "Wine. Size 3XL.", store: "Poshak Chikan Studio", price: 999, link: "https://poshakchikanstudio.com/products/adya-chikankari-dyed-short-kurti?variant=49803580637498", image: "https://cdn.shopify.com/s/files/1/0712/2141/2154/files/adya-chikankari-dyed-short-kurti-wine.jpg?v=1775761077&width=600" },
];

const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const tilts = [-2.5, 1.8, -1.2, 2.6, -1.9, 1.1];

document.querySelector(".bunting").innerHTML = "<span></span>".repeat(60);

function rupees(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function makeTag(item, i) {
  const li = document.createElement("li");
  li.style.setProperty("--tilt", tilts[i % tilts.length] + "deg");

  const a = document.createElement("a");
  a.className = "tag";
  a.href = item.link;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.setAttribute("aria-label", `${item.name}, ${item.store}, opens in a new tab`);

  if (item.image) {
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = "";
    a.appendChild(img);
  }

  const store = document.createElement("span");
  store.className = "store";
  store.textContent = item.store;

  const title = document.createElement("h2");
  title.textContent = item.name;

  const note = document.createElement("p");
  note.textContent = item.note || "";

  const foot = document.createElement("div");
  foot.className = "foot";
  foot.innerHTML = '<span class="price"></span><span class="go">View on site →</span>';
  foot.querySelector(".price").textContent = item.price ? rupees(item.price) : "";

  a.append(store, title, note, foot);
  li.appendChild(a);
  return li;
}

const priceSelect = document.getElementById("price");
const shopSelect = document.getElementById("shop");
const sortSelect = document.getElementById("sort");
const count = document.getElementById("count");
const empty = document.getElementById("empty");

// Fill the shop dropdown from the shops used in the list
[...new Set(WISHLIST.map(item => item.store))].sort().forEach(store => {
  shopSelect.add(new Option(store, store));
});

function render() {
  const [min, max] = priceSelect.value.split("-").map(Number);
  const shop = shopSelect.value;

  const items = WISHLIST.filter(item =>
    (shop === "All" || item.store === shop) &&
    item.price >= min && item.price < max
  );
  if (sortSelect.value === "low") items.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "high") items.sort((a, b) => b.price - a.price);

  grid.innerHTML = "";
  items.forEach((item, i) => grid.appendChild(makeTag(item, i)));

  count.textContent = `Showing ${items.length} of ${WISHLIST.length}`;
  empty.hidden = items.length > 0;
}

filters.addEventListener("change", render);
// "Clear filters" resets the dropdowns; wait for the reset to finish before redrawing
filters.addEventListener("reset", () => setTimeout(render));

render();

// Countdown to the next 2 December (month is 0-based, so 11 = December)
const BIRTHDAY_MONTH = 11;
const BIRTHDAY_DAY = 2;
const countdownLabel = document.getElementById("countdown-label");
const countdownUnits = document.getElementById("countdown-units");
const pad = n => String(n).padStart(2, "0");

function updateCountdown() {
  const now = new Date();
  const isBirthday = now.getMonth() === BIRTHDAY_MONTH && now.getDate() === BIRTHDAY_DAY;
  if (isBirthday) {
    countdownLabel.textContent = "It's my birthday today! 🎂";
    countdownUnits.hidden = true;
    return;
  }

  let next = new Date(now.getFullYear(), BIRTHDAY_MONTH, BIRTHDAY_DAY);
  if (next < now) next = new Date(now.getFullYear() + 1, BIRTHDAY_MONTH, BIRTHDAY_DAY);

  const secs = Math.floor((next - now) / 1000);
  countdownLabel.textContent = "Countdown to my birthday";
  countdownUnits.hidden = false;
  document.getElementById("cd-days").textContent = Math.floor(secs / 86400);
  document.getElementById("cd-hours").textContent = pad(Math.floor(secs / 3600) % 24);
  document.getElementById("cd-minutes").textContent = pad(Math.floor(secs / 60) % 60);
  document.getElementById("cd-seconds").textContent = pad(secs % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Show the welcome notes every time the page opens
document.getElementById("welcome").showModal();
