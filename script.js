// JSON data
const data = {
  categories: [
    { id: "pizza", name: "Pizza", icon: "photos/pizza.png" },
    { id: "burgers", name: "Burgers", icon: "photos/burger.png" },
    { id: "sushi", name: "Sushi", icon: "photos/sushi.webp" },
    { id: "indian", name: "Indian", icon: "photos/indian.webp" },
    { id: "chinese", name: "Chinese", icon: "photos/chinese.jpg" },
    { id: "desserts", name: "Desserts", icon: "photos/desserts.webp" }
  ],
  restaurants: [
    {
      id: "r1",
      name: "Pizza Palace",
      cuisines: ["Pizza", "Italian"],
      rating: 4.8,
      img: "photos/pizza_palace.jpg",
      desc: "Classic stone-baked pizzas with fresh toppings."
    },
    {
      id: "r2",
      name: "Burger Hub",
      cuisines: ["Burgers", "Fast Food"],
      rating: 4.6,
      img: "photos/Burger_hub.jpg",
      desc: "Juicy gourmet burgers and crispy fries."
    },
    {
      id: "r3",
      name: "Sushi World",
      cuisines: ["Sushi", "Japanese"],
      rating: 4.7,
      img: "photos/sushi_world.avif",
      desc: "Sushi and sashimi made by experienced chefs."
    },
    {
      id: "r4",
      name: "Spice Route",
      cuisines: ["Indian", "Curry"],
      rating: 4.5,
      img: "photos/spice_route.webp",
      desc: "Authentic Indian flavors, curries, and tandoor."
    }
  ],
  testimonials: [
    {
      name: "Anshuman Jha",
      text: "Foodie makes ordering food so easy and quick!",
      avatar: "photos/2. Food web.png"
    },
    {
      name: "Megha Jha",
      text: "Great selection of restaurants and amazing offers.",
      avatar: "photos/2. Food web.png"
    },
    {
      name: "Stuti",
      text: "Super user-friendly app. Love Foodie!",
      avatar: "photos/2. Food web.png"
    }
  ]
};

// ------------------ DOM ELEMENTS ------------------
const categoriesList = document.getElementById("categoriesList");
const categorySelect = document.getElementById("categorySelect");
const restaurantCards = document.getElementById("restaurantCards");
const testimonialsList = document.getElementById("testimonialsList");

// ------------------ CATEGORIES ------------------
data.categories.forEach(cat => {
  const el = document.createElement("div");
  el.className = "cat";
  el.dataset.cat = cat.id;
  el.innerHTML = `
    <img src="${cat.icon}" alt="${cat.name}">
    <p>${cat.name}</p>
  `;
  el.addEventListener("click", () => {
    filterByCategory(cat.id);
    highlightCategory(cat.id);
  });
  categoriesList.appendChild(el);

  const opt = document.createElement("option");
  opt.value = cat.id;
  opt.textContent = cat.name;
  categorySelect.appendChild(opt);
});

// ------------------ RESTAURANTS ------------------
function renderRestaurants(list) {
  restaurantCards.innerHTML = "";

  list.forEach(r => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${r.img}" alt="${r.name}">
      <div class="meta">
        <strong>${r.name}</strong>
        <div class="tags">${r.cuisines.join(", ")}</div>
        <div style="display:flex;justify-content:space-between;margin-top:10px">
          <div class="rating">★ ${r.rating}</div>
          <button class="btn" data-id="${r.id}">View</button>
        </div>
      </div>
    `;
    restaurantCards.appendChild(card);
  });

  document.querySelectorAll(".card .btn").forEach(btn => {
    btn.addEventListener("click", e => openModal(e.target.dataset.id));
  });
}

renderRestaurants(data.restaurants);

// ------------------ FILTER FIX (BIG FIX) ------------------
function filterByCategory(catId) {
  if (catId === "all") {
    renderRestaurants(data.restaurants);
    return;
  }

  const filtered = data.restaurants.filter(r =>
    r.cuisines.some(c => c.toLowerCase() === catId)
  );

  renderRestaurants(filtered);
}

// ------------------ CATEGORY HIGHLIGHT ------------------
function highlightCategory(catId) {
  document.querySelectorAll(".cat").forEach(el => {
    el.classList.toggle("active", el.dataset.cat === catId);
  });
}

// ------------------ TESTIMONIALS ------------------
data.testimonials.forEach(t => {
  const el = document.createElement("div");
  el.className = "test-card";
  el.innerHTML = `
    <p>"${t.text}"</p>
    <div class="test-meta">${t.name}</div>
  `;
  testimonialsList.appendChild(el);
});

// ------------------ SEARCH ------------------
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.toLowerCase();
  const category = categorySelect.value;

  const filtered = data.restaurants.filter(r => {
    const matchCategory =
      category === "all" ||
      r.cuisines.some(c => c.toLowerCase() === category);

    const matchSearch =
      r.name.toLowerCase().includes(query) ||
      r.cuisines.some(c => c.toLowerCase().includes(query));

    return matchCategory && matchSearch;
  });

  renderRestaurants(filtered);
});

// ENTER key support
searchInput.addEventListener("keydown", e => {
  if (e.key === "Enter") searchBtn.click();
});

// ------------------ MODAL ------------------
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
const closeModalBtn = document.getElementById("closeModal");

function openModal(id) {
  const r = data.restaurants.find(r => r.id === id);
  if (!r) return;

  modalContent.innerHTML = `
    <h2>${r.name}</h2>
    <img src="${r.img}" style="width:100%;border-radius:12px">
    <p style="margin-top:10px">${r.desc}</p>
    <div class="rating">★ ${r.rating}</div>
  `;
  modal.classList.add("open");
}

closeModalBtn.addEventListener("click", () => {
  modal.classList.remove("open");
});

modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.remove("open");
});
