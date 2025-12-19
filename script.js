// JSON data
const data = {
  "categories": [
    {"id":"pizza","name":"Pizza","icon":"photos/pizza.png"},
    {"id":"burgers","name":"Burgers","icon":"photos/burger.png"},
    {"id":"sushi","name":"Sushi","icon":"photos/sushi.webp"},
    {"id":"indian","name":"Indian","icon":"photos/indian.webp"},
    {"id":"chinese","name":"Chinese","icon":"photos/chinese.jpg"},
    {"id":"desserts","name":"Desserts","icon":"photos/desserts.webp"}
  ],
  "restaurants": [
    {"id":"r1","name":"Pizza Palace","cuisines":["Pizza","Italian"],"rating":4.8,"img":"photos/pizza_palace.jpg","desc":"Classic stone-baked pizzas with fresh toppings."},
    {"id":"r2","name":"Burger Hub","cuisines":["Burgers","Fast Food"],"rating":4.6,"img":"photos/Burger_hub.jpg","desc":"Juicy gourmet burgers and crispy fries."},
    {"id":"r3","name":"Sushi World","cuisines":["Sushi","Japanese"],"rating":4.7,"img":"photos/sushi_world.avif","desc":"Sushi and sashimi made by experienced chefs."},
    {"id":"r4","name":"Spice Route","cuisines":["Indian","Curry"],"rating":4.5,"img":"photos/spice_route.webp","desc":"Authentic Indian flavors, curries, and tandoor."}
  ],
  "testimonials": [
    {"name":"Anshuman Jha","text":"Foodie makes ordering food so easy and quick! The delivery is always on time and the food is hot.","avatar":"photos/2. Food web.png"},
    {"name":"Megha Jha","text":"Great selection of restaurants and amazing offers. Highly recommend to all food lovers!","avatar":"photos/2. Food web.png"},
    {"name":"Stuti","text":"The app is super user-friendly and the customer support is fantastic. Love Foodie!","avatar":"photos/2. Food web.png"}
  ]
};

// --- Populate Categories ---
const categoriesList = document.getElementById('categoriesList');
const categorySelect = document.getElementById('categorySelect');

data.categories.forEach(cat => {
  // Category card
  const el = document.createElement('div');
  el.className = 'cat';
  el.dataset.cat = cat.id;
  el.innerHTML = `<img src="${cat.icon}" alt="${cat.name}"/><p>${cat.name}</p>`;
  el.addEventListener('click', () => { filterByCategory(cat.id); highlightCategory(cat.id); });
  categoriesList.appendChild(el);

  // Dropdown option
  const opt = document.createElement('option');
  opt.value = cat.id;
  opt.textContent = cat.name;
  categorySelect.appendChild(opt);
});

// --- Populate Restaurants ---
const restaurantCards = document.getElementById('restaurantCards');

function renderRestaurants(list){
  restaurantCards.innerHTML = '';
  list.forEach(r => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img loading="lazy" src="${r.img}" alt="${r.name}">
      <div class="meta">
        <strong>${r.name}</strong>
        <div class="tags">${r.cuisines.join(', ')}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">
          <div class="rating">★ ${r.rating}</div>
          <button class="btn" data-id="${r.id}">View</button>
        </div>
      </div>
    `;
    restaurantCards.appendChild(card);
  });

  // View button click for modal
  document.querySelectorAll('.card .btn').forEach(b => b.addEventListener('click', e => {
    const id = e.currentTarget.dataset.id;
    openModal(id);
  }));
}
renderRestaurants(data.restaurants);

// --- Filter by Category ---
function filterByCategory(catId){
  if(catId === 'all'){
    renderRestaurants(data.restaurants);
  } else {
    const filtered = data.restaurants.filter(r => r.cuisines.includes(catId));
    renderRestaurants(filtered);
  }
}

// Highlight selected category card
function highlightCategory(catId){
  document.querySelectorAll('.cat').forEach(el => {
    if(el.dataset.cat === catId) el.style.transform = 'translateY(-6px)';
    else el.style.transform = 'translateY(0)';
  });
}

// --- Populate Testimonials ---
const testimonialsList = document.getElementById('testimonialsList');
data.testimonials.forEach(t => {
  const el = document.createElement('div');
  el.className = 'test-card';
  el.innerHTML = `<p>"${t.text}"</p><div class="test-meta">${t.name}</div>`;
  testimonialsList.appendChild(el);
});

// --- Search & Filter ---
document.getElementById('searchBtn').addEventListener('click', () => {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const category = document.getElementById('categorySelect').value;

  const filtered = data.restaurants.filter(r => {
    const inCategory = category === "all" || r.cuisines.includes(category);
    const inName = r.name.toLowerCase().includes(query) || r.cuisines.some(c => c.toLowerCase().includes(query));
    return inCategory && inName;
  });

  renderRestaurants(filtered);
});

// --- Modal for Restaurant Details ---
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModalBtn = document.getElementById('closeModal');

function openModal(id){
  const r = data.restaurants.find(r => r.id === id);
  if(!r) return;
  modalContent.innerHTML = `
    <h2>${r.name}</h2>
    <img src="${r.img}" style="width:100%; max-height:200px; object-fit:cover; border-radius:12px"/>
    <p style="margin-top:12px">${r.desc}</p>
    <div style="font-weight:700; margin-top:6px">Cuisines: ${r.cuisines.join(', ')}</div>
    <div style="margin-top:6px" class="rating">Rating: ★ ${r.rating}</div>
  `;
  modal.classList.add('open');
}

closeModalBtn.addEventListener('click', () => {
  modal.classList.remove('open');
});

// Close modal on clicking outside
modal.addEventListener('click', e => {
  if(e.target === modal) modal.classList.remove('open');
});
