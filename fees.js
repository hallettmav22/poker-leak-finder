// Shared platform fees for Goomba Grails tools.
// Defaults = US rates checked Dec 2026. Edit them on the "Should I Buy It?" page if they change.
const DEFAULT_FEES = {
  ebay:  { name: "eBay",  pct: 13.6, flat: 0.40, note: "Final value fee on item + shipping the buyer pays" },
  depop: { name: "Depop", pct: 3.3,  flat: 0.45, note: "No selling fee in the US, just payment processing" },
  market:{ name: "Vintage market / in person", pct: 0, flat: 0, note: "Cash or Venmo; booth cost not included" }
};
function getFees() {
  try {
    const saved = JSON.parse(localStorage.getItem("gg.fees"));
    if (saved) return { ...DEFAULT_FEES, ...saved };
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_FEES));
}
function saveFees(f) { try { localStorage.setItem("gg.fees", JSON.stringify(f)); } catch (e) {} }
// Fee on a sale. buyerShipping = shipping the buyer pays (fees apply to it on eBay and Depop).
function platformFee(platform, price, buyerShipping = 0) {
  const f = getFees()[platform]; if (!f || price <= 0) return 0;
  return (price + buyerShipping) * f.pct / 100 + f.flat;
}
const money = n => (n < 0 ? "-$" : "$") + Math.abs(n).toFixed(2);
const cls = n => n > 0 ? "pos" : n < 0 ? "neg" : "";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
