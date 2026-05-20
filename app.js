const products = [
  {
    id: 1,
    name: "Men's Hoodie",
    price: "$49",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 2,
    name: "Women's Jacket",
    price: "$79",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  },
  {
    id: 3,
    name: "Casual T-Shirt",
    price: "$25",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
  }
];

const container = document.getElementById("products");

products.forEach(product => {
  container.innerHTML += `
    <div class="card">
      <img src="${product.image}" alt="${product.name}">
      <div class="card-content">
        <h3>${product.name}</h3>
        <p class="price">${product.price}</p>
      </div>
    </div>
  `;
});
