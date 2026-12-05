const P = [
  ["🎧", "Headphone Noise Cancelling", 20, 1234, 1250000, 4.5],
  ["👔", "Kemeja Linen Casual", 25, 812, 389000, 4.5],
  ["🧴", "Serum Niacinamide Minimalis", 15, 645, 219000, 4.5],
  ["☕", "Mesin Kopi Compact", 30, 963, 649000, 4.5],
  ["🎒", "Ransel Travel Urban", 20, 1108, 529000, 4.5],
  ["👟", "Sneakers Putih Klasik", 10, 540, 799000, 4],
];
const rp = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
const rail = document.getElementById("rail");
rail.innerHTML = P.map(
  (p, i) =>
    `<article class="prod"><div class="thumb"><span class="off">-${p[2]}%</span><button class="heart" aria-label="Favorit" data-i="${i}">♡</button>${p[0]}</div><h3>${p[1]}</h3><div class="stars">★★★★${p[5] > 4 ? "★" : "☆"}<em>(${p[3].toLocaleString("id-ID")})</em></div><div class="buy"><div class="price"><b>${rp(p[4] * (1 - p[2] / 100))}</b><s>${rp(p[4])}</s></div><button class="add" aria-label="Tambah ke keranjang" data-n="${p[1]}">🛒</button></div></article>`,
).join("");
let cart = 2,
  wish = 3,
  t;
function toast(m) {
  const e = document.getElementById("toast");
  e.textContent = m;
  e.classList.add("show");
  clearTimeout(t);
  t = setTimeout(() => e.classList.remove("show"), 2200);
}
rail.addEventListener("click", (e) => {
  const a = e.target.closest(".add"),
    h = e.target.closest(".heart");
  if (a) {
    cart++;
    document.getElementById("cc").textContent = cart;
    toast("Ditambahkan ke keranjang: " + a.dataset.n);
  }
  if (h) {
    const on = h.classList.toggle("on");
    h.textContent = on ? "♥" : "♡";
    wish += on ? 1 : -1;
    document.getElementById("wc").textContent = wish;
  }
});
