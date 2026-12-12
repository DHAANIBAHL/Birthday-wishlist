// ✏️ EDIT THIS LIST: one entry per product.
//   name  - product name shown on the tag
//   note  - optional short note ("any colour", "size M")
//   store - shop name shown on the tag (also used for the Shop filter)
//   price - in rupees, just the number
//   link  - the product page URL (copy it from the shop's address bar)
//   image - optional: put a photo in the images folder and write "images/filename.jpg"
const WISHLIST = [
  { name: "Maybelline Lifter Glaze Oil Balm", note: "Acai Glaze. 2.8g.", store: "Nykaa", price: 649, link: "https://www.nykaa.com/maybelline-new-york-lifter-glaze-oil-balm/p/30408690?skuId=30408685", image: "images/maybelline-lifter-glaze.jpg" },
  { name: "Hania Lucknowi Chikankari Kurti", note: "Green cotton. Size 48 (4XL).", store: "Chikirpolo", price: 1795, link: "https://chikirpolo.com/products/lucknow-chikankari-kurti-cotton?variant=51502516666667", image: "https://cdn.shopify.com/s/files/1/0713/5445/0219/files/GRNPPN.jpg?v=1783399599&width=600" },
  { name: "Flower Lucknowi Chikankari Kurti", note: "Purple cotton. Size 48 (4XL).", store: "Chikirpolo", price: 1695, link: "https://chikirpolo.com/products/lucknowi-chikankari-kurti-cotton-12?variant=51746423177515", image: "https://cdn.shopify.com/s/files/1/0713/5445/0219/files/FLWRPRPL.jpg?v=1768827934&width=600" },
  { name: "Flower Lucknowi Chikankari Kurti", note: "Green cotton. Size 48 (4XL).", store: "Chikirpolo", price: 1695, link: "https://chikirpolo.com/products/lucknowi-chikankari-kurti-cotton-12?variant=51746420883755", image: "https://cdn.shopify.com/s/files/1/0713/5445/0219/files/FLWRGREEN.jpg?v=1768832145&width=600" },
  { name: "Moksha Rayon Chikankari Straight Kurta", note: "Mauve. Size 4XL.", store: "Poshak Chikan Studio", price: 1299, link: "https://poshakchikanstudio.com/products/moksha-rayon-chikankari-straight-kurta?variant=53858686140730", image: "https://poshakchikanstudio.com/cdn/shop/files/mauve_Aug_29_2026_at_01_28_39_PM_2.png?v=1787990906&width=600" },
  { name: "Maroon Cotton Chikankari Short Kurti", note: "Hand-embroidered. Size 4XL (48).", store: "Hayat's Lucknowi", price: 1199, link: "https://hayatslucknowi.com/products/maroon-cotton-chikankari-short-kurti?variant=67820399034479", image: "https://hayatslucknowi.com/cdn/shop/files/pomelli_photoshoot_image_9_16_1018_3.webp?v=1792303280&width=600" },
  { name: "Gul Mauve Pink Chanderi Chikankari Kurti", note: "Plus size. Size 4XL (48).", store: "Empress Chikankari", price: 1599, link: "https://empresschikankari.com/products/gul-mauve-pink-chanderi-plus-size-chikankari-kurti?variant=49142486335678", image: "https://empresschikankari.com/cdn/shop/files/GulMauvePinkChanderiPlusSizeChikankariKurti_1.webp?v=1790259936&width=600" },
  { name: "Colors Queen Moon Star Glitter Eyeshadow Palette", note: "Shade 02. 6 shimmery glitter colours.", store: "Amazon", price: 261, link: "https://www.amazon.in/dp/B09TB1BL12", image: "https://m.media-amazon.com/images/I/81IZtzN+GtL._SL1500_.jpg" },
  { name: "Select Cushion Mousse Eyeshadow", note: "Shade 05 – Illuminating Gold.", store: "Swiss Beauty", price: 384, link: "https://swissbeauty.in/products/cushion-mousse-eyeshadow?variant=50307454730555", image: "https://swissbeauty.in/cdn/shop/files/05_Illuminating_Gold_1.jpg?v=1796893985&width=600" },
  { name: "Select Cushion Mousse Eyeshadow", note: "Shade 02 – Solar Flare.", store: "Swiss Beauty", price: 384, link: "https://swissbeauty.in/products/cushion-mousse-eyeshadow?variant=50307454632251", image: "https://swissbeauty.in/cdn/shop/files/02_Solar_Flare_1.jpg?v=1796893984&width=600" },
  { name: "Select Cushion Mousse Eyeshadow", note: "Shade 01 – Star Gazer.", store: "Swiss Beauty", price: 384, link: "https://swissbeauty.in/products/cushion-mousse-eyeshadow?variant=50307454599483", image: "https://swissbeauty.in/cdn/shop/files/01_Star_Gazer-2_1.jpg?v=1796893984&width=600" },
  { name: "Colors Queen Gloss Stick", note: "Shade 03 – Cocoa. Hydrating, high shine, 3.6g.", store: "Amazon", price: 349, link: "https://www.amazon.in/dp/B0FRRTRJHC", image: "https://m.media-amazon.com/images/I/51lwMhyHAGL._SL1080_.jpg" },
  { name: "FAE Beauty Mirror Glaze Glassy Highlighter Balm", note: "Shade Lunar. Dewy high-shine stick, 7.5g.", store: "Myntra", price: 553, link: "https://www.myntra.com/highlighter/fae+beauty/fae-beauty-mirror-glaze-glassy-highlighter-balm-dewy-high-shine-illuminator-stick---lunar/39370106/buy", image: "https://assets.myntassets.com/h_800,q_80,w_600/v1/assets/images/2026/JANUARY/14/MEHzI7k2_4bff751c4ec84dd4be08fea8e2c47409.jpg" },
  { name: "Invisible Necklace Chain", note: "Gold tone with a green stone pendant.", store: "Meesho", price: 138, link: "https://www.meesho.com/s/p/fhmbtn", image: "images/meesho-1.jpg" },
  { name: "Green Lotus Kundan Invisible Necklace", note: "Gold plated, adjustable.", store: "Meesho", price: 148, link: "https://www.meesho.com/s/p/djfcr0", image: "images/meesho-2.jpg" },
  { name: "Boho Black Filigree Danglers", note: "Vintage oxidised finish.", store: "Meesho", price: 166, link: "https://www.meesho.com/jhumka-black-polish-for-girl-women/p/gky6z6", image: "images/meesho-7.jpg" },
  { name: "Oxidised Elephant Earrings", note: "Oxidised silver with pearl beads. Set of 2.", store: "Meesho", price: 176, link: "https://www.meesho.com/s/p/99dci8", image: "images/meesho-8.jpg" },
  { name: "Cloud Rain Drop Earrings", note: "Light blue clouds with silver raindrops.", store: "Meesho", price: 157, link: "https://www.meesho.com/s/p/9y5bl4", image: "images/meesho-9.jpg" },
  { name: "Wide Palazzo Pants", note: "Light blue chambray. Size 8XL-50.", store: "Zivakey", price: 1299, link: "https://zivakey.com/products/women-grey-solid-wide-palazzo-pants-wfpb?variant=45745711972421", image: "https://cdn.shopify.com/s/files/1/0760/9011/4117/files/chambray_pants_pocket_detail_1.webp?v=1789327498&width=600" },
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
