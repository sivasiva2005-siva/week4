// Mobile nav toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// Collections page logic
const searchInput = document.getElementById("searchInput");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const productList = document.getElementById("productList");
const chips = document.querySelectorAll(".chip");
const noResults = document.getElementById("noResults");

let activeCategory = "all";

function filterProducts() {
  if (!productList) return;

  const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";
  const maxPrice = priceRange ? parseInt(priceRange.value, 10) : 999999;

  let visibleCount = 0;

  const products = productList.querySelectorAll(".product-card");
  products.forEach((card) => {
    const name = card.dataset.name.toLowerCase();
    const category = card.dataset.category;
    const price = parseInt(card.dataset.price, 10);

    const matchSearch = name.includes(searchText);
    const matchCategory =
      activeCategory === "all" || category === activeCategory;
    const matchPrice = price <= maxPrice;

    if (matchSearch && matchCategory && matchPrice) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  if (noResults) {
    noResults.style.display = visibleCount === 0 ? "block" : "none";
  }
}

// Search input
if (searchInput) {
  searchInput.addEventListener("input", filterProducts);
}

// Price range
if (priceRange && priceValue) {
  priceValue.textContent = priceRange.value;
  priceRange.addEventListener("input", () => {
    priceValue.textContent = priceRange.value;
    filterProducts();
  });
}

// Category chips
if (chips.length > 0) {
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeCategory = chip.dataset.category;
      filterProducts();
    });
  });
}
