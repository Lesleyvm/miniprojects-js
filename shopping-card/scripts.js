

// DATA
const products = [
    { id: 1, name: "Laptop", price: 899, category: "Electronics", inStock: true },
    { id: 2, name: "Headphones", price: 79, category: "Electronics", inStock: true },
    { id: 3, name: "USB Cable", price: 12, category: "Electronics", inStock: false },
    { id: 4, name: "T-shirt", price: 20, category: "Clothing", inStock: true },
    { id: 5, name: "Jeans", price: 45, category: "Clothing", inStock: true }
  ];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const sortPriceBtn = document.getElementById("sortPrice");
  
// --- RENDER FUNCTIE ---
function renderProducts(list) {
    productList.innerHTML = ""; // eerst leegmaken
  
    list.forEach(product => {
      const card = createProductCard(product);
      productList.appendChild(card);
    });
  }
  
  
  // --- CARD GENERATOR ---
  function createProductCard(product) {
    const div = document.createElement("div");
    div.className = "product-card";
  
    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>€${product.price}</p>
      <p>${product.category}</p>
      <p>${product.inStock ? "Op voorraad" : "Niet op voorraad"}</p>
    `;
  
    return div;
  }
  
  // --- FILTER FUNCTIE ---
  function filterByCategory(category) {
    if (category === "All") {
      return products;
    }
  
    return products.filter(p => p.category === category);
  }
  
  // --- SORT FUNCTIE ---
  function sortByPrice(list) {
    return list.slice().sort((a, b) => a.price - b.price);
  }
  
  // --- EVENT LISTENERS ---
  // 1. Categorie wisselen
  categoryFilter.addEventListener("change", () => {
    const filtered = filterByCategory(categoryFilter.value);
    renderProducts(filtered);
  });
  
  // 2. Sorteren op prijs
  sortPriceBtn.addEventListener("click", () => {
    const filtered = filterByCategory(categoryFilter.value);
    const sorted = sortByPrice(filtered);
    renderProducts(sorted);
  });
  
  // --- INITIAL LOAD ---
  renderProducts(products);