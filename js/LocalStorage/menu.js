const menuGridEl = document.getElementById("menu-grid");
const filterBarEl = document.getElementById("menu-filter-bar");

const modalBackdropEl = document.getElementById("menu-modal-backdrop");
const modalCardEl = document.getElementById("menu-modal-card");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalVisualEl = document.getElementById("modal-visual");
const modalTitleEl = document.getElementById("modal-title");
const modalCatEl = document.getElementById("modal-cat");
const modalPriceEl = document.getElementById("modal-price");
const modalDescEl = document.getElementById("modal-desc");
const modalSizeLabelEl = document.getElementById("modal-size-label");
const modalSizePillsEl = document.getElementById("modal-size-pills");
const modalNoteLabelEl = document.getElementById("modal-note-label");
const modalNotePillsEl = document.getElementById("modal-note-pills");
const modalIngredientsEl = document.getElementById("modal-ingredients");
const modalPrepEl = document.getElementById("modal-prep");
const modalAddBtn = document.getElementById("modal-add-btn");

let activeFilter = "Semua";
let modalItem = null;
let modalSize = "M";
let modalNote = "Normal";

const MODAL_DRINK_NOTES = [
  { label: "Kurang", value: "Kurang Manis" },
  { label: "Normal", value: "Normal" },
  { label: "Ekstra", value: "Ekstra Manis" },
];

const MODAL_FOOD_NOTES = [
  { label: "Hangat", value: "Disajikan Hangat" },
  { label: "Normal", value: "Suhu Ruang" },
  { label: "Kotak", value: "Kotak Bawa Pulang" },
];

function getFilteredItems() {
  if (activeFilter === "Semua") return MENU_DATA;
  if (activeFilter === "Minuman") return MENU_DATA.filter((d) => d.type === "drink");
  if (activeFilter === "Makanan") return MENU_DATA.filter((d) => d.type === "food");
  return MENU_DATA.filter((d) => d.category === activeFilter);
}

function renderMenuGrid() {
  updateHeaderBadges();

  const filtered = getFilteredItems();
  menuGridEl.innerHTML = "";

  filtered.forEach((item) => {
    const isFood = item.type === "food";
    const sizeList = getSizeOptionsForItem(item);
    const defaultSize = getDefaultSizeForItem(item);
    const selectId = `menu-size-${item.id}`;

    const card = document.createElement("article");
    card.className = "menu-card";
    card.dataset.itemId = item.id;
    card.style.setProperty("--card-accent", item.themeColor);
    card.style.setProperty("--card-aura", item.auraColor);
    card.style.setProperty("--card-cta-bg", item.ctaBg);
    card.style.setProperty("--card-cta-text", item.ctaText);
    card.style.setProperty("--card-chip-bg", `${item.themeColor}1A`);

    card.innerHTML = `
      <span class="menu-card-badge ${item.isRecommended ? "is-recommended" : ""}">
        ${item.isRecommended ? "★ Rekomendasi" : item.badge || item.category}
      </span>

      <div>
        <button
          type="button"
          class="menu-thumb ${isFood ? "is-food" : ""}"
          data-action="open-detail"
          data-id="${item.id}"
          title="Lihat detail ${item.name}"
        >
          ${renderItemImage(item.image, item)}
        </button>

        <div class="menu-meta-top">
          <h2 class="menu-drink-name">${item.name}</h2>
          <span class="menu-drink-price" id="price-${item.id}">${formatRupiah(item.price)}</span>
        </div>

        <p class="menu-drink-sub">${item.subtitle}</p>

        <div class="menu-keyword-row">
          ${item.keywords.map((kw) => `<span class="menu-keyword-chip">${kw}</span>`).join("")}
        </div>
      </div>

      <div class="menu-card-actions">
        <select class="size-select" id="${selectId}" data-id="${item.id}" aria-label="Pilih ukuran atau porsi">
          ${sizeList
            .map(
              (sz) =>
                `<option value="${sz.id}" ${sz.id === defaultSize ? "selected" : ""}>${sz.shortLabel}${sz.extraPrice ? " (+" + sz.extraPrice / 1000 + "rb)" : ""}</option>`
            )
            .join("")}
        </select>

        <button type="button" class="menu-add-btn" data-action="add-cart" data-id="${item.id}">
          <span>tambah</span>
          <svg width="17" height="15" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.9">
            <path d="M1.5 2h4.2l3.1 13.2h12.8l2.6-9.4H7.2" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="10.5" cy="19.5" r="1.8" fill="currentColor" stroke="none" />
            <circle cx="20" cy="19.5" r="1.8" fill="currentColor" stroke="none" />
          </svg>
        </button>
      </div>
    `;

    card.addEventListener("mouseenter", () => {
      applyItemTheme(item);
    });

    menuGridEl.appendChild(card);
  });
}

function openQuickModal(item) {
  modalItem = item;
  modalSize = getDefaultSizeForItem(item);
  modalNote = getDefaultNoteForItem(item);
  applyItemTheme(item);

  const isFood = item.type === "food";
  const sizes = getSizeOptionsForItem(item);
  const notes = isFood ? MODAL_FOOD_NOTES : MODAL_DRINK_NOTES;

  modalCardEl.style.setProperty("--modal-aura", item.auraColor);
  modalCardEl.style.setProperty("--modal-cta-bg", item.ctaBg);
  modalCardEl.style.setProperty("--modal-cta-text", item.ctaText);

  modalVisualEl.innerHTML = renderItemImage(item.image, item);
  modalTitleEl.textContent = item.name;
  modalCatEl.textContent = item.isRecommended ? `${item.category} • Rekomendasi` : item.category;
  modalPriceEl.textContent = formatRupiah(getUnitItemPrice(item, modalSize));
  modalDescEl.textContent = item.description;
  modalSizeLabelEl.textContent = isFood ? "Porsi" : "Ukuran Gelas";
  modalNoteLabelEl.textContent = isFood ? "Penyajian" : "Tingkat Manis";
  modalIngredientsEl.textContent = `Komposisi: ${item.ingredients}`;
  modalPrepEl.textContent = `${item.prepTime} • ★ ${item.rating} (${item.reviewCount} ulasan)`;

  modalSizePillsEl.innerHTML = sizes
    .map(
      (sz) =>
        `<button type="button" class="modal-pill ${sz.id === modalSize ? "active" : ""}" data-size="${sz.id}">${sz.shortLabel}</button>`
    )
    .join("");

  modalNotePillsEl.innerHTML = notes
    .map(
      (n) =>
        `<button type="button" class="modal-pill ${n.value === modalNote ? "active" : ""}" data-note="${n.value}">${n.label}</button>`
    )
    .join("");

  modalBackdropEl.hidden = false;
}

function closeQuickModal() {
  modalBackdropEl.hidden = true;
  modalItem = null;
}

modalCloseBtn.addEventListener("click", closeQuickModal);
modalBackdropEl.addEventListener("click", (e) => {
  if (e.target === modalBackdropEl) closeQuickModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalBackdropEl.hidden) closeQuickModal();
});

modalSizePillsEl.addEventListener("click", (e) => {
  const pill = e.target.closest(".modal-pill");
  if (!pill || !modalItem) return;
  modalSize = pill.dataset.size;
  modalSizePillsEl.querySelectorAll(".modal-pill").forEach((el) => el.classList.toggle("active", el === pill));
  modalPriceEl.textContent = formatRupiah(getUnitItemPrice(modalItem, modalSize));
});

modalNotePillsEl.addEventListener("click", (e) => {
  const pill = e.target.closest(".modal-pill");
  if (!pill) return;
  modalNote = pill.dataset.note;
  modalNotePillsEl.querySelectorAll(".modal-pill").forEach((el) => el.classList.toggle("active", el === pill));
});

modalAddBtn.addEventListener("click", () => {
  if (!modalItem) return;
  addItemToCart(modalItem.id, modalSize, modalNote);
  closeQuickModal();
});

filterBarEl.addEventListener("click", (e) => {
  const pill = e.target.closest(".filter-pill");
  if (!pill) return;
  activeFilter = pill.dataset.filter;
  filterBarEl.querySelectorAll(".filter-pill").forEach((el) => {
    el.classList.toggle("active", el === pill);
  });
  renderMenuGrid();
});

menuGridEl.addEventListener("change", (e) => {
  if (!e.target.classList.contains("size-select")) return;
  const itemId = e.target.dataset.id;
  const item = MENU_DATA.find((d) => d.id === itemId);
  if (!item) return;
  const priceEl = document.getElementById(`price-${itemId}`);
  if (priceEl) {
    priceEl.textContent = formatRupiah(getUnitItemPrice(item, e.target.value));
  }
});

menuGridEl.addEventListener("click", (e) => {
  const detailBtn = e.target.closest("[data-action='open-detail']");
  if (detailBtn) {
    const item = MENU_DATA.find((d) => d.id === detailBtn.dataset.id);
    if (!item) return;
    openQuickModal(item);
    return;
  }

  const addBtn = e.target.closest("[data-action='add-cart']");
  if (addBtn) {
    const id = addBtn.dataset.id;
    const item = MENU_DATA.find((d) => d.id === id);
    if (!item) return;
    const sizeSelect = document.getElementById(`menu-size-${id}`);
    const chosenSize = sizeSelect ? sizeSelect.value : getDefaultSizeForItem(item);
    addItemToCart(id, chosenSize, getDefaultNoteForItem(item));
  }
});

renderMenuGrid();
