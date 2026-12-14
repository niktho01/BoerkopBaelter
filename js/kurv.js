/* Kurvfunktion med localStorage – udarbejdet med GEMINI som sparringspartner, kontrolleret og efterfølgende tilpasset */

const getCart = () => JSON.parse(localStorage.getItem("bb_cart") || "[]");
const saveCart = (c) => {
  localStorage.setItem("bb_cart", JSON.stringify(c));
  document.querySelectorAll("[data-cartcount]").forEach((e) => (e.textContent = c.reduce((s, i) => s + i.qty, 0)));
};

document.querySelectorAll(".quantitybtn").forEach((b) =>
  b.addEventListener("click", () => {
    const q = document.getElementById("qty");
    if (q) q.value = Math.max(1, (+q.value || 1) + (b.textContent.trim() === "+" ? 1 : -1));
  })
);

document.querySelectorAll("[data-add]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const qty = Math.max(1, +document.getElementById("qty")?.value || 1);
    const size = document.getElementById("size")?.value || "95 cm";
    const { name, price, img } = btn.dataset;
    const cart = getCart();
    const item = cart.find((i) => i.name === name && i.size === size);
    item ? (item.qty += qty) : cart.push({ name, size, price: +price, qty, img });
    saveCart(cart);
    document.getElementById("kurvmsg").innerHTML = `${name} (${size}, ${qty} stk.) lagt i kurven – <a href="kurv.html">Se kurv</a>`;
  })
);

const box = document.getElementById("kurvliste");
if (box) {
  const cart = getCart();
  const sum = cart.reduce((s, i) => s + i.price * i.qty, 0);
  box.innerHTML = !cart.length
    ? '<p>Din indkøbskurv er tom.</p><a href="alleprodukter.html" class="btn">Se alle bælter</a>'
    : `<div class="cartlist">${cart.map((i) => `<article class="cartitem"><img src="${i.img}" alt="${i.name}" width="96" height="72"><div><h2>${i.name}</h2><p>Størrelse: ${i.size} · Antal: ${i.qty} stk.</p><p class="productprice">${i.price * i.qty} kr.</p></div></article>`).join("")}</div>`
      + `<p class="productprice">I alt: ${sum} kr.</p>`
      + '<div class="cartactions"><button type="button" class="btn" id="paybtn">Gå til betaling</button><button type="button" class="btn btnsec" id="clrcart">Tøm kurv</button></div>';

  document.getElementById("clrcart")?.addEventListener("click", () => { saveCart([]); location.reload(); });
}

saveCart(getCart());
