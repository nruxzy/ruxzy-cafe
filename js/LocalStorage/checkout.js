const checkoutGridEl = document.getElementById("checkout-grid");
const checkoutEmptyEl = document.getElementById("checkout-empty-state");
const stepperBarEl = document.getElementById("stepper-bar");

const stepPill1El = document.getElementById("step-pill-1");
const stepPill2El = document.getElementById("step-pill-2");
const stepPickupCardEl = document.getElementById("step-pickup-card");
const stepQrCardEl = document.getElementById("step-qr-card");

const checkoutItemsListEl = document.getElementById("checkout-items-list");
const checkoutQtyEl = document.getElementById("checkout-qty");
const checkoutSubtotalEl = document.getElementById("checkout-subtotal");
const checkoutTotalEl = document.getElementById("checkout-total");
const qrisTotalDisplayEl = document.getElementById("qris-total-display");
const summaryServeModeEl = document.getElementById("summary-serve-mode");
const summaryCustomerPreviewEl = document.getElementById("summary-customer-preview");
const qrTimerEl = document.getElementById("qr-timer");

let selectedServeMode = "Ambil di Kasir (Bawa Pulang)";
let selectedPickupTime = "Ambil Sekarang (5–10 menit)";
let qrCountdownTimer = null;
let qrSecondsLeft = 900;

function renderCheckoutSummary() {
  const cartItems = getCart();
  updateHeaderBadges();

  if (cartItems.length === 0) {
    checkoutGridEl.hidden = true;
    stepperBarEl.hidden = true;
    checkoutEmptyEl.hidden = false;
    return;
  }

  checkoutGridEl.hidden = false;
  stepperBarEl.hidden = false;
  checkoutEmptyEl.hidden = true;
  checkoutItemsListEl.innerHTML = "";

  let totalQty = 0;
  let subtotal = 0;

  cartItems.forEach((entry) => {
    const item = MENU_DATA.find((d) => d.id === entry.id) || MENU_DATA[0];
    const activeSize = entry.size || getDefaultSizeForItem(item);
    const activeNote = entry.note || entry.sugar || getDefaultNoteForItem(item);
    const unitPrice = getUnitItemPrice(item, activeSize);
    const lineTotal = unitPrice * entry.qty;

    totalQty += entry.qty;
    subtotal += lineTotal;

    const row = document.createElement("div");
    row.className = "mini-item-row";
    row.innerHTML = `
      <div class="mini-thumb">${renderItemImage(item.image, item)}</div>
      <div class="mini-item-meta">
        <div class="mini-item-name">${item.name} ×${entry.qty}</div>
        <div class="mini-item-sub">${activeSize} • ${activeNote}</div>
      </div>
      <div class="mini-item-price">${formatRupiah(lineTotal)}</div>
    `;
    checkoutItemsListEl.appendChild(row);
  });

  checkoutQtyEl.textContent = totalQty;
  checkoutSubtotalEl.textContent = formatRupiah(subtotal);
  checkoutTotalEl.textContent = formatRupiah(subtotal);
  if (qrisTotalDisplayEl) qrisTotalDisplayEl.textContent = formatRupiah(subtotal);
}

function startQrCountdown() {
  clearInterval(qrCountdownTimer);
  qrSecondsLeft = 900;
  updateQrTimerText();
  qrCountdownTimer = setInterval(() => {
    if (qrSecondsLeft > 0) {
      qrSecondsLeft -= 1;
      updateQrTimerText();
    } else {
      clearInterval(qrCountdownTimer);
      if (qrTimerEl) qrTimerEl.textContent = "QR Kedaluwarsa • Muat Ulang";
    }
  }, 1000);
}

function updateQrTimerText() {
  if (!qrTimerEl) return;
  const mins = String(Math.floor(qrSecondsLeft / 60)).padStart(2, "0");
  const secs = String(qrSecondsLeft % 60).padStart(2, "0");
  qrTimerEl.textContent = `Berlaku ${mins}:${secs}`;
}

function goToStep(stepNumber) {
  const isStep1 = stepNumber === 1;
  stepPickupCardEl.hidden = !isStep1;
  stepQrCardEl.hidden = isStep1;

  stepPill1El.classList.toggle("active", isStep1);
  stepPill1El.classList.toggle("done", !isStep1);
  stepPill2El.classList.toggle("active", !isStep1);

  if (!isStep1) {
    startQrCountdown();
  } else {
    clearInterval(qrCountdownTimer);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("serve-mode-list").addEventListener("click", (e) => {
  const pill = e.target.closest(".courier-pill");
  if (!pill) return;
  document.querySelectorAll("#serve-mode-list .courier-pill").forEach((el) => el.classList.remove("active"));
  pill.classList.add("active");
  selectedServeMode = pill.dataset.mode;
  summaryServeModeEl.textContent = selectedServeMode;
});

document.getElementById("pickup-time-list").addEventListener("click", (e) => {
  const pill = e.target.closest(".courier-pill");
  if (!pill) return;
  document.querySelectorAll("#pickup-time-list .courier-pill").forEach((el) => el.classList.remove("active"));
  pill.classList.add("active");
  selectedPickupTime = pill.dataset.time;
});

document.getElementById("to-qr-btn").addEventListener("click", () => {
  const nameInput = document.getElementById("pickup-name");
  const phoneInput = document.getElementById("pickup-phone");
  const noteInput = document.getElementById("pickup-note");

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const note = noteInput.value.trim();

  if (!name) {
    nameInput.focus();
    showToast("Mohon masukkan nama pemesan untuk dipanggil barista");
    return;
  }

  summaryCustomerPreviewEl.textContent = name;
  document.getElementById("banner-customer").textContent = phone ? `${name} • ${phone}` : name;

  const details = [selectedServeMode, selectedPickupTime];
  if (note) details.push(`Catatan: ${note}`);
  document.getElementById("banner-pickup-info").textContent = details.join(" • ");

  goToStep(2);
});

document.getElementById("edit-pickup-btn").addEventListener("click", () => goToStep(1));
document.getElementById("back-to-pickup-btn").addEventListener("click", () => goToStep(1));

document.getElementById("confirm-qr-btn").addEventListener("click", () => {
  const cartItems = getCart();
  if (cartItems.length === 0) return;

  const name = document.getElementById("pickup-name").value.trim();
  const phone = document.getElementById("pickup-phone").value.trim();
  const note = document.getElementById("pickup-note").value.trim();

  const totalAmount = checkoutTotalEl.textContent;
  const orderCode = `RXC-${Date.now().toString().slice(-4)}`;

  const newOrder = {
    orderId: orderCode,
    date: new Date().toISOString(),
    pickup: {
      name,
      phone,
      serveMode: selectedServeMode,
      pickupTime: selectedPickupTime,
      note,
    },
    payment: {
      category: "qris",
      title: "Scan QR (QRIS) • Lunas",
      info: "RUXZY CAFE — AMBIL DI TEMPAT (NMID ID10269988120)",
    },
    items: cartItems,
    total: totalAmount,
  };

  try {
    const orders = JSON.parse(localStorage.getItem("ruxzy_cafe_orders") || "[]");
    orders.push(newOrder);
    localStorage.setItem("ruxzy_cafe_orders", JSON.stringify(orders));
    localStorage.setItem("ruxzy_cafe_latest_order", JSON.stringify(newOrder));
  } catch {}

  clearInterval(qrCountdownTimer);
  saveCart([]);
  window.location.href = "order-success.html";
});

renderCheckoutSummary();
