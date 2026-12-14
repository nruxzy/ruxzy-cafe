const orderSuccessCardEl = document.getElementById("order-success-card");
const noOrderStateEl = document.getElementById("no-order-state");

function renderOrderSuccess() {
  updateHeaderBadges();

  let latestOrder = null;
  try {
    latestOrder = JSON.parse(localStorage.getItem("ruxzy_cafe_latest_order") || "null");
    if (!latestOrder) {
      const allOrders = JSON.parse(localStorage.getItem("ruxzy_cafe_orders") || "[]");
      if (allOrders.length > 0) latestOrder = allOrders[allOrders.length - 1];
    }
  } catch {}

  if (!latestOrder) {
    orderSuccessCardEl.hidden = true;
    noOrderStateEl.hidden = false;
    return;
  }

  orderSuccessCardEl.hidden = false;
  noOrderStateEl.hidden = true;

  const orderTag = `#${latestOrder.orderId}`;
  document.getElementById("receipt-order-id").textContent = `KODE AMBIL ${orderTag}`;
  document.getElementById("receipt-queue-num").textContent = orderTag;

  const pickup = latestOrder.pickup || {};
  const fallbackRec = latestOrder.recipient || {};
  const customerName = pickup.name || fallbackRec.name || "Tamu Ruxzy";
  const customerPhone = pickup.phone || fallbackRec.phone || "";

  document.getElementById("receipt-recipient").textContent = customerPhone
    ? `${customerName} (${customerPhone})`
    : customerName;

  const pickupTime = pickup.pickupTime || "Ambil Sekarang (5–10 menit)";
  const serveMode = pickup.serveMode || "Ambil di Kasir (Bawa Pulang)";
  document.getElementById("receipt-pickup-time").textContent = pickupTime;
  document.getElementById("receipt-serve-mode").textContent = serveMode;

  const detailParts = ["Ambil langsung di Konter Kasir Ruxzy Cafe"];
  if (pickup.note) detailParts.push(`Catatan: ${pickup.note}`);
  document.getElementById("receipt-pickup-detail").textContent = detailParts.join(" • ");

  document.getElementById("receipt-pay-title").textContent = latestOrder.payment?.title || "Scan QR (QRIS) • Lunas";
  document.getElementById("receipt-pay-info").textContent = latestOrder.payment?.info || "RUXZY CAFE — AMBIL DI TEMPAT";
  document.getElementById("receipt-total").textContent = latestOrder.total;
}

renderOrderSuccess();
