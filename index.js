// ===== Myntra Clone — Products, Bag & Wishlist (DOM + localStorage) =====

const products = [
  { id: 1,  brand: "Libas",            name: "Ethnic Wear Kurta Set",         price: 1299, mrp: 2599, img: "images/52.jpg" },
  { id: 2,  brand: "Roadster",         name: "Men Casual Textured Shirt",     price: 799,  mrp: 1599, img: "images/53.jpg" },
  { id: 3,  brand: "HRX",              name: "Men's Activewear T-Shirt Set",  price: 999,  mrp: 1999, img: "images/54.jpg" },
  { id: 4,  brand: "Puma",             name: "Women's Activewear Co-ord",     price: 1499, mrp: 2999, img: "images/55.jpg" },
  { id: 5,  brand: "DressBerry",       name: "Western Printed Top",           price: 699,  mrp: 1399, img: "images/56.jpg" },
  { id: 6,  brand: "Wrogn",            name: "Sportswear Zip Jacket",         price: 1599, mrp: 3199, img: "images/57.jpg" },
  { id: 7,  brand: "Marks & Spencer",  name: "Printed Loungewear Night Suit", price: 1199, mrp: 2399, img: "images/58.jpg" },
  { id: 8,  brand: "Jockey",           name: "Men's Innerwear Boxer Pack",    price: 599,  mrp: 1199, img: "images/59.jpg" },
  { id: 9,  brand: "Zivame",           name: "Lace Lingerie Set",             price: 899,  mrp: 1799, img: "images/60.jpg" },
  { id: 10, brand: "Titan",            name: "Couple Analog Wrist Watches",   price: 2199, mrp: 4399, img: "images/61.jpg" },
  { id: 11, brand: "Philips",          name: "Grooming & Trimmer Kit",        price: 1499, mrp: 2999, img: "images/62.jpg" },
  { id: 12, brand: "Lakme",            name: "Beauty & Makeup Combo",         price: 999,  mrp: 1999, img: "images/63.jpg" },
  { id: 13, brand: "Lilpicks",         name: "Kids Ethnic Festive Wear",      price: 1099, mrp: 2199, img: "images/64.jpg" },
  { id: 14, brand: "Nike",             name: "Men's Casual Sneakers",         price: 2499, mrp: 4999, img: "images/65.jpg" },
  { id: 15, brand: "Catwalk",          name: "Women's Pointed Block Heels",   price: 1399, mrp: 2799, img: "images/66.jpg" },
  { id: 16, brand: "Woodland",         name: "Leather Belt & Wallet Combo",   price: 1199, mrp: 2399, img: "images/67.jpg" },
];

// State
let bag = JSON.parse(localStorage.getItem("myntraBag")) || [];
let wishlist = JSON.parse(localStorage.getItem("myntraWishlist")) || [];

// DOM Elements
const grid = document.getElementById("productsGrid");
const bagItems = document.getElementById("bagItems");
const bagSubtotal = document.getElementById("bagSubtotal");
const bagTotal = document.getElementById("bagTotal");
const bagFooter = document.getElementById("bagFooter");
const bagCount = document.getElementById("bagCount");
const wishCount = document.getElementById("wishCount");
const bagDrawer = document.getElementById("bagDrawer");
const wishDrawer = document.getElementById("wishDrawer");
const wishItems = document.getElementById("wishItems");
const overlay = document.getElementById("overlay");
const toastEl = document.getElementById("toast");

let toastTimer;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
}

function save() {
  localStorage.setItem("myntraBag", JSON.stringify(bag));
  localStorage.setItem("myntraWishlist", JSON.stringify(wishlist));
}

function findProduct(id) {
  return products.find((p) => p.id === id);
}

function updateBadge(el, n) {
  if (!el) return;
  el.textContent = n;
  el.style.display = n > 0 ? "flex" : "none";
}

// Render Products
function renderProducts() {
  if (!grid) return;
  grid.innerHTML = products
    .map((p) => {
      const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
      const wished = wishlist.includes(p.id);
      return `
        <div class="product-card">
          <img src="${p.img}" alt="${p.name}">
          <button class="wish-btn ${wished ? "active" : ""}" data-wish="${p.id}" title="Wishlist">
            <i class="${wished ? "fa-solid" : "fa-regular"} fa-heart"></i>
          </button>
          <div class="product-info">
            <div class="brand">${p.brand}</div>
            <h4>${p.name}</h4>
            <div class="price-row">
              <span class="price">₹${p.price}</span>
              <span class="mrp">₹${p.mrp}</span>
              <span class="discount">(${off}% OFF)</span>
            </div>
            <button class="add-bag" data-add="${p.id}">ADD TO BAG</button>
          </div>
        </div>`;
    })
    .join("");
}

// Render Bag
function renderBag() {
  if (!bagItems) return;
  let total = 0;
  let count = 0;

  if (bag.length === 0) {
    bagItems.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <h4>Hey, it feels so light!</h4>
        <p>There is nothing in your bag. Let's add some items.</p>
      </div>`;
    if (bagFooter) bagFooter.style.display = "none";
  } else {
    bagItems.innerHTML = bag
      .map((item) => {
        const p = findProduct(item.id);
        if (!p) return "";
        total += p.price * item.qty;
        count += item.qty;
        return `
          <div class="bag-item">
            <img src="${p.img}" alt="${p.name}">
            <div class="meta">
              <div>
                <div class="item-title">${p.brand}</div>
                <div class="item-sub">${p.name}</div>
                <div class="item-price">₹${p.price * item.qty}</div>
              </div>
              <div class="bag-actions">
                <div class="qty">
                  <button data-dec="${p.id}">−</button>
                  <span>${item.qty}</span>
                  <button data-inc="${p.id}">+</button>
                </div>
                <button class="remove-btn" data-remove="${p.id}">REMOVE</button>
              </div>
            </div>
          </div>`;
      })
      .join("");
    if (bagFooter) bagFooter.style.display = "block";
  }

  if (bagSubtotal) bagSubtotal.textContent = "₹" + total;
  if (bagTotal) bagTotal.textContent = "₹" + total;
  updateBadge(bagCount, count);
  updateBadge(wishCount, wishlist.length);
}

// Render Wishlist
function renderWishlist() {
  if (!wishItems) return;
  if (wishlist.length === 0) {
    wishItems.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-heart"></i>
        <h4>Your wishlist is empty</h4>
        <p>Save items you love here to shop them later.</p>
      </div>`;
    return;
  }

  wishItems.innerHTML = wishlist
    .map((id) => {
      const p = findProduct(id);
      if (!p) return "";
      return `
        <div class="bag-item">
          <img src="${p.img}" alt="${p.name}">
          <div class="meta">
            <div>
              <div class="item-title">${p.brand}</div>
              <div class="item-sub">${p.name}</div>
              <div class="item-price">₹${p.price}</div>
            </div>
            <div class="bag-actions">
              <button class="move-bag-btn" data-move="${p.id}">MOVE TO BAG</button>
              <button class="remove-btn" data-unwish="${p.id}">REMOVE</button>
            </div>
          </div>
        </div>`;
    })
    .join("");
}

// Actions
function addToBag(id, fromWishlist = false) {
  const item = bag.find((b) => b.id === id);
  if (item) item.qty++;
  else bag.push({ id, qty: 1 });

  if (fromWishlist) {
    wishlist = wishlist.filter((w) => w !== id);
    renderProducts();
    renderWishlist();
  }
  save();
  renderBag();
  showToast(fromWishlist ? "Moved to Bag!" : "Added to Bag!");
}

function changeQty(id, diff) {
  const item = bag.find((b) => b.id === id);
  if (!item) return;
  item.qty += diff;
  if (item.qty <= 0) bag = bag.filter((b) => b.id !== id);
  save();
  renderBag();
}

function removeFromBag(id) {
  bag = bag.filter((b) => b.id !== id);
  save();
  renderBag();
  showToast("Removed from Bag");
}

function toggleWish(id) {
  const exists = wishlist.includes(id);
  wishlist = exists ? wishlist.filter((w) => w !== id) : [...wishlist, id];
  save();
  renderProducts();
  renderBag();
  renderWishlist();
  showToast(exists ? "Removed from Wishlist" : "Added to Wishlist!");
}

// Event Delegation
grid?.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  const wishBtn = e.target.closest("[data-wish]");
  if (addBtn) addToBag(Number(addBtn.dataset.add));
  if (wishBtn) toggleWish(Number(wishBtn.dataset.wish));
});

bagItems?.addEventListener("click", (e) => {
  const d = e.target.dataset;
  if (d.inc) changeQty(Number(d.inc), 1);
  if (d.dec) changeQty(Number(d.dec), -1);
  if (d.remove) removeFromBag(Number(d.remove));
});

wishItems?.addEventListener("click", (e) => {
  const d = e.target.dataset;
  if (d.move) addToBag(Number(d.move), true);
  if (d.unwish) toggleWish(Number(d.unwish));
});

// Drawer Open / Close (no overlapping)
function closeAllDrawers() {
  bagDrawer?.classList.remove("open");
  wishDrawer?.classList.remove("open");
  overlay?.classList.remove("show");
}

function openBag() {
  wishDrawer?.classList.remove("open");
  bagDrawer?.classList.add("open");
  overlay?.classList.add("show");
}

function openWish() {
  bagDrawer?.classList.remove("open");
  renderWishlist();
  wishDrawer?.classList.add("open");
  overlay?.classList.add("show");
}

document.getElementById("bagBtn")?.addEventListener("click", openBag);
document.getElementById("closeBag")?.addEventListener("click", closeAllDrawers);
document.getElementById("wishlistBtn")?.addEventListener("click", openWish);
document.getElementById("closeWish")?.addEventListener("click", closeAllDrawers);
overlay?.addEventListener("click", closeAllDrawers);

document.getElementById("placeOrderBtn")?.addEventListener("click", () => {
  if (bag.length === 0) return;
  bag = [];
  save();
  renderBag();
  closeAllDrawers();
  showToast("Order placed successfully!");
});

// Init
renderProducts();
renderBag();
renderWishlist();