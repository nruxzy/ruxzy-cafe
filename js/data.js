const MENU_DATA = [
  // ================= MINUMAN REKOMENDASI (6) =================
  {
    id: "vanilla-latte",
    name: "Vanilla Latte",
    type: "drink",
    category: "Kopi",
    badge: "Rekomendasi",
    isRecommended: true,
    subtitle: "perpaduan kopi & susu lembut.",
    keywords: ["Kopi", "Krimi", "Susu"],
    themeColor: "#B07A37",
    textColor: "#C8A074",
    auraColor: "rgba(176, 122, 55, 0.54)",
    ctaBg: "#CFA77B",
    ctaHover: "#BF9464",
    ctaText: "#1C140E",
    description:
      "Double-shot espresso pilihan berpadu lembut dengan susu segar dingin, sirup vanila Madagaskar, serta whipped cream bertabur kayu manis.",
    ingredients: "Espresso Arabika, Susu Segar, Sirup Vanila",
    prepTime: "3–5 Menit Baru Diseduh",
    rating: "4.9",
    reviewCount: 128,
    price: 34000,
    image: "assets/vanilla-latte.png",
  },
  {
    id: "matcha",
    name: "Matcha Latte",
    type: "drink",
    category: "Matcha",
    badge: "Rekomendasi",
    isRecommended: true,
    subtitle: "matcha autentik yang lembut.",
    keywords: ["Matcha", "Lembut", "Halus"],
    themeColor: "#6B943E",
    textColor: "#759E49",
    auraColor: "rgba(107, 148, 62, 0.50)",
    ctaBg: "#92BC64",
    ctaHover: "#80AA52",
    ctaText: "#141D0B",
    description:
      "Matcha ceremonial Uji Jepang yang dikocok halus, dituang di atas susu segar dingin dan disempurnakan dengan foam matcha lembut.",
    ingredients: "Matcha Uji Jepang, Susu Segar, Foam Matcha",
    prepTime: "3–5 Menit Dikocok Segar",
    rating: "4.9",
    reviewCount: 96,
    price: 36000,
    image: "assets/matcha.png",
  },
  {
    id: "strawberry-matcha",
    name: "Strawberry Matcha",
    type: "drink",
    category: "Matcha",
    badge: "Rekomendasi",
    isRecommended: true,
    subtitle: "lapisan stroberi & matcha segar.",
    keywords: ["Segar", "Berlapis", "Buah"],
    themeColor: "#D6637B",
    textColor: "#D86D83",
    auraColor: "rgba(214, 99, 123, 0.50)",
    ctaBg: "#E991A3",
    ctaHover: "#DB7D91",
    ctaText: "#240D13",
    description:
      "Tiga lapisan harmonis: potongan selai stroberi segar buatan sendiri, susu dingin krimi, dan matcha Jepang premium dengan irisan stroberi.",
    ingredients: "Puree Stroberi Segar, Susu, Matcha Uji",
    prepTime: "4–6 Menit Dirangkai Segar",
    rating: "4.9",
    reviewCount: 114,
    price: 38000,
    image: "assets/strawberry-matcha.png",
  },
  {
    id: "chocolate",
    name: "Signature Chocolate",
    type: "drink",
    category: "Cokelat",
    badge: "Rekomendasi",
    isRecommended: true,
    subtitle: "cokelat Belgia pekat & lembut.",
    keywords: ["Pekat", "Lembut", "Cokelat"],
    themeColor: "#744430",
    textColor: "#8A5640",
    auraColor: "rgba(116, 68, 48, 0.52)",
    ctaBg: "#8B5842",
    ctaHover: "#784935",
    ctaText: "#FFFFFF",
    description:
      "Cokelat hitam Belgia 70% yang dilelehkan bersama susu dingin krimi, saus cokelat fudge, whipped cream, dan serutan cokelat.",
    ingredients: "Kakao Belgia 70%, Susu Segar, Saus Cokelat",
    prepTime: "3–5 Menit Diracik Segar",
    rating: "4.8",
    reviewCount: 84,
    price: 35000,
    image: "assets/chocolate.png",
  },
  {
    id: "lychee-tea",
    name: "Lychee Tea",
    type: "drink",
    category: "Teh",
    badge: "Rekomendasi",
    isRecommended: true,
    subtitle: "teh melati harum dengan leci utuh.",
    keywords: ["Harum", "Segar", "Manis"],
    themeColor: "#CF8838",
    textColor: "#D48E3F",
    auraColor: "rgba(207, 136, 56, 0.50)",
    ctaBg: "#E5AA63",
    ctaHover: "#D6984E",
    ctaText: "#211507",
    description:
      "Teh melati dingin yang harum dipadukan dengan manisnya sari buah leci, lengkap dengan buah leci utuh dan daun mint segar.",
    ingredients: "Teh Melati Seduh Dingin, Leci Utuh, Daun Mint",
    prepTime: "2–3 Menit Disajikan Dingin",
    rating: "4.9",
    reviewCount: 73,
    price: 28000,
    image: "assets/lychee-tea.png",
  },
  {
    id: "cookies-cream",
    name: "Cookies & Cream",
    type: "drink",
    category: "Krimi",
    badge: "Rekomendasi",
    isRecommended: true,
    subtitle: "frappe krimi dengan remah biskuit.",
    keywords: ["Renyah", "Krimi", "Manis"],
    themeColor: "#64606C",
    textColor: "#75707E",
    auraColor: "rgba(100, 96, 108, 0.48)",
    ctaBg: "#7D7886",
    ctaHover: "#6B6674",
    ctaText: "#FFFFFF",
    description:
      "Krim vanila dingin yang diblender lembut bersama remahan biskuit cokelat hitam, saus cokelat, whipped cream, dan kepingan biskuit utuh.",
    ingredients: "Krim Vanila, Remah Biskuit Cokelat, Fudge",
    prepTime: "4–5 Menit Diblender Segar",
    rating: "4.9",
    reviewCount: 109,
    price: 36000,
    image: "assets/cookies-cream.png",
  },

  // ================= MAKANAN REKOMENDASI (1) =================
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    type: "food",
    category: "Makanan",
    badge: "Rekomendasi",
    isRecommended: true,
    subtitle: "pastry mentega renyah berlapis.",
    keywords: ["Renyah", "Mentega", "Hangat"],
    themeColor: "#C98C3F",
    textColor: "#C98F44",
    auraColor: "rgba(201, 140, 63, 0.50)",
    ctaBg: "#DEAA65",
    ctaHover: "#CE9851",
    ctaText: "#211507",
    description:
      "Croissant mentega khas Prancis yang dipanggang setiap pagi hingga keemasan, renyah di luar dan lembut harum di dalam.",
    ingredients: "Mentega Prancis, Tepung Artisan, Garam Laut",
    prepTime: "2 Menit Dihangatkan",
    rating: "4.9",
    reviewCount: 142,
    price: 29000,
    image: "assets/butter-croissant.png",
  },

  // ================= 7 MINUMAN TAMBAHAN (KHUSUS SEMUA MENU) =================
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    type: "drink",
    category: "Kopi",
    badge: "Kopi",
    isRecommended: false,
    subtitle: "lapisan espresso & karamel emas.",
    keywords: ["Karamel", "Halus", "Espresso"],
    themeColor: "#C48036",
    textColor: "#C7863E",
    auraColor: "rgba(196, 128, 54, 0.50)",
    ctaBg: "#DCA05B",
    ctaHover: "#CC8E47",
    ctaText: "#211406",
    description:
      "Susu dingin lembut berpadu double espresso aromatik, saus karamel mentega buatan sendiri, dan busa susu yang halus.",
    ingredients: "Espresso, Susu Segar, Saus Karamel Gurih",
    prepTime: "3–5 Menit Baru Diseduh",
    rating: "4.9",
    reviewCount: 88,
    price: 36000,
    image: "assets/caramel-macchiato.png",
  },
  {
    id: "iced-americano",
    name: "Iced Americano",
    type: "drink",
    category: "Kopi",
    badge: "Kopi",
    isRecommended: false,
    subtitle: "kopi hitam segar berkarakter kuat.",
    keywords: ["Kuat", "Bersih", "Sangrai"],
    themeColor: "#5C3825",
    textColor: "#6E4630",
    auraColor: "rgba(92, 56, 37, 0.48)",
    ctaBg: "#754C36",
    ctaHover: "#613D2A",
    ctaText: "#FFFFFF",
    description:
      "Espresso Arabika pilihan dengan krema keemasan yang dituang di atas air dingin murni dan es batu kristal.",
    ingredients: "Double Espresso Arabika, Air Mineral, Es Batu",
    prepTime: "2–3 Menit Baru Diseduh",
    rating: "4.8",
    reviewCount: 64,
    price: 26000,
    image: "assets/iced-americano.png",
  },
  {
    id: "taro-latte",
    name: "Taro Latte",
    type: "drink",
    category: "Krimi",
    badge: "Krimi",
    isRecommended: false,
    subtitle: "taro ungu lembut dan harum.",
    keywords: ["Gurih", "Krimi", "Lembut"],
    themeColor: "#8D68B3",
    textColor: "#9370B8",
    auraColor: "rgba(141, 104, 179, 0.48)",
    ctaBg: "#AC8DCE",
    ctaHover: "#9B7AC0",
    ctaText: "#FFFFFF",
    description:
      "Pasta taro manis aromatik yang dikocok halus dan dituang di atas susu segar dingin dengan foam ungu lembut di atasnya.",
    ingredients: "Pasta Taro Asli, Susu Segar, Krim Vanila",
    prepTime: "3–4 Menit Diracik Segar",
    rating: "4.8",
    reviewCount: 71,
    price: 34000,
    image: "assets/taro-latte.png",
  },
  {
    id: "red-velvet",
    name: "Red Velvet Latte",
    type: "drink",
    category: "Krimi",
    badge: "Krimi",
    isRecommended: false,
    subtitle: "kakao red velvet krimi & manis.",
    keywords: ["Velvet", "Manis", "Krimi"],
    themeColor: "#B03A52",
    textColor: "#B8445C",
    auraColor: "rgba(176, 58, 82, 0.48)",
    ctaBg: "#C95A70",
    ctaHover: "#B8475E",
    ctaText: "#FFFFFF",
    description:
      "Kakao red velvet pekat yang menyatu dengan susu segar dingin dan disempurnakan dengan foam krim manis.",
    ingredients: "Kakao Red Velvet, Susu Segar, Foam Krim",
    prepTime: "3–4 Menit Diracik Segar",
    rating: "4.8",
    reviewCount: 67,
    price: 35000,
    image: "assets/red-velvet.png",
  },
  {
    id: "thai-tea",
    name: "Thai Tea Latte",
    type: "drink",
    category: "Teh",
    badge: "Teh",
    isRecommended: false,
    subtitle: "teh rempah Thailand autentik.",
    keywords: ["Rempah", "Harum", "Lembut"],
    themeColor: "#CC6C2B",
    textColor: "#D17434",
    auraColor: "rgba(204, 108, 43, 0.48)",
    ctaBg: "#E0884B",
    ctaHover: "#CF7639",
    ctaText: "#FFFFFF",
    description:
      "Teh hitam khas Thailand dengan aroma rempah dan vanila lembut, disajikan bersama susu kental manis dan susu segar dingin.",
    ingredients: "Teh Ceylon Thailand, Susu Kental, Susu Segar",
    prepTime: "3–4 Menit Baru Diseduh",
    rating: "4.9",
    reviewCount: 92,
    price: 30000,
    image: "assets/thai-tea.png",
  },
  {
    id: "blueberry-latte",
    name: "Blueberry Cream Latte",
    type: "drink",
    category: "Krimi",
    badge: "Krimi",
    isRecommended: false,
    subtitle: "krim bluberi dingin yang segar.",
    keywords: ["Beri", "Lembut", "Dingin"],
    themeColor: "#5C72BA",
    textColor: "#657BC2",
    auraColor: "rgba(92, 114, 186, 0.48)",
    ctaBg: "#8195D6",
    ctaHover: "#6F84C9",
    ctaText: "#FFFFFF",
    description:
      "Krim bluberi liar dan bunga telang yang dituang perlahan di atas susu segar dingin untuk rasa lembut yang menyegarkan.",
    ingredients: "Bluberi Liar, Bunga Telang, Susu Segar",
    prepTime: "3–4 Menit Diracik Segar",
    rating: "4.8",
    reviewCount: 53,
    price: 36000,
    image: "assets/blueberry-latte.png",
  },
  {
    id: "strawberry-milk",
    name: "Strawberry Milk",
    type: "drink",
    category: "Krimi",
    badge: "Segar",
    isRecommended: false,
    subtitle: "susu stroberi buah asli segar.",
    keywords: ["Buah", "Manis", "Susu"],
    themeColor: "#DC7189",
    textColor: "#DF7A90",
    auraColor: "rgba(220, 113, 137, 0.50)",
    ctaBg: "#EC95A8",
    ctaHover: "#DE8196",
    ctaText: "#240D13",
    description:
      "Potongan stroberi segar buatan sendiri berlapis susu dingin krimi dengan irisan stroberi matang di bibir gelas.",
    ingredients: "Selai Stroberi Asli, Susu Segar, Krim Beri",
    prepTime: "3–4 Menit Dirangkai Segar",
    rating: "4.9",
    reviewCount: 81,
    price: 33000,
    image: "assets/strawberry-milk.png",
  },

  // ================= 4 MAKANAN TAMBAHAN (KHUSUS SEMUA MENU) =================
  {
    id: "basque-cheesecake",
    name: "Burnt Basque Cheesecake",
    type: "food",
    category: "Makanan",
    badge: "Pastry",
    isRecommended: false,
    subtitle: "cheesecake lembut berkerak karamel.",
    keywords: ["Krimi", "Karamel", "Lembut"],
    themeColor: "#C48B48",
    textColor: "#C99251",
    auraColor: "rgba(196, 139, 72, 0.48)",
    ctaBg: "#DBA565",
    ctaHover: "#CB9352",
    ctaText: "#211507",
    description:
      "Cheesecake ala San Sebastián dengan lapisan atas karamel panggang yang harum dan bagian tengah super lembut lumer di mulut.",
    ingredients: "Krim Keju, Krim Kental, Vanila Madagaskar",
    prepTime: "Siap Saji Dingin",
    rating: "4.9",
    reviewCount: 118,
    price: 42000,
    image: "assets/basque-cheesecake.png",
  },
  {
    id: "fudgy-brownie",
    name: "Fudgy Brownie",
    type: "food",
    category: "Makanan",
    badge: "Bakery",
    isRecommended: false,
    subtitle: "brownies cokelat pekat & legit.",
    keywords: ["Legit", "Pekat", "Cokelat"],
    themeColor: "#633728",
    textColor: "#784635",
    auraColor: "rgba(99, 55, 40, 0.50)",
    ctaBg: "#7D4C3B",
    ctaHover: "#6A3D2E",
    ctaText: "#FFFFFF",
    description:
      "Brownies cokelat hitam yang padat dan legit dengan permukaan renyah mengilap, siraman cokelat Belgia, serta taburan garam laut.",
    ingredients: "Cokelat Hitam 70%, Mentega, Garam Laut",
    prepTime: "2 Menit Dihangatkan",
    rating: "4.9",
    reviewCount: 95,
    price: 32000,
    image: "assets/fudgy-brownie.png",
  },
  {
    id: "tiramisu-cake",
    name: "Classic Tiramisu",
    type: "food",
    category: "Makanan",
    badge: "Dessert",
    isRecommended: false,
    subtitle: "tiramisu espresso & mascarpone.",
    keywords: ["Espresso", "Krimi", "Lembut"],
    themeColor: "#946543",
    textColor: "#9E704D",
    auraColor: "rgba(148, 101, 67, 0.48)",
    ctaBg: "#B38460",
    ctaHover: "#A1734F",
    ctaText: "#FFFFFF",
    description:
      "Biskuit ladyfinger Italia yang direndam espresso khas Ruxzy, berlapis krim mascarpone lembut dan taburan bubuk kakao.",
    ingredients: "Keju Mascarpone, Ladyfinger Espresso, Kakao",
    prepTime: "Siap Saji Dingin",
    rating: "4.9",
    reviewCount: 103,
    price: 44000,
    image: "assets/tiramisu-cake.png",
  },
  {
    id: "pain-au-chocolat",
    name: "Pain au Chocolat",
    type: "food",
    category: "Makanan",
    badge: "Pastry",
    isRecommended: false,
    subtitle: "pastry renyah isi cokelat leleh.",
    keywords: ["Renyah", "Cokelat", "Hangat"],
    themeColor: "#B3733E",
    textColor: "#BC7D47",
    auraColor: "rgba(179, 115, 62, 0.48)",
    ctaBg: "#CF915B",
    ctaHover: "#BE7F49",
    ctaText: "#211407",
    description:
      "Pastry puff berlapis keemasan yang renyah berisi batang cokelat hitam Prancis yang meleleh — pasangan pas untuk semua kopi.",
    ingredients: "Pastry Mentega Prancis, Batang Cokelat Hitam",
    prepTime: "2 Menit Dihangatkan",
    rating: "4.8",
    reviewCount: 77,
    price: 31000,
    image: "assets/pain-au-chocolat.png",
  },
];

const RECOMMENDED_ITEMS = MENU_DATA.filter((item) => item.isRecommended);

const CUP_SIZES = [
  { id: "M", label: "Reguler (M)", shortLabel: "M", extraPrice: 0 },
  { id: "L", label: "Besar (L)", shortLabel: "L", extraPrice: 4000 },
  { id: "XL", label: "Jumbo (XL)", shortLabel: "XL", extraPrice: 8000 },
];

const FOOD_PORTIONS = [
  { id: "1 Buah", label: "Satuan (1 Buah)", shortLabel: "1 Buah", extraPrice: 0 },
  { id: "2 Buah", label: "Berdua (2 Buah)", shortLabel: "2 Buah", extraPrice: 26000 },
  { id: "4 Buah", label: "Kotak (4 Buah)", shortLabel: "4 Buah", extraPrice: 74000 },
];

function getSizeOptionsForItem(item) {
  return item && item.type === "food" ? FOOD_PORTIONS : CUP_SIZES;
}

function getDefaultSizeForItem(item) {
  return item && item.type === "food" ? "1 Buah" : "M";
}

function getDefaultNoteForItem(item) {
  return item && item.type === "food" ? "Disajikan Hangat" : "Normal";
}

function formatRupiah(amount) {
  return "Rp " + Number(amount || 0).toLocaleString("id-ID");
}

function getSizeObj(item, sizeId) {
  const list = getSizeOptionsForItem(item);
  return list.find((s) => s.id === sizeId) || list[0];
}

function getUnitItemPrice(item, sizeId = null) {
  if (!item) return 0;
  const sizeObj = getSizeObj(item, sizeId || getDefaultSizeForItem(item));
  return item.price + (sizeObj.extraPrice || 0);
}

function applyItemTheme(item) {
  if (!item) return;
  const root = document.documentElement;
  root.style.setProperty("--drink-theme", item.themeColor);
  root.style.setProperty("--drink-text", item.textColor || item.themeColor);
  root.style.setProperty("--drink-aura", item.auraColor || "rgba(176, 122, 55, 0.54)");
  root.style.setProperty("--drink-cta", item.ctaBg);
  root.style.setProperty("--drink-cta-hover", item.ctaHover);
  root.style.setProperty("--drink-cta-text", item.ctaText);
}

function getCart() {
  try {
    const raw = localStorage.getItem("ruxzy_cafe_cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem("ruxzy_cafe_cart", JSON.stringify(items));
  } catch {}
  updateHeaderBadges();
}

function addItemToCart(itemId, size = null, note = null) {
  const item = MENU_DATA.find((d) => d.id === itemId);
  if (!item) return;

  const chosenSize = size || getDefaultSizeForItem(item);
  const chosenNote = note || getDefaultNoteForItem(item);
  const cart = getCart();
  const existing = cart.find(
    (entry) =>
      entry.id === itemId &&
      entry.size === chosenSize &&
      (entry.note || getDefaultNoteForItem(item)) === chosenNote
  );

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: itemId,
      size: chosenSize,
      note: chosenNote,
      qty: 1,
    });
  }

  saveCart(cart);
  showToast(`${item.name} (${chosenSize} • ${chosenNote}) masuk ke Keranjang`);
}

function updateHeaderBadges() {
  const cartBadge = document.getElementById("cart-count");
  if (cartBadge) {
    const totalQty = getCart().reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalQty;
  }
}

function handleNavbarScrollBlur() {
  const navbar = document.querySelector(".app-shell.is-subpage .navbar");
  if (!navbar) return;
  navbar.classList.toggle("is-scrolled", window.scrollY > 10);
}

function renderItemImage(src, item) {
  return `
    <img
      src="${src}"
      alt="${item.name}"
      loading="eager"
      draggable="false"
    />
  `;
}

let toastTimer;
function showToast(message) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

window.addEventListener("scroll", handleNavbarScrollBlur, { passive: true });
document.addEventListener("DOMContentLoaded", () => {
  updateHeaderBadges();
  handleNavbarScrollBlur();
});
