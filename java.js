// Sélection des éléments
const plusBtns = document.querySelectorAll(".plus-btn");
const minusBtns = document.querySelectorAll(".minus-btn");
const deleteBtns = document.querySelectorAll(".delete-btn");
const likeBtns = document.querySelectorAll(".like-btn");
const totalPrice = document.getElementById("total-price");

// 🔄 Fonction de mise à jour du prix total
function updateTotal() {
  let total = 0;

  const items = document.querySelectorAll(".cart-item");

  items.forEach(item => {
    const price = parseFloat(item.querySelector(".unit-price").innerText);
    const quantity = parseInt(item.querySelector(".quantity").innerText);
    total += price * quantity;
  });

  totalPrice.innerText = total + " €";
}

// ➕ Boutons "+"
plusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.parentElement.querySelector(".quantity");
    quantityEl.innerText = parseInt(quantityEl.innerText) + 1;
    updateTotal();
  });
});

// ➖ Boutons "-"
minusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantityEl.innerText);

    if (quantity > 1) {
      quantityEl.innerText = quantity - 1;
      updateTotal();
    }
  });
});

// ❌ Supprimer un article
deleteBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".cart-item").remove();
    updateTotal();
  });
});

// ❤️ Aimer un article
likeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
  });
});

.like-btn {
  color: grey;
  cursor: pointer;
}

.like-btn.liked {
  color: red;
}

<div class="cart-item">
  <span class="unit-price">100</span>
  <div>
    <button class="minus-btn">-</button>
    <span class="quantity">1</span>
    <button class="plus-btn">+</button>
  </div>
  <button class="delete-btn">🗑️</button>
  <i class="like-btn">❤️</i>
</div>


