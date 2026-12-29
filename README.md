# 🛍️ Myntra Clone (HTML, CSS & JavaScript)

A responsive clone of the Myntra home page built with **HTML5**, **CSS3**, and **JavaScript**. It includes a curated catalog of **16 products** along with interactive **Shopping Bag** and **Wishlist** drawers powered by `localStorage`.

---

## 🚀 Live Demo
👉 **[View Live Myntra Clone](https://myntra-clone-js-sandy.vercel.app/)**

---

## ✨ Features
- **Responsive Layout:** Navbar, promotional banners, product sections, and footer built with Flexbox, Grid, and media queries (`max-width: 768px`).
- **Dynamic Product Rendering:** Displays 16 products rendered dynamically using JavaScript.
- **Shopping Bag Drawer:** Add to bag, adjust quantity (`+` / `-`), remove items, and see live total price calculation.
- **Wishlist Drawer:** Toggle wishlist heart icons on products with live counter badges on the header icons.
- **Persistent Data:** Bag and wishlist items stay saved across page refreshes via browser `localStorage`.

---

## 🔄 How it Works
1. **Product Rendering:** JavaScript dynamically injects the 16-item product catalog into the DOM on page load.
2. **Bag & Wishlist Actions:** Clicking **Add to Bag** or the **Wishlist** heart updates the respective state arrays, refreshes the header counters, and renders the drawer contents.
3. **Storage Sync:** Every add, remove, or quantity update is saved to `localStorage` using `JSON.stringify()` so user selections persist on reload.

---

## 📦 Tech Stack
- **Markup:** HTML5
- **Styling:** CSS3 (Flexbox, Grid, Media Queries)
- **Logic:** Vanilla JavaScript (ES6+, DOM Manipulation)
- **Storage:** Browser `localStorage`

---

## 📂 Project Structure
```text
├── images/      # Banner and product images
├── index.html   # Main markup, header, drawers, and footer
├── index.css    # Responsive styles, Flexbox/Grid layout, and drawers
└── index.js     # Product data, bag/wishlist logic, and LocalStorage sync
```

---

## 🖥️ Run Locally
```bash
git clone [https://github.com/siddharthjohare/01-myntra-clone-js.git](https://github.com/siddharthjohare/01-myntra-clone-js.git)
cd 01-myntra-clone-js
```
Open `index.html` in your browser (or use the **Live Server** extension in VS Code).

---

## 🔧 Future Improvements
- Add product search and category filters
- Add separate Wishlist and Checkout pages
- Add a screenshot or short demo GIF
