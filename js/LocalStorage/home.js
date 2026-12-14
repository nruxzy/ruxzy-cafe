let activeIndex = 0;
let isDetailOpen = false;
let currentAngle = 0;
let selectedSize = "M";
let selectedNote = "Normal";
let pointerStartX = 0;
let isDragging = false;
let wheelLock = false;

const appShellEl = document.getElementById("app-shell");
const stageEl = document.getElementById("hero-stage");
const trackEl = document.getElementById("carousel-track");
const sideKeywordsEl = document.getElementById("side-keywords");
const auraEl = document.getElementById("color-aura");
const titleEl = document.getElementById("product-title");
const categoryEl = document.getElementById("product-category");
const subtitleEl = document.getElementById("product-subtitle");
const metaEl = document.getElementById("product-meta");
const dockEl = document.getElementById("brand-dock");
const addToCartBtn = document.getElementById("add-to-cart-btn");

const detailPanelEl = document.getElementById("detail-panel");
const closeDetailBtn = document.getElementById("close-detail-btn");
const detailPriceEl = document.getElementById("detail-price");
const detailItemTitleEl = document.getElementById("detail-item-title");
const detailItemCatEl = document.getElementById("detail-item-cat");
const detailSizeTitleEl = document.getElementById("detail-size-title");
const detailSizeGuideEl = document.getElementById("detail-size-guide");
const detailSizeListEl = document.getElementById("detail-size-list");
const detailNoteTitleEl = document.getElementById("detail-note-title");
const detailNoteLabelEl = document.getElementById("detail-note-label");
const detailNoteListEl = document.getElementById("detail-note-list");
const detailAddCartBtn = document.getElementById("detail-add-cart-btn");
const detailDescEl = document.getElementById("detail-desc");
const detailIngredientsEl = document.getElementById("detail-ingredients");
const detailPrepEl = document.getElementById("detail-prep");
const detailReviewsEl = document.getElementById("detail-reviews");
const detailRatingEl = document.getElementById("detail-rating");
const anglePills = document.querySelectorAll(".angle-pill");

const DRINK_SIZE_GUIDES = {
  M: "Reguler • 12 oz",
  L: "Besar • 16 oz (+Rp 4.000)",
  XL: "Jumbo • 20 oz (+Rp 8.000)",
};

const FOOD_PORTION_GUIDES = {
  "1 Buah": "Porsi Satuan",
  "2 Buah": "Porsi Berdua (+Rp 26.000)",
  "4 Buah": "Kotak Pastry (+Rp 74.000)",
};

const DRINK_NOTES = [
  { label: "Kurang", value: "Kurang Manis" },
  { label: "Normal", value: "Normal" },
  { label: "Ekstra", value: "Ekstra Manis" },
];

const FOOD_NOTES = [
  { label: "Hangat", value: "Disajikan Hangat" },
  { label: "Normal", value: "Suhu Ruang" },
  { label: "Kotak", value: "Kotak Bawa Pulang" },
];

const params = new URLSearchParams(window.location.search);
const requestedId = params.get("item") || params.get("drink");
if (requestedId) {
  const foundIdx = RECOMMENDED_ITEMS.findIndex((item) => item.id === requestedId);
  if (foundIdx !== -1) {
    activeIndex = foundIdx;
  }
}

function preloadImages() {
  RECOMMENDED_ITEMS.forEach((item) => {
    const img = new Image();
    img.src = item.image;
  });
}

function buildDock() {
  dockEl.innerHTML = RECOMMENDED_ITEMS.map(
    (item, idx) => `
      <button
        type="button"
        class="dock-item ${idx === activeIndex ? "active" : ""}"
        data-index="${idx}"
        aria-label="${item.name}"
        title="${item.name}"
      >
        <img src="${item.image}" alt="${item.name}" />
        <span class="dock-dot" style="background-color: ${item.themeColor};"></span>
      </button>
    `
  ).join("");

  dockEl.querySelectorAll(".dock-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      if (isDetailOpen) closeDetailMode();
      goToSlide(idx);
    });
  });
}

function buildSlides() {
  trackEl.innerHTML = "";

  RECOMMENDED_ITEMS.forEach((item, index) => {
    const slide = document.createElement("div");
    slide.className = `drink-slide ${item.type === "food" ? "is-food" : ""}`;
    slide.dataset.index = index;
    slide.innerHTML = `
      <div class="drink-visual-wrap">
        <div class="drink-glass-frame">
          ${renderItemImage(item.image, item)}
        </div>
      </div>
    `;

    slide.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isDragging) return;

      if (index !== activeIndex) {
        if (isDetailOpen) closeDetailMode();
        goToSlide(index);
      } else if (!isDetailOpen) {
        openDetailMode();
      }
    });

    trackEl.appendChild(slide);
  });

  updateCarouselState(false);
}

function openDetailMode() {
  isDetailOpen = true;
  currentAngle = 0;
  const currentItem = RECOMMENDED_ITEMS[activeIndex];
  selectedSize = getDefaultSizeForItem(currentItem);
  selectedNote = getDefaultNoteForItem(currentItem);
  appShellEl.classList.add("is-detail-open");
  stageEl.classList.add("is-detail-mode");
  populateDetailPanel(currentItem);
  setItemAngle(0);
}

function closeDetailMode() {
  isDetailOpen = false;
  currentAngle = 0;
  appShellEl.classList.remove("is-detail-open");
  stageEl.classList.remove("is-detail-mode");
  setItemAngle(0);
}

function setItemAngle(angleIndex) {
  currentAngle = angleIndex;
  const slides = document.querySelectorAll(".drink-slide");

  slides.forEach((slide, idx) => {
    slide.classList.remove("angle-0", "angle-1", "angle-2");
    if (idx === activeIndex) {
      slide.classList.add(`angle-${angleIndex}`);
    }
  });

  anglePills.forEach((pill) => {
    pill.classList.toggle("active", Number(pill.dataset.angle) === angleIndex);
  });
}

function updateDetailPrice(item) {
  const unitPrice = getUnitItemPrice(item, selectedSize);
  detailPriceEl.textContent = formatRupiah(unitPrice);
}

function populateDetailPanel(item) {
  const isFood = item.type === "food";
  const sizes = getSizeOptionsForItem(item);
  const notes = isFood ? FOOD_NOTES : DRINK_NOTES;
  const guides = isFood ? FOOD_PORTION_GUIDES : DRINK_SIZE_GUIDES;

  detailItemTitleEl.textContent = item.name;
  detailItemCatEl.textContent = item.category;
  detailSizeTitleEl.textContent = isFood ? "Porsi" : "Ukuran Gelas";
  detailSizeGuideEl.textContent = guides[selectedSize] || "";
  detailNoteTitleEl.textContent = isFood ? "Penyajian" : "Tingkat Manis";
  detailNoteLabelEl.textContent = selectedNote;

  detailSizeListEl.innerHTML = sizes
    .map(
      (sz) => `
      <button type="button" class="size-pill ${sz.id === selectedSize ? "active" : ""}" data-size="${sz.id}">
        ${sz.shortLabel}
      </button>
    `
    )
    .join("");

  detailNoteListEl.innerHTML = notes
    .map(
      (n) => `
      <button type="button" class="size-pill ${n.value === selectedNote ? "active" : ""}" data-note="${n.value}">
        ${n.label}
      </button>
    `
    )
    .join("");

  updateDetailPrice(item);
  detailDescEl.textContent = item.description;
  detailIngredientsEl.textContent = item.ingredients;
  detailPrepEl.textContent = item.prepTime;
  detailReviewsEl.textContent = item.reviewCount;
  detailRatingEl.textContent = item.rating;
}

function applyActiveAtmosphere() {
  const currentItem = RECOMMENDED_ITEMS[activeIndex];
  applyItemTheme(currentItem);

  if (sideKeywordsEl) {
    sideKeywordsEl.style.color = currentItem.textColor || currentItem.themeColor;
  }

  if (auraEl) {
    auraEl.style.background = `radial-gradient(circle, ${currentItem.auraColor} 0%, rgba(255, 255, 255, 0) 70%)`;
  }
}

function renderSideKeywords(item) {
  if (!sideKeywordsEl) return;
  sideKeywordsEl.innerHTML = item.keywords.map((word) => `<span>${word}</span>`).join("");
  sideKeywordsEl.style.color = item.textColor || item.themeColor;
}

detailSizeListEl.addEventListener("click", (e) => {
  const pill = e.target.closest(".size-pill");
  if (!pill) return;

  const currentItem = RECOMMENDED_ITEMS[activeIndex];
  selectedSize = pill.dataset.size;
  const guides = currentItem.type === "food" ? FOOD_PORTION_GUIDES : DRINK_SIZE_GUIDES;
  detailSizeGuideEl.textContent = guides[selectedSize] || "";
  detailSizeListEl.querySelectorAll(".size-pill").forEach((el) => {
    el.classList.toggle("active", el === pill);
  });
  updateDetailPrice(currentItem);
});

detailNoteListEl.addEventListener("click", (e) => {
  const pill = e.target.closest(".size-pill");
  if (!pill) return;

  selectedNote = pill.dataset.note;
  detailNoteLabelEl.textContent = selectedNote;
  detailNoteListEl.querySelectorAll(".size-pill").forEach((el) => {
    el.classList.toggle("active", el === pill);
  });
});

anglePills.forEach((pill) => {
  pill.addEventListener("click", (e) => {
    e.stopPropagation();
    setItemAngle(Number(pill.dataset.angle));
  });
});

window.addEventListener(
  "wheel",
  (e) => {
    // Allow natural scroll inside detail panel if it overflows on short screens
    if (isDetailOpen && detailPanelEl && detailPanelEl.contains(e.target)) {
      if (detailPanelEl.scrollHeight > detailPanelEl.clientHeight) {
        return;
      }
    }

    e.preventDefault();
    if (wheelLock || Math.abs(e.deltaY) < 4) return;

    wheelLock = true;
    setTimeout(() => {
      wheelLock = false;
    }, 450);

    if (e.deltaY > 0) {
      if (!isDetailOpen) {
        openDetailMode();
      } else if (currentAngle < 2) {
        setItemAngle(currentAngle + 1);
      }
    } else if (isDetailOpen) {
      if (currentAngle > 0) {
        setItemAngle(currentAngle - 1);
      } else {
        closeDetailMode();
      }
    }
  },
  { passive: false }
);

// Prevent drag handler from swallowing clicks on the back button
closeDetailBtn.addEventListener("pointerdown", (e) => {
  e.stopPropagation();
});

closeDetailBtn.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  closeDetailMode();
});

// Clicking empty stage background in detail mode also closes cleanly
stageEl.addEventListener("click", (e) => {
  if (!isDetailOpen) return;
  if (
    detailPanelEl.contains(e.target) ||
    e.target.closest(".angle-switcher") ||
    e.target.closest(".drink-slide.is-active")
  ) {
    return;
  }
  closeDetailMode();
});

function updateCarouselState(animateText = true) {
  const slides = document.querySelectorAll(".drink-slide");

  slides.forEach((slide, index) => {
    slide.classList.remove(
      "is-active",
      "is-prev",
      "is-next",
      "is-hidden-left",
      "is-hidden-right"
    );

    if (index === activeIndex) {
      slide.classList.add("is-active");
    } else if (index === activeIndex - 1) {
      slide.classList.add("is-prev");
    } else if (index === activeIndex + 1) {
      slide.classList.add("is-next");
    } else if (index < activeIndex - 1) {
      slide.classList.add("is-hidden-left");
    } else {
      slide.classList.add("is-hidden-right");
    }
  });

  dockEl.querySelectorAll(".dock-item").forEach((btn, index) => {
    btn.classList.toggle("active", index === activeIndex);
  });

  const currentItem = RECOMMENDED_ITEMS[activeIndex];
  selectedSize = getDefaultSizeForItem(currentItem);
  selectedNote = getDefaultNoteForItem(currentItem);
  applyActiveAtmosphere();

  if (animateText) {
    metaEl.classList.add("is-updating");
    if (sideKeywordsEl) sideKeywordsEl.classList.add("is-updating");

    setTimeout(() => {
      titleEl.textContent = currentItem.name;
      categoryEl.textContent = currentItem.type === "food" ? "Makanan • Rekomendasi" : "Rekomendasi";
      subtitleEl.textContent = currentItem.subtitle;
      renderSideKeywords(currentItem);
      metaEl.classList.remove("is-updating");
      if (sideKeywordsEl) sideKeywordsEl.classList.remove("is-updating");
    }, 180);
  } else {
    titleEl.textContent = currentItem.name;
    categoryEl.textContent = currentItem.type === "food" ? "Makanan • Rekomendasi" : "Rekomendasi";
    subtitleEl.textContent = currentItem.subtitle;
    renderSideKeywords(currentItem);
  }
}

function goToSlide(targetIndex) {
  if (targetIndex < 0 || targetIndex >= RECOMMENDED_ITEMS.length) return;
  activeIndex = targetIndex;
  updateCarouselState(true);
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isDetailOpen) {
    closeDetailMode();
  } else if (!isDetailOpen && e.key === "ArrowRight") {
    goToSlide(activeIndex + 1);
  } else if (!isDetailOpen && e.key === "ArrowLeft") {
    goToSlide(activeIndex - 1);
  }
});

stageEl.addEventListener("pointerdown", (e) => {
  if (isDetailOpen) return;
  pointerStartX = e.clientX;
  isDragging = false;
});

stageEl.addEventListener("pointermove", (e) => {
  if (isDetailOpen) return;
  if (Math.abs(e.clientX - pointerStartX) > 8) {
    isDragging = true;
  }
});

stageEl.addEventListener("pointerup", (e) => {
  if (isDetailOpen) return;
  const deltaX = e.clientX - pointerStartX;
  if (deltaX < -45) {
    goToSlide(activeIndex + 1);
  } else if (deltaX > 45) {
    goToSlide(activeIndex - 1);
  }
});

function handleAddCurrentToCart() {
  const item = RECOMMENDED_ITEMS[activeIndex];
  addItemToCart(item.id, selectedSize, selectedNote);
}

addToCartBtn.addEventListener("click", handleAddCurrentToCart);
detailAddCartBtn.addEventListener("click", handleAddCurrentToCart);

preloadImages();
buildDock();
buildSlides();
