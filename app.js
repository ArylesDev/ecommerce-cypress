// ================================
// GESTION DU PANIER (localStorage)
// ================================

// Récupère le panier depuis le localStorage, ou un tableau vide si rien
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Sauvegarde le panier dans le localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ================================
// PAGE PRODUITS
// ================================

// Ajoute un produit au panier
function addToCart(name, price) {
  const cart = getCart();

  // Vérifie si le produit est déjà dans le panier
  const existing = cart.find((item) => item.name === name);

  if (existing) {
    existing.quantity += 1; // On augmente la quantité
  } else {
    cart.push({ name, price, quantity: 1 }); // Nouveau produit
  }

  saveCart(cart);
  updateCartCount();
  showNotification(name);
}

// Met à jour le compteur dans le header
function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  const counter = document.getElementById("cart-count");
  if (counter) counter.textContent = total;
}

// Affiche une petite notification après ajout
function showNotification(name) {
  const notif = document.createElement("div");
  notif.textContent = `✅ ${name} ajouté au panier !`;
  notif.style.cssText = `
    position: fixed; bottom: 24px; right: 24px;
    background: #27ae60; color: white;
    padding: 12px 24px; border-radius: 8px;
    font-size: 1rem; z-index: 999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  `;
  notif.setAttribute("data-testid", "notification");
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 2500);
}

// ================================
// PAGE PANIER
// ================================

function renderCart() {
  const cart = getCart();
  const cartEmpty = document.getElementById("cart-empty");
  const cartContent = document.getElementById("cart-content");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.querySelector('[data-testid="cart-total"]');

  if (!cartItems) return; // On n'est pas sur la page panier

  if (cart.length === 0) {
    cartEmpty.style.display = "block";
    cartContent.style.display = "none";
    return;
  }

  cartEmpty.style.display = "none";
  cartContent.style.display = "block";

  // Génère les lignes du tableau
  cartItems.innerHTML = cart
    .map(
      (item, index) => `
    <tr data-testid="cart-item-${index}">
      <td>${item.name}</td>
      <td>${item.price.toFixed(2)} €</td>
      <td>
        <input 
          type="number" 
          value="${item.quantity}" 
          min="1"
          data-testid="quantity-${index}"
          onchange="updateQuantity(${index}, this.value)"
          style="width: 60px; padding: 4px; border-radius: 4px; border: 1px solid #ddd;"
        />
      </td>
      <td data-testid="item-total-${index}">${(item.price * item.quantity).toFixed(2)} €</td>
      <td>
        <button 
          class="btn-remove" 
          data-testid="remove-item-${index}"
          onclick="removeFromCart(${index})">
          Supprimer
        </button>
      </td>
    </tr>
  `,
    )
    .join("");

  // Calcule le total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `${total.toFixed(2)} €`;
}

function updateQuantity(index, value) {
  const cart = getCart();
  cart[index].quantity = parseInt(value);
  saveCart(cart);
  renderCart();
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
}

// ================================
// PAGE CHECKOUT
// ================================

function renderOrderSummary() {
  const cart = getCart();
  const orderItems = document.getElementById("order-items");
  const orderTotal = document.querySelector('[data-testid="order-total"]');

  if (!orderItems) return; // On n'est pas sur la page checkout

  orderItems.innerHTML = cart
    .map(
      (item) => `
    <p>${item.name} x${item.quantity} — ${(item.price * item.quantity).toFixed(2)} €</p>
  `,
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (orderTotal) orderTotal.textContent = `${total.toFixed(2)} €`;
}

function submitOrder() {
  const firstname = document.getElementById("firstname").value.trim();
  const lastname = document.getElementById("lastname").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();

  let valid = true;

  // Reset des erreurs
  document.querySelector('[data-testid="error-firstname"]').textContent = "";
  document.querySelector('[data-testid="error-lastname"]').textContent = "";
  document.querySelector('[data-testid="error-email"]').textContent = "";
  document.querySelector('[data-testid="error-address"]').textContent = "";

  // Validation
  if (!firstname) {
    document.querySelector('[data-testid="error-firstname"]').textContent =
      "Le prénom est requis";
    valid = false;
  }
  if (!lastname) {
    document.querySelector('[data-testid="error-lastname"]').textContent =
      "Le nom est requis";
    valid = false;
  }
  if (!email || !email.includes("@")) {
    document.querySelector('[data-testid="error-email"]').textContent =
      "Email invalide";
    valid = false;
  }
  if (!address) {
    document.querySelector('[data-testid="error-address"]').textContent =
      "L'adresse est requise";
    valid = false;
  }

  if (!valid) return;

  // Commande confirmée
  document.querySelector(".checkout-container").style.display = "none";
  document.getElementById("order-success").style.display = "block";
  localStorage.removeItem("cart"); // Vide le panier
}

// ================================
// INITIALISATION
// ================================

// Ces fonctions s'exécutent au chargement de chaque page
updateCartCount();
renderCart();
renderOrderSummary();
