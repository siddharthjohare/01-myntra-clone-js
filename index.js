// ===== Myntra Clone — Bag & Wishlist (DOM + localStorage) =====

// 1. Products data (images tumhare images folder se)
const products = [
  { id: 1, name: "Casual Shirt",   price: 799,  img: "images/52.jpg" },
  { id: 2, name: "Denim Jacket",   price: 1499, img: "images/53.jpg" },
  { id: 3, name: "Kurta Set",      price: 1299, img: "images/54.jpg" },
  { id: 4, name: "Sports Shoes",   price: 1999, img: "images/55.jpg" },
  { id: 5, name: "Floral Dress",   price: 1199, img: "images/56.jpg" },
  { id: 6, name: "Hoodie",         price: 999,  img: "images/57.jpg" },
  { id: 7, name: "Sunglasses",     price: 599,  img: "images/58.jpg" },
  { id: 8, name: "Handbag",        price: 1599, img: "images/59.jpg" },
];

// 2. State — localStorage se load (JSON string -> array)
let bag = JSON.parse(localStorage.getItem("myntraBag")) || [];       // [{id, qty}]
let wishlist = JSON.parse(localStorage.getItem("myntraWishlist")) || []; // [id, id, ...]

// 3. DOM elements
const grid = document.getElementById("productsGrid");
const bagItems = document.getElementById("bagItems");
const bagTotal = document.getElementById("bagTotal");
const bagCount = document.getElementById("bagCount");
const wishCount = document.getElementById("wishCount");
const drawer = document.getElementById("bagDrawer");
const overlay = document.getElementById("overlay");

function save() {
  localStorage.setItem("myntraBag", JSON.stringify(bag));
  localStorage.setItem("myntraWishlist", JSON.stringify(wishlist));
}

function findProduct(id) {
  return products.find((p) => p.id === id);
}

// 4. Products render
function renderProducts() {
  grid.innerHTML = "";
  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <button class="wish-btn ${wishlist.includes(p.id) ? "active" : ""}" data-wish="${p.id}">♥</button>
      <div class="product-info">
        <h4>${p.name}</h4>
        <p class="price">₹${p.price}</p>
        <button class="add-bag" data-add="${p.id}">ADD TO BAG</button>
      </div>`;
    grid.appendChild(card);
  });
}

// 5. Bag render + total
function renderBag() {
  bagItems.innerHTML = "";
  if (bag.length === 0) {
    bagItems.innerHTML = '<p class="empty-msg">Your bag is empty</p>';
  }
  let total = 0, count = 0;
  bag.forEach((item) => {
    const p = findProduct(item.id);
    total += p.price * item.qty;
    count += item.qty;
    const row = document.createElement("div");
    row.className = "bag-item";
    row.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="meta">
        <div>${p.name}</div>
        <div>₹${p.price}</div>
        <div class="qty">
          <button data-dec="${p.id}">-</button><span>${item.qty}</span><button data-inc="${p.id}">+</button>
          <button class="remove-btn" data-remove="${p.id}">REMOVE</button>
        </div>
      </div>`;
    bagItems.appendChild(row);
  });
  bagTotal.innerText = "₹" + total;
  updateBadge(bagCount, count);
  updateBadge(wishCount, wishlist.length);
}

function updateBadge(el, n) {
  el.innerText = n;
  el.style.display = n > 0 ? "flex" : "none";
}

// 6. Actions
function addToBag(id) {
  const item = bag.find((b) => b.id === id);
  if (item) item.qty++;
  else bag.push({ id, qty: 1 });
  save(); renderBag();
}
function changeQty(id, diff) {
  const item = bag.find((b) => b.id === id);
  item.qty += diff;
  if (item.qty <= 0) bag = bag.filter((b) => b.id !== id);
  save(); renderBag();
}
function removeFromBag(id) {
  bag = bag.filter((b) => b.id !== id);
  save(); renderBag();
}
function toggleWish(id) {
  wishlist = wishlist.includes(id) ? wishlist.filter((w) => w !== id) : [...wishlist, id];
  save(); renderProducts(); renderBag();
}

// 7. Event delegation — ek listener se saare buttons
grid.addEventListener("click", (e) => {
  if (e.target.dataset.add) addToBag(Number(e.target.dataset.add));
  if (e.target.dataset.wish) toggleWish(Number(e.target.dataset.wish));
});
bagItems.addEventListener("click", (e) => {
  const d = e.target.dataset;
  if (d.inc) changeQty(Number(d.inc), 1);
  if (d.dec) changeQty(Number(d.dec), -1);
  if (d.remove) removeFromBag(Number(d.remove));
});

// 8. Drawer open / close
function openBag(open) {
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
}
document.getElementById("bagBtn").addEventListener("click", () => openBag(true));
document.getElementById("closeBag").addEventListener("click", () => openBag(false));
overlay.addEventListener("click", () => openBag(false));

// 9. Page load
renderProducts();
renderBag();
