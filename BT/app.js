const products = [
  { id: 1, name: "Tai nghe Bluetooth TWS", price: 320000 },
  { id: 2, name: "Bàn phím cơ 87 phím", price: 790000 },
  { id: 3, name: "Chuột không dây", price: 450000 },
  { id: 4, name: "USB 64GB", price: 120000 },
  { id: 5, name: "Đế tản nhiệt laptop", price: 210000 },
  { id: 6, name: "Cáp Type-C", price: 80000 }
];

let cart = [];

const money = (n) => n.toLocaleString("vi-VN") + " VNĐ";

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem("cart"));
    cart = Array.isArray(data) ? data : [];
  } catch {
    cart = [];
    localStorage.removeItem("cart");
  }
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.productId === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({
      productId: id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  refreshUI();
}

function updateQuantity(id, step) {
  const item = cart.find(i => i.productId === id);
  if (!item) return;

  item.quantity += step;

  if (item.quantity <= 0) {
    cart = cart.filter(i => i.productId !== id);
  }

  refreshUI();
}

function removeItem(id) {
  if (!confirm("Bạn muốn xóa sản phẩm này?")) return;
  cart = cart.filter(i => i.productId !== id);
  refreshUI();
}

function clearCart() {
  if (!confirm("Xóa toàn bộ giỏ hàng?")) return;
  cart = [];
  refreshUI();
}

function showProducts() {
  const wrap = document.getElementById("products-grid");
  wrap.innerHTML = products.map(p => `
    <div class="card">
      <h3>${p.name}</h3>
      <p>${money(p.price)}</p>
      <button onclick="addToCart(${p.id})">Thêm</button>
    </div>
  `).join("");
}

function showCart() {
  const tbody = document.getElementById("cart-tbody");
  const empty = document.getElementById("cart-empty");

  if (cart.length === 0) {
    tbody.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");

  tbody.innerHTML = cart.map(i => `
    <tr>
      <td>${i.name}</td>
      <td class="right">${money(i.price)}</td>
      <td class="center">
        <button onclick="updateQuantity(${i.productId}, -1)">-</button>
        ${i.quantity}
        <button onclick="updateQuantity(${i.productId}, 1)">+</button>
      </td>
      <td class="right">${money(i.price * i.quantity)}</td>
      <td class="center">
        <button onclick="removeItem(${i.productId})">Xóa</button>
      </td>
    </tr>
  `).join("");
}

function showStats() {
  let lines = cart.length;
  let qty = 0;
  let total = 0;

  cart.forEach(i => {
    qty += i.quantity;
    total += i.price * i.quantity;
  });

  document.getElementById("stat-lines").innerText = lines;
  document.getElementById("stat-qty").innerText = qty;
  document.getElementById("stat-total").innerText = money(total);

  document.getElementById("cart-lines-badge").innerText = lines + " dòng";
  document.getElementById("cart-qty-badge").innerText = qty + " món";
}

function refreshUI() {
  saveCart();
  showCart();
  showStats();
}

document.getElementById("clear-cart-btn").onclick = clearCart;

loadCart();
showProducts();
refreshUI();