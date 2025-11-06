// =======================
//  LOADER (3 points animés)
// =======================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.style.opacity = "0";
    setTimeout(() => loader.style.display = "none", 400);
  }, 1200);
});

// =======================
//  MODE SOMBRE / CLAIR
// =======================
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark", themeToggle.checked);
});

// =======================
//  SLIDER DE BANNIÈRES
// =======================
const banners = document.querySelectorAll(".banner-slider img");
let currentBanner = 0;

function changeBanner() {
  banners[currentBanner].classList.remove("active");
  currentBanner = (currentBanner + 1) % banners.length;
  banners[currentBanner].classList.add("active");
}
setInterval(changeBanner, 5000);

// =======================
//  PANIER LATERAL
// =======================
const cartIcon = document.getElementById("cart-icon");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const closeCartBtn = document.getElementById("close-cart");

let cart = [];

cartIcon.addEventListener("click", () => {
  cartSidebar.classList.add("open");
});

closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
});

closeCartBtn.addEventListener("click", () => {
  cart.classList.remove("active"); // referme le panier
});

// Ajouter au panier
function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...product, quantity: 1});
  }
  updateCart();
}

// Supprimer un produit
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Mettre à jour le panier
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    count += item.quantity;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <p>${item.price} FCFA x ${item.quantity}</p>
        <button onclick="removeFromCart(${item.id})">Supprimer</button>
      </div>
    `;
    cartItems.appendChild(div);
  });

  cartTotal.textContent = total.toLocaleString() + " FCFA";
  cartCount.textContent = count;
}

// Commander via WhatsApp
document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) return alert("Votre panier est vide !");
  const message = cart.map(
    i => `${i.name} x${i.quantity} - ${i.price} FCFA`
  ).join("%0A");
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  window.open(`https://wa.me/23562047426?text=🛍️ Commande:%0A${message}%0A%0ATotal: ${total} FCFA`);
});

// =======================
//  CATALOGUE / PRODUITS
// =======================
const catalogueItems = document.querySelectorAll(".catalogue-item");
const productsSection = document.getElementById("products-section");
const categoryTitle = document.getElementById("category-title");
const productList = document.getElementById("product-list");

catalogueItems.forEach(item => {
  item.addEventListener("click", () => {
    const category = item.dataset.category;
    showProducts(category);
  });
});

function showProducts(category) {
  const selected = products[category];
  productsSection.classList.remove("hidden");
  categoryTitle.textContent = category.toUpperCase();
  productList.innerHTML = "";

  selected.forEach(prod => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${prod.image}" alt="${prod.name}">
      <h4>${prod.name}</h4>
      <p>${prod.price} FCFA</p>
      <button onclick="addToCart(${JSON.stringify(prod).replace(/"/g, '&quot;')})">Ajouter au panier</button>
      <button onclick="buyNow(${JSON.stringify(prod).replace(/"/g, '&quot;')})">Commander</button>
    `;
    productList.appendChild(card);

    // Animation au clic
    card.addEventListener("click", () => {
      card.classList.add("click-anim");
      setTimeout(() => card.classList.remove("click-anim"), 300);
    });
  });
}

// Commander directement un produit
function buyNow(product) {
  const message = `${product.name} - ${product.price} FCFA`;
  window.open(`https://wa.me/23562047426?text=Je veux acheter: ${message}`);
}

// =======================
//  CHANGEMENT DE LANGUE
// =======================
const langSelect = document.getElementById("langSelect");
langSelect.addEventListener("change", () => {
  const lang = langSelect.value;
  document.documentElement.lang = lang;
  // Simple traduction des titres principaux
  const translations = {
    fr: { home: "Accueil", catalogue: "Catalogue", collections: "Collections" },
    en: { home: "Home", catalogue: "Catalogue", collections: "Collections" },
    ar: { home: "الرئيسية", catalogue: "الكتالوج", collections: "المجموعات" }
  };
  const t = translations[lang];
  document.querySelector("nav ul li:nth-child(1) a").textContent = t.home;
  document.querySelector("nav ul li:nth-child(2) a").textContent = t.catalogue;
  document.querySelector("nav ul li:nth-child(3) a").textContent = t.collections;
}
);
