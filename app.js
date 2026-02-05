// IIFE Structure
(function () {

  // -----------------------------
  // Data (you can replace with your own)
  // -----------------------------
  const recipes = [
    {
      id: 1,
      title: "Pasta Alfredo",
      ingredients: ["pasta", "cream", "cheese"],
      steps: "Boil pasta, mix cream and cheese...",
    },
    {
      id: 2,
      title: "Veg Sandwich",
      ingredients: ["bread", "lettuce", "tomato"],
      steps: "Add veggies between bread slices...",
    },
    {
      id: 3,
      title: "Fruit Salad",
      ingredients: ["apple", "banana", "grapes"],
      steps: "Cut fruits and mix...",
    },
  ];

  // -----------------------------
  // DOM Elements
  // -----------------------------
  const container = document.getElementById("recipes-container");
  const searchInput = document.getElementById("search-input");
  const favFilter = document.getElementById("fav-filter");
  const recipeCounter = document.getElementById("recipe-counter");

  // -----------------------------
  // Local Storage Helpers
  // -----------------------------
  function getFavorites() {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  }

  function saveFavorites(favs) {
    localStorage.setItem("favorites", JSON.stringify(favs));
  }

  // -----------------------------
  // Rendering Logic
  // -----------------------------
  function renderRecipes(list) {
    container.innerHTML = "";

    list.forEach((r) => {
      const card = document.createElement("div");
      card.className = "recipe-card";

      const heart = document.createElement("span");
      heart.className = "heart";
      heart.innerHTML = "❤️";

      if (getFavorites().includes(r.id)) {
        heart.classList.add("active");
      }

      heart.addEventListener("click", () => toggleFavorite(r.id));

      card.innerHTML = `
        <h3>${r.title}</h3>
        <p><strong>Ingredients:</strong> ${r.ingredients.join(", ")}</p>
        <span class="expand-btn">Show Steps</span>
        <p class="steps" style="display:none;">${r.steps}</p>
      `;

      card.appendChild(heart);

      // Expand steps
      card.querySelector(".expand-btn").addEventListener("click", (e) => {
        const stepBox = card.querySelector(".steps");
        stepBox.style.display = stepBox.style.display === "none" ? "block" : "none";
        e.target.textContent =
          stepBox.style.display === "none" ? "Show Steps" : "Hide Steps";
      });

      container.appendChild(card);
    });

    updateCounter(list.length);
  }

  // -----------------------------
  // Favorites Logic
  // -----------------------------
  function toggleFavorite(id) {
    let favs = getFavorites();

    if (favs.includes(id)) {
      favs = favs.filter((f) => f !== id);
    } else {
      favs.push(id);
    }

    saveFavorites(favs);
    applyFilters();
  }

  // -----------------------------
  // Counter
  // -----------------------------
  function updateCounter(count) {
    recipeCounter.textContent = `Showing ${count} of ${recipes.length} recipes`;
  }

  // -----------------------------
  // Search + Favorites Filter (Combined)
  // -----------------------------
  function applyFilters() {
    const search = searchInput.value.toLowerCase();
    const favOnly = favFilter.checked;
    const favorites = getFavorites();

    let filtered = recipes.filter((r) => {
      const matchesSearch =
        r.title.toLowerCase().includes(search) ||
        r.ingredients.join(" ").toLowerCase().includes(search);

      const matchesFav = favOnly ? favorites.includes(r.id) : true;

      return matchesSearch && matchesFav;
    });

    renderRecipes(filtered);
  }

  // -----------------------------
  // Debounce Function
  // -----------------------------
  function debounce(fn, delay) {
    let timer;
    return function () {
      clearTimeout(timer);
      timer = setTimeout(() => fn(), delay);
    };
  }

  const debouncedSearch = debounce(applyFilters, 300);

  // -----------------------------
  // Events
  // -----------------------------
  searchInput.addEventListener("input", debouncedSearch);
  favFilter.addEventListener("change", applyFilters);

  // -----------------------------
  // Initial Load
  // -----------------------------
  renderRecipes(recipes);

})();
