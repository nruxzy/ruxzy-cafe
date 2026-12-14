const cartGridEl = document.getElementById("cart-grid");
const cartItemsListEl = document.getElementById("cart-items-list");
const cartEmptyStateEl = document.getElementById("cart-empty-state");
const summaryQtyEl = document.getElementById("summary-qty");
const summarySubtotalEl = document.getElementById("summary-subtotal");
const summaryTotalEl = document.getElementById("summary-total");
const checkoutBtn = document.getElementById("checkout-btn");

function renderCart() {
  const cartItems = getCart();
  updateHeaderBadges();

  if (cartItems.length === 0) {
    cartGridEl.hidden = true;
    cartEmptyStateEl.hidden = false;
    return;
  }

  cartGridEl.hidden = false;
  cartEmptyStateEl.hidden = true;
  cartItemsListEl.innerHTML = "";

  let totalQty = 0;
  let subtotal = 0;

  cartItems.forEach((entry, idx) => {
    const item = MENU_DATA.find((d) => d.id === entry.id) || MENU_DATA[0];
    const sizeOptions = getSizeOptionsForItem(item);
    const activeSize = entry.size || getDefaultSizeForItem(item);
    const activeNote = entry.note || entry.sugar || getDefaultNoteForItem(item);
    const unitPrice = getUnitItemPrice(item, activeSize);
    const lineTotal = unitPrice * entry.qty;
    totalQty += entry.qty;
    subtotal += lineTotal;

    const card = document.createElement("article");
    card.className = "cart-item-card";
    card.style.setProperty("--card-aura", item.auraColor);
    card.innerHTML = `
      <div class="cart-thumb">${renderItemImage(item.image, item)}</div>
      <div class="cart-item-info">
        <div class="cart-item-header">
          <h2 class="cart-item-name">${item.name}</h2>
          <span class="cart-item-cat">${item.category}</span>
        </div>
        <p class="cart-item-sub">${activeNote} • ${item.subtitle}</p>
        <div class="cart-size-row">
          <span class="size-label">${item.type === "food" ? "Porsi" : "Ukuran"}</span>
          <select class="size-select" data-idx="${idx}" aria-label="Pilih ukuran atau porsi">
            ${sizeOptions
              .map(
                (sz) =>
                  `<option value="${sz.id}" ${activeSize === sz.id ? "selected" : ""}>${sz.label}</option>`
              )
              .join("")}
          </select>
        </div>
      </div>
      <div class="cart-item-controls">
        <span class="cart-item-price">${formatRupiah(lineTotal)}</span>
        <div class="qty-stepper">
          <button type="button" class="qty-btn" data-action="dec" data-idx="${idx}" aria-label="Kurangi jumlah">−</button>
          <span class="qty-val">${entry.qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-idx="${idx}" aria-label="Tambah jumlah">+</button>
        </div>
        <button type="button" class="remove-item-btn" data-action="remove" data-idx="${idx}">hapus</button>
      </div>
    `;
    cartItemsListEl.appendChild(card);
  });

  summaryQtyEl.textContent = totalQty;
  summarySubtotalEl.textContent = formatRupiah(subtotal);
  summaryTotalEl.textContent = formatRupiah(subtotal);
}

cartItemsListEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const cartItems = getCart();
  const idx = Number(btn.dataset.idx);
  const action = btn.dataset.action;

  if (action === "inc") cartItems[idx].qty += 1;
  else if (action === "dec") {
    if (cartItems[idx].qty > 1) cartItems[idx].qty -= 1;
    else cartItems.splice(idx, 1);
  } else if (action === "remove") cartItems.splice(idx, 1);

  saveCart(cartItems);
  renderCart();
});

cartItemsListEl.addEventListener("change", (e) => {
  if (!e.target.classList.contains("size-select")) return;
  const cartItems = getCart();
  cartItems[Number(e.target.dataset.idx)].size = e.target.value;
  saveCart(cartItems);
  renderCart();
});

checkoutBtn.addEventListener("click", () => {
  if (getCart().length === 0) return;
  window.location.href = "checkout.html";
});

renderCart();
