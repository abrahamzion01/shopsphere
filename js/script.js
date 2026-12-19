/* =====================================================================
   ShopSphere — Vanilla JavaScript interactions
   1. Product data + rendering
   2. Category filter
   3. Add-to-cart (cart count, offcanvas cart, total, checkout)
   4. Dark mode toggle
   5. Newsletter form validation
   6. Scroll-to-top button
   ===================================================================== */
"use strict";

/* ---------------------------------------------------------- *
 *  1. PRODUCT DATA
 * ---------------------------------------------------------- */
const products = [
  { id: 1, name: "Wireless Headphones X9", price: 89.99, rating: 4.7, category: "electronics", tag: "Best Seller", img: "https://picsum.photos/seed/headphones/600/400" },
  { id: 2, name: "Smart Watch Pro", price: 149.99, rating: 4.6, category: "electronics", tag: "New", img: "https://picsum.photos/seed/watch/600/400" },
  { id: 3, name: "Classic Canvas Sneakers", price: 59.99, rating: 4.5, category: "fashion", tag: null, img: "https://picsum.photos/seed/sneakers/600/400" },
  { id: 4, name: "Organic Cotton Tee Pack", price: 34.99, rating: 4.4, category: "fashion", tag: "Sale", img: "https://picsum.photos/seed/tshirt/600/400" },
  { id: 5, name: "Nordic Table Lamp", price: 44.99, rating: 4.8, category: "home", tag: null, img: "https://picsum.photos/seed/lamp/600/400" },
  { id: 6, name: "Ceramic Plant Pot Set", price: 27.99, rating: 4.3, category: "home", tag: "Eco", img: "https://picsum.photos/seed/pot/600/400" },
  { id: 7, name: "Noise-Cancelling Earbuds", price: 69.99, rating: 4.7, category: "electronics", tag: "Hot", img: "https://picsum.photos/seed/earbuds/600/400" },
  { id: 8, name: "Leather Weekender Bag", price: 119.99, rating: 4.6, category: "fashion", tag: null, img: "https://picsum.photos/seed/bag/600/400" },
];

const cart = {}; // { productId: quantity }

/* ---------------------------------------------------------- *
 *  1b. RENDER PRODUCT GRID
 * ---------------------------------------------------------- */
function renderProducts(filter = "all") {
  const grid = document.getElementById("productGrid");
  const filtered = filter === "all" ? products : products.filter((p) => p.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-12 text-center text-secondary py-5">
      <i class="bi bi-emoji-frown display-4"></i>
      <p class="mt-3 mb-0">No products found in this category.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
    <div class="col-sm-6 col-lg-3">
      <div class="card product-card h-100 shadow-sm">
        <div class="position-relative">
          <img src="${p.img}" class="card-img-top" alt="${p.name}" loading="lazy" />
          ${p.tag ? `<span class="badge bg-danger position-absolute top-0 start-0 m-2">${p.tag}</span>` : ""}
        </div>
        <div class="card-body d-flex flex-column">
          <div class="text-warning small mb-1">${"★".repeat(Math.round(p.rating))}<span class="text-secondary ms-1">${p.rating.toFixed(1)}</span></div>
          <h6 class="card-title fw-semibold">${p.name}</h6>
          <div class="mt-auto d-flex align-items-center justify-content-between pt-2">
            <span class="fs-5 fw-bold text-primary">$${p.price.toFixed(2)}</span>
            <button class="btn btn-primary btn-sm add-to-cart" data-id="${p.id}">
              <i class="bi bi-cart-plus me-1"></i>Add
            </button>
          </div>
        </div>
      </div>
    </div>`
    )
    .join("");

  // Attach listeners to the freshly added buttons
  grid.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(parseInt(btn.dataset.id, 10)));
  });
}

/* ---------------------------------------------------------- *
 *  2. CATEGORY FILTER
 * ---------------------------------------------------------- */
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
  });
});

/* ---------------------------------------------------------- *
 *  3. ADD TO CART / CART LOGIC
 * ---------------------------------------------------------- */
function addToCart(productId) {
  cart[productId] = (cart[productId] || 0) + 1;
  updateCartUI();
  showToast(`Added "${getProduct(productId).name}" to cart! 🛒`);
}

function getProduct(id) {
  return products.find((p) => p.id === id);
}

function cartItems() {
  return Object.entries(cart).map(([id, qty]) => ({ product: getProduct(Number(id)), qty }));
}

function cartTotal() {
  return cartItems().reduce((sum, { product, qty }) => sum + product.price * qty, 0);
}

function updateCartUI() {
  // Badge count
  const totalQty = cartItems().reduce((sum, { qty }) => sum + qty, 0);
  const badge = document.getElementById("cartCount");
  badge.textContent = totalQty;
  badge.style.display = totalQty > 0 ? "inline-block" : "none";

  // Offcanvas list
  const list = document.getElementById("cartItems");
  if (totalQty === 0) {
    list.innerHTML = `<li class="list-group-item text-secondary">Your cart is empty. Add some products! 😊</li>`;
  } else {
    list.innerHTML = cartItems()
      .map(
        ({ product, qty }) => `
      <li class="list-group-item d-flex align-items-center gap-3">
        <img src="${product.img}" alt="${product.name}" width="56" height="40" class="rounded object-fit-cover" />
        <div class="flex-grow-1">
          <div class="fw-semibold small">${product.name}</div>
          <div class="text-secondary small">$${product.price.toFixed(2)} × ${qty}</div>
        </div>
        <div class="d-flex align-items-center gap-2">
          <button class="btn btn-sm btn-outline-secondary dec-qty" data-id="${product.id}" aria-label="Decrease quantity">−</button>
          <span class="badge bg-secondary">${qty}</span>
          <button class="btn btn-sm btn-outline-primary inc-qty" data-id="${product.id}" aria-label="Increase quantity">+</button>
          <button class="btn btn-sm btn-outline-danger remove-item" data-id="${product.id}" aria-label="Remove item"><i class="bi bi-trash3"></i></button>
        </div>
      </li>`
      )
      .join("");

    list.querySelectorAll(".inc-qty").forEach((b) =>
      b.addEventListener("click", () => {
        cart[Number(b.dataset.id)] += 1;
        updateCartUI();
      })
    );
    list.querySelectorAll(".dec-qty").forEach((b) =>
      b.addEventListener("click", () => {
        cart[Number(b.dataset.id)] -= 1;
        if (cart[Number(b.dataset.id)] <= 0) delete cart[Number(b.dataset.id)];
        updateCartUI();
      })
    );
    list.querySelectorAll(".remove-item").forEach((b) =>
      b.addEventListener("click", () => {
        delete cart[Number(b.dataset.id)];
        updateCartUI();
      })
    );
  }

  // Total + checkout button
  document.getElementById("cartTotal").textContent = `$${cartTotal().toFixed(2)}`;
  document.getElementById("checkoutBtn").disabled = totalQty === 0;
}

/* Checkout button -> fake success flow */
document.getElementById("checkoutBtn").addEventListener("click", () => {
  showToast("Order placed! 🎉 (demo purchase)");
  const list = document.getElementById("cartItems");
  list.innerHTML = `<li class="list-group-item text-success">
    <i class="bi bi-check-circle me-2"></i>Thanks for shopping! Your order is on its way.
  </li>`;
  document.getElementById("cartTotal").textContent = "$0.00";
  document.getElementById("checkoutBtn").disabled = true;
});

/* ---------------------------------------------------------- *
 *  4. TOAST HELPER
 * ---------------------------------------------------------- */
function showToast(message) {
  const body = document.getElementById("toastBody");
  body.textContent = message;
  const toastEl = document.getElementById("notifyToast");
  const toast = new bootstrap.Toast(toastEl, { delay: 2500 });
  toast.show();
}

/* ---------------------------------------------------------- *
 *  5. DARK MODE TOGGLE
 * ---------------------------------------------------------- */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Load saved preference (default to light)
const savedTheme = localStorage.getItem("shopsphere-theme") || "light";
document.documentElement.setAttribute("data-bs-theme", savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-bs-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-bs-theme", next);
  localStorage.setItem("shopsphere-theme", next);
  updateThemeIcon(next);
  showToast(next === "dark" ? "Dark mode enabled 🌙" : "Light mode enabled ☀️");
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars";
}

/* ---------------------------------------------------------- *
 *  6. NEWSLETTER FORM VALIDATION (vanilla JS)
 * ---------------------------------------------------------- */
const form = document.getElementById("newsletterForm");
const nameInput = document.getElementById("nlName");
const emailInput = document.getElementById("nlEmail");
const termsCheck = document.getElementById("nlTerms");

function setInvalid(input, isInvalid) {
  input.classList.toggle("is-invalid", isInvalid);
}

function validateName() {
  const ok = nameInput.value.trim().length >= 2;
  setInvalid(nameInput, !ok);
  return ok;
}

function validateEmail() {
  const value = emailInput.value.trim();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  setInvalid(emailInput, !ok);
  return ok;
}

function validateTerms() {
  const ok = termsCheck.checked;
  termsCheck.closest(".form-check").classList.toggle("is-invalid", !ok);
  const err = document.getElementById("nlTermsError");
  err.style.display = ok ? "none" : "block";
  return ok;
}

// Live validation: clear error as soon as user fixes the field
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
termsCheck.addEventListener("change", validateTerms);

form.addEventListener("submit", (e) => {
  e.preventDefault(); // prevent page reload

  const nameOk = validateName();
  const emailOk = validateEmail();
  const termsOk = validateTerms();

  if (!nameOk || !emailOk || !termsOk) {
    showToast("Please fix the errors in the form above. ⚠️");
    return;
  }

  // Success
  document.getElementById("nlSuccess").style.display = "block";
  showToast("Subscription successful! 🎉");
  form.reset();
  setInvalid(nameInput, false);
  setInvalid(emailInput, false);
  termsCheck.closest(".form-check").classList.remove("is-invalid");
  document.getElementById("nlTermsError").style.display = "none";

  // Hide the success message again after a few seconds
  setTimeout(() => {
    document.getElementById("nlSuccess").style.display = "none";
  }, 5000);
});

/* ---------------------------------------------------------- *
 *  7. SCROLL-TO-TOP BUTTON
 * ---------------------------------------------------------- */
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  scrollTopBtn.style.display = window.scrollY > 300 ? "inline-block" : "none";
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------------------------------------------------------- *
 *  INIT
 * ---------------------------------------------------------- */
renderProducts();
updateCartUI();
