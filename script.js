let cart = [];
let total = 0;

// Generate 50 products dynamically
const products = [];
for (let i = 1; i <= 50; i++) {
  products.push({
    id: i,
    name: `Product ${i}`,
    price: (Math.random() * 100 + 10).toFixed(2),
    image: `https://picsum.photos/200/200?random=${i}`
  });
}

const productContainer = document.getElementById("product-container");

function displayProducts(list) {
  productContainer.innerHTML = "";
  list.forEach(product => {
    const item = document.createElement("div");
    item.className = "item";
    item.dataset.name = product.name;
    item.dataset.price = product.price;

    item.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h2>${product.name}</h2>
      <div class="price">$${product.price}</div>
      <button class="addCart" onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productContainer.appendChild(item);
  });
}

displayProducts(products);

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  total += parseFloat(product.price);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("listProduct");
  cartItems.innerHTML = "";
  cart.forEach(item => {
    const cartItem = document.createElement("div");
    cartItem.textContent = `${item.name} - $${item.price}`;
    cartItems.appendChild(cartItem);
  });
  document.getElementById("cart-total").textContent = `Total: $${total.toFixed(2)}`;
  document.getElementById("cart-count").textContent = cart.length;
}

function checkout() {
  alert(`Thank you for your purchase! Your total is $${total.toFixed(2)}`);
  cart = [];
  total = 0;
  updateCart();
}

function toggleCart() {
  const cartElement = document.getElementById('cart');
  cartElement.style.display = cartElement.style.display === 'none' || cartElement.style.display === '' ? 'block' : 'none';
}

