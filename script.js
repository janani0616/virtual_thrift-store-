const products = [
  { id: 1, name: "Denim Jacket", price: 1200, category: "clothing", condition: "Like New", co2: 8, img: "https://via.placeholder.com/250" },
  { id: 2, name: "Classic Novel", price: 300, category: "books", condition: "Good", co2: 3, img: "https://via.placeholder.com/250" },
  { id: 3, name: "Leather Belt", price: 500, category: "accessories", condition: "Rare", co2: 5, img: "https://via.placeholder.com/250" }
];

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const productList = document.getElementById("productList");
const wishlistCount = document.getElementById("wishlistCount");

function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach(item => {
    productList.innerHTML += `
      <div class="card">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <span class="badge">${item.condition}</span>
        <p class="price">₹${item.price}</p>
        <p>🌱 Saved ${item.co2}kg CO₂</p>
        <button onclick="addToWishlist(${item.id})">❤️ Save</button>
      </div>
    `;
  });
}

function addToWishlist(id) {
  if (!wishlist.includes(id)) {
    wishlist.push(id);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlist();
  }
}

function updateWishlist() {
  wishlistCount.textContent = wishlist.length;
}

document.getElementById("categoryFilter").addEventListener("change", filterProducts);
document.getElementById("priceFilter").addEventListener("input", filterProducts);

function filterProducts() {
  const category = categoryFilter.value;
  const price = priceFilter.value;
  priceValue.textContent = "₹" + price;

  const filtered = products.filter(p =>
    (category === "all" || p.category === category) &&
    p.price <= price
  );

  displayProducts(filtered);
}

updateWishlist();
displayProducts(products);
