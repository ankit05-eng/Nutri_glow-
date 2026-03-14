/* ============================================================
   DIETARY RECIPE FINDER — script.js  (Advanced Edition)
   Features:
   - User login/register (localStorage)
   - Favorites / bookmarks
   - Recipe ratings & reviews
   - Calorie & nutrition info on cards + detail
   - Weekly meal planner
   - Add custom recipes
   - Advanced filters: category, prep time, difficulty
   - Ingredient-based search
   - Random recipe picker
   - Print recipe
   - Social media sharing (Twitter, Facebook, WhatsApp, Instagram, copy)
   - Photo click → share overlay
   - Dark mode toggle
   - Animated page transitions
   - LocalStorage persistence for all data
   ============================================================ */

/* ============================================================
   RECIPE DATA
   ============================================================ */
const BASE_RECIPES = [
  {
    id: 'r1',
    name: "Vegetable Salad",
    category: "Vegetarian",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
    prepTime: 10, difficulty: "Easy",
    calories: 180, protein: 4, carbs: 22, fat: 9,
    ingredients: ["2 Tomatoes","1 Cucumber","2 Carrots","2 tbsp Olive Oil","Salt & Pepper","Fresh Lemon Juice"],
    steps: ["Wash all vegetables thoroughly under cold water.","Dice tomatoes and cucumber into bite-sized pieces.","Peel and julienne the carrots.","Combine all vegetables in a large bowl.","Drizzle with olive oil and fresh lemon juice.","Season, toss gently and serve."]
  },
  {
    id: 'r2',
    name: "Grilled Chicken",
    category: "High Protein",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80",
    prepTime: 25, difficulty: "Medium",
    calories: 320, protein: 46, carbs: 2, fat: 14,
    ingredients: ["2 Chicken Breasts","1 tsp Salt","1 tsp Black Pepper","2 tbsp Olive Oil","1 tsp Garlic Powder","Fresh Herbs"],
    steps: ["Pat chicken breasts dry with paper towels.","Rub with olive oil, salt, pepper, and garlic powder.","Heat grill pan over medium-high heat until smoking.","Grill chicken 6–7 minutes each side until cooked through.","Rest 5 minutes before slicing.","Garnish with fresh herbs and serve."]
  },
  {
    id: 'r3',
    name: "Avocado Buddha Bowl",
    category: "Vegan",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    prepTime: 20, difficulty: "Easy",
    calories: 420, protein: 14, carbs: 52, fat: 19,
    ingredients: ["1 Ripe Avocado","1 cup Quinoa","1 cup Chickpeas","Baby Spinach","Cherry Tomatoes","Tahini Dressing"],
    steps: ["Cook quinoa per package instructions; let cool.","Roast chickpeas at 200°C for 20 minutes.","Halve and pit the avocado; slice into fans.","Arrange quinoa as the bowl base.","Top with avocado, chickpeas, spinach, and tomatoes.","Drizzle with tahini dressing and serve."]
  },
  {
    id: 'r4',
    name: "Keto Egg Muffins",
    category: "Keto",
    image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&q=80",
    prepTime: 30, difficulty: "Easy",
    calories: 210, protein: 15, carbs: 3, fat: 16,
    ingredients: ["6 Eggs","100g Cheddar Cheese","50g Bacon Bits","1 Bell Pepper","1 tsp Butter","Salt & Pepper"],
    steps: ["Preheat oven to 180°C; grease muffin tin.","Whisk eggs and season with salt and pepper.","Dice bell pepper; mix into egg mixture.","Add cheddar and bacon bits; stir to combine.","Pour into muffin cups ¾ full.","Bake 18–22 minutes until set and golden."]
  },
  {
    id: 'r5',
    name: "Lentil Soup",
    category: "Vegan",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
    prepTime: 35, difficulty: "Easy",
    calories: 265, protein: 13, carbs: 44, fat: 4,
    ingredients: ["1 cup Red Lentils","1 Onion","3 Garlic Cloves","1 can Tomatoes","1 tsp Cumin","Vegetable Stock"],
    steps: ["Sauté diced onion until golden.","Add garlic and cumin; cook 1 minute.","Add lentils, tomatoes, and stock.","Bring to boil; simmer 25 minutes.","Blend partially for a creamy texture.","Season and serve with crusty bread."]
  },
  {
    id: 'r6',
    name: "Caprese Skewers",
    category: "Vegetarian",
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600&q=80",
    prepTime: 12, difficulty: "Easy",
    calories: 155, protein: 9, carbs: 5, fat: 11,
    ingredients: ["Fresh Mozzarella","Cherry Tomatoes","Fresh Basil","Balsamic Glaze","Olive Oil","Sea Salt"],
    steps: ["Thread mozzarella, basil, and tomato onto skewers.","Repeat until skewers are filled.","Arrange on a serving platter.","Drizzle with olive oil and balsamic glaze.","Sprinkle with sea salt and black pepper.","Serve immediately."]
  },
  {
    id: 'r7',
    name: "Salmon with Asparagus",
    category: "High Protein",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
    prepTime: 22, difficulty: "Medium",
    calories: 380, protein: 42, carbs: 8, fat: 18,
    ingredients: ["2 Salmon Fillets","1 bunch Asparagus","2 tbsp Olive Oil","Lemon","Dill","Salt & Pepper"],
    steps: ["Preheat oven to 200°C; line baking sheet.","Place salmon and asparagus on the sheet.","Drizzle with olive oil and lemon juice.","Season with salt, pepper, and fresh dill.","Bake 15–18 minutes until salmon is flaky.","Garnish with lemon slices; serve."]
  },
  {
    id: 'r8',
    name: "Keto Cauliflower Rice",
    category: "Keto",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    prepTime: 15, difficulty: "Easy",
    calories: 145, protein: 5, carbs: 9, fat: 10,
    ingredients: ["1 head Cauliflower","2 tbsp Butter","3 Garlic Cloves","Parsley","Salt & Pepper","Parmesan"],
    steps: ["Pulse cauliflower florets until rice-like.","Melt butter in a large skillet over medium heat.","Sauté garlic 1 minute.","Add cauliflower rice; cook 5–7 minutes stirring often.","Season with salt, pepper, and parsley.","Finish with grated parmesan; serve."]
  },
  {
    id: 'r9',
    name: "Protein Smoothie Bowl",
    category: "High Protein",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80",
    prepTime: 8, difficulty: "Easy",
    calories: 340, protein: 28, carbs: 36, fat: 8,
    ingredients: ["1 scoop Protein Powder","1 Banana","1 cup Greek Yogurt","Almond Milk","Granola","Mixed Berries"],
    steps: ["Blend protein powder, banana, yogurt, and almond milk until smooth.","Pour thick blend into a bowl.","Top with granola, mixed berries.","Add a drizzle of honey if desired.","Serve immediately."]
  },
  {
    id: 'r10',
    name: "Stuffed Bell Peppers",
    category: "Vegetarian",
    image: "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=600&q=80",
    prepTime: 45, difficulty: "Medium",
    calories: 295, protein: 11, carbs: 38, fat: 12,
    ingredients: ["4 Bell Peppers","1 cup Brown Rice","1 can Black Beans","Corn","Cumin","Mozzarella"],
    steps: ["Preheat oven to 190°C.","Cut tops off peppers; remove seeds.","Mix cooked rice, beans, corn, and cumin.","Stuff peppers with filling; top with mozzarella.","Bake 30–35 minutes until peppers are tender.","Serve hot garnished with fresh herbs."]
  }
];

/* ============================================================
   STATE & STORAGE
   ============================================================ */
let allRecipes    = [];   // base + custom
let currentFilter = 'All';
let currentSearch = '';
let currentTimeFilter = 'all';
let currentDiffFilter = 'all';
let currentIngredientFilter = '';
let currentUser   = null;
let prevView      = 'home';  // for back navigation

const STORAGE = {
  get: (k)    => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  del: (k)    => localStorage.removeItem(k),
};

function loadState() {
  const custom   = STORAGE.get('drfs_custom_recipes') || [];
  allRecipes     = [...BASE_RECIPES, ...custom];
  currentUser    = STORAGE.get('drfs_current_user') || null;

  // Apply dark mode
  const dark = STORAGE.get('drfs_dark');
  if (dark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('darkToggle').textContent = '☀️';
  }
}

/* ============================================================
   FILTERING & SEARCHING
   ============================================================ */
function getFilteredRecipes() {
  return allRecipes.filter(r => {
    const matchCat  = currentFilter === 'All' || r.category === currentFilter;
    const matchSrch = r.name.toLowerCase().includes(currentSearch.toLowerCase());
    const matchTime = currentTimeFilter === 'all' || (r.prepTime && r.prepTime <= Number(currentTimeFilter));
    const matchDiff = currentDiffFilter === 'all' || r.difficulty === currentDiffFilter;
    const matchIng  = !currentIngredientFilter ||
      r.ingredients.some(ing => ing.toLowerCase().includes(currentIngredientFilter.toLowerCase()));
    return matchCat && matchSrch && matchTime && matchDiff && matchIng;
  });
}

function filterRecipes(cat, btn) {
  currentFilter = cat;
  activateChip(btn, 'cat');
  renderRecipes(getFilteredRecipes());
}
function filterTime(t, btn) {
  currentTimeFilter = t;
  activateChip(btn, 'time');
  renderRecipes(getFilteredRecipes());
}
function filterDiff(d, btn) {
  currentDiffFilter = d;
  activateChip(btn, 'diff');
  renderRecipes(getFilteredRecipes());
}
function filterIngredient(val) {
  currentIngredientFilter = val.trim();
  renderRecipes(getFilteredRecipes());
}

function activateChip(btn, group) {
  if (!btn) return;
  document.querySelectorAll(`.filter-btn[data-group="${group}"]`).forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function handleNavSearch(val) {
  currentSearch = val.trim();
  if (document.getElementById('detail-view').style.display !== 'none') closeDetail();
  if (document.getElementById('favorites-view').style.display !== 'none') showHome();
  scrollToRecipes();
  renderRecipes(getFilteredRecipes());
}

function filterByCategory(cat) {
  currentFilter = cat;
  currentSearch = '';
  document.getElementById('navSearchInput').value = '';
  document.querySelectorAll('.filter-btn[data-group="cat"]').forEach(b => {
    b.classList.toggle('active', b.textContent === cat);
  });
  switchView('home');
  scrollToRecipes();
  renderRecipes(getFilteredRecipes());
}

/* ============================================================
   TAG CLASS
   ============================================================ */
function tagClass(cat) {
  return 'tag-' + (cat || 'Custom').replace(/\s+/g, '-');
}

/* ============================================================
   RENDER RECIPE CARDS
   ============================================================ */
function renderRecipes(list, gridId = 'recipesGrid', emptyId = 'emptyState') {
  const grid  = document.getElementById(gridId);
  const empty = document.getElementById(emptyId);
  grid.innerHTML = '';
  if (list.length === 0) { empty.style.display = 'block'; return; }
  empty.style.display = 'none';
  list.forEach((r, i) => {
    grid.appendChild(buildCard(r, i, gridId === 'favGrid'));
  });
}

function buildCard(recipe, idx, isFavView = false) {
  const card = document.createElement('div');
  card.className = 'recipe-card';
  card.style.animationDelay = `${idx * 0.05}s`;

  const isFav    = isFavorite(recipe.id);
  const avgRating = getAvgRating(recipe.id);
  const ratingCount = getRatingCount(recipe.id);
  const globalIdx = allRecipes.findIndex(r => r.id === recipe.id);

  card.innerHTML = `
    <div class="recipe-img-wrap" onclick="showDetail(${globalIdx})">
      <img src="${recipe.image || 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=70'}" alt="${recipe.name}" loading="lazy" />
      <span class="recipe-tag ${tagClass(recipe.category)}">${recipe.category || 'Custom'}</span>
      <button class="fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite('${recipe.id}', this)" title="${isFav ? 'Remove from saved' : 'Save recipe'}">${isFav ? '❤️' : '🤍'}</button>

      <!-- Photo share overlay -->
      <div class="photo-share-overlay">
        <button class="photo-share-btn" onclick="event.stopPropagation(); sharePhotoSocial('${recipe.id}', 'twitter')">🐦 Twitter</button>
        <button class="photo-share-btn" onclick="event.stopPropagation(); sharePhotoSocial('${recipe.id}', 'facebook')">📘 FB</button>
        <button class="photo-share-btn" onclick="event.stopPropagation(); sharePhotoSocial('${recipe.id}', 'whatsapp')">💬 WA</button>
      </div>
    </div>
    <div class="recipe-body">
      <h3>${recipe.name}</h3>
      <div class="nutrition-strip">
        ${recipe.calories ? `<span class="nutr-badge cal">🔥 ${recipe.calories} kcal</span>` : ''}
        ${recipe.protein  ? `<span class="nutr-badge">💪 ${recipe.protein}g protein</span>` : ''}
      </div>
      <div class="recipe-meta-row">
        ${recipe.prepTime  ? `<span class="meta-chip">⏱ ${recipe.prepTime} min</span>` : ''}
        ${recipe.difficulty ? `<span class="diff-chip diff-${recipe.difficulty}">${recipe.difficulty}</span>` : ''}
      </div>
      <div class="star-row">
        <div class="stars">${buildStarsDisplay(avgRating, recipe.id, true)}</div>
        <span class="rating-count">${ratingCount > 0 ? `(${ratingCount})` : 'No ratings yet'}</span>
      </div>
      <button class="btn-view" onclick="showDetail(${globalIdx})">View Recipe</button>
    </div>
  `;
  return card;
}

/* ============================================================
   DETAIL VIEW
   ============================================================ */
function showDetail(index) {
  const recipe = allRecipes[index];
  if (!recipe) return;

  const container = document.getElementById('detailContainer');
  const isFav     = isFavorite(recipe.id);
  const avgRating = getAvgRating(recipe.id);
  const ratingCount = getRatingCount(recipe.id);
  const shareUrl  = encodeURIComponent(window.location.href + '#' + recipe.id);
  const shareText = encodeURIComponent(`Check out this ${recipe.category} recipe: ${recipe.name} 🌿 #HealthyEating`);

  container.innerHTML = `
    <!-- Hero Image (click to share) -->
    <div class="detail-hero" title="Click to share this recipe">
      <img src="${recipe.image || 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80'}" alt="${recipe.name}" />
      <div class="detail-hero-overlay">
        <h1>${recipe.name}</h1>
        <button class="detail-share-btn" onclick="openShareModal('${recipe.id}')">📤 Share</button>
        <button class="fav-btn ${isFav ? 'active' : ''}" id="detailFavBtn" onclick="toggleFavorite('${recipe.id}', this)" style="position:relative;top:0;right:0;">${isFav ? '❤️' : '🤍'}</button>
      </div>
    </div>

    <!-- Nutrition Banner -->
    <div class="nutrition-banner">
      ${recipe.calories ? `<div class="nutr-card"><div class="val">${recipe.calories}</div><div class="lbl">Calories</div></div>` : ''}
      ${recipe.protein  ? `<div class="nutr-card"><div class="val">${recipe.protein}g</div><div class="lbl">Protein</div></div>` : ''}
      ${recipe.carbs    ? `<div class="nutr-card"><div class="val">${recipe.carbs}g</div><div class="lbl">Carbs</div></div>` : ''}
      ${recipe.fat      ? `<div class="nutr-card"><div class="val">${recipe.fat}g</div><div class="lbl">Fat</div></div>` : ''}
      ${recipe.prepTime ? `<div class="nutr-card"><div class="val">${recipe.prepTime}</div><div class="lbl">Min Prep</div></div>` : ''}
      ${recipe.difficulty ? `<div class="nutr-card"><div class="val" style="font-size:1rem;">${recipe.difficulty}</div><div class="lbl">Difficulty</div></div>` : ''}
    </div>

    <!-- Rating -->
    <div class="detail-rating">
      <strong>Rate this recipe:</strong>
      <div class="stars">${buildStarsDisplay(avgRating, recipe.id, false)}</div>
      <span class="rating-count">${ratingCount > 0 ? `Avg ${avgRating.toFixed(1)} (${ratingCount} rating${ratingCount>1?'s':''})` : 'Be the first to rate!'}</span>
    </div>

    <!-- Action Buttons -->
    <div class="detail-actions">
      <button class="action-btn" onclick="printRecipe()">🖨 Print Recipe</button>
      <button class="action-btn" onclick="addToMealPlan('${recipe.id}')">📅 Add to Planner</button>
      <button class="action-btn" onclick="openShareModal('${recipe.id}')">📤 Share Recipe</button>
    </div>

    <!-- Social Share -->
    <div class="social-share" id="socialShare-${recipe.id}" style="display:none;">
      <a class="social-btn twitter"   href="https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}"   target="_blank" rel="noopener">🐦 Twitter</a>
      <a class="social-btn facebook"  href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}"            target="_blank" rel="noopener">📘 Facebook</a>
      <a class="social-btn whatsapp"  href="https://wa.me/?text=${shareText}%20${shareUrl}"                       target="_blank" rel="noopener">💬 WhatsApp</a>
      <button class="social-btn instagram" onclick="shareInstagram('${recipe.name}')">📸 Instagram</button>
      <button class="social-btn copy" onclick="copyLink('${recipe.id}')">🔗 Copy Link</button>
    </div>

    <!-- Ingredients + Steps -->
    <div class="detail-body">
      <div class="detail-section">
        <h2>🛒 Ingredients</h2>
        <ul class="ingredient-list">
          ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
        </ul>
      </div>
      <div class="detail-section">
        <h2>👨‍🍳 Cooking Steps</h2>
        <ol class="steps-list">
          ${recipe.steps.map((step, i) => `
            <li class="step-item">
              <div class="step-num">${i + 1}</div>
              <div class="step-text">${step}</div>
            </li>`).join('')}
        </ol>
      </div>
    </div>
  `;

  prevView = getCurrentView();
  switchView('detail');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getCurrentView() {
  if (document.getElementById('favorites-view').style.display !== 'none') return 'favorites';
  return 'home';
}

function closeDetail() {
  if (prevView === 'favorites') { showFavorites(); }
  else { switchView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
}

/* ============================================================
   SHARE MODAL (toggled inline)
   ============================================================ */
function openShareModal(recipeId) {
  const panel = document.getElementById(`socialShare-${recipeId}`);
  if (!panel) return;
  const isOpen = panel.style.display === 'flex';
  panel.style.display = isOpen ? 'none' : 'flex';
  if (!isOpen) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function shareInstagram(name) {
  // Instagram doesn't support direct URL sharing; copy text as workaround
  navigator.clipboard.writeText(`Check out this healthy ${name} recipe! 🌿 #HealthyEating #DietRecipes`).then(() => {
    showToast('📋 Caption copied! Open Instagram and paste it.');
  });
}

function copyLink(recipeId) {
  const recipe = allRecipes.find(r => r.id === recipeId);
  const text = recipe ? `${recipe.name} — ${window.location.href}` : window.location.href;
  navigator.clipboard.writeText(text).then(() => showToast('🔗 Link copied to clipboard!'));
}

// Share from photo overlay on cards (before viewing detail)
function sharePhotoSocial(recipeId, platform) {
  const recipe = allRecipes.find(r => r.id === recipeId);
  if (!recipe) return;
  const text = encodeURIComponent(`Check out this ${recipe.category} recipe: ${recipe.name} 🌿 #HealthyEating`);
  const url  = encodeURIComponent(window.location.href);
  const map  = {
    twitter:  `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    whatsapp: `https://wa.me/?text=${text}%20${url}`,
  };
  if (map[platform]) window.open(map[platform], '_blank', 'noopener,width=600,height=400');
}

/* ============================================================
   PRINT
   ============================================================ */
function printRecipe() {
  window.print();
}

/* ============================================================
   RATINGS
   ============================================================ */
function getRatings(id) { return STORAGE.get(`drfs_rating_${id}`) || []; }
function getAvgRating(id) { const r = getRatings(id); return r.length ? r.reduce((a,b)=>a+b,0)/r.length : 0; }
function getRatingCount(id) { return getRatings(id).length; }

function rateRecipe(id, stars) {
  const ratings = getRatings(id);
  ratings.push(stars);
  STORAGE.set(`drfs_rating_${id}`, ratings);
  showToast(`⭐ Rated ${stars} star${stars > 1 ? 's' : ''}! Thanks!`);

  // Refresh detail star row if visible
  const detailRating = document.querySelector('.detail-rating .stars');
  if (detailRating) {
    const avg = getAvgRating(id);
    const cnt = getRatingCount(id);
    detailRating.innerHTML = buildStarsDisplay(avg, id, false);
    const countEl = document.querySelector('.detail-rating .rating-count');
    if (countEl) countEl.textContent = `Avg ${avg.toFixed(1)} (${cnt} rating${cnt>1?'s':''})`;
  }
}

function buildStarsDisplay(avgRating, recipeId, readonly) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    const lit = i <= Math.round(avgRating);
    if (readonly) {
      html += `<span class="star ${lit ? 'lit' : 'dim'}">${lit ? '★' : '☆'}</span>`;
    } else {
      html += `<span class="star ${lit ? 'lit' : 'dim'}" onclick="rateRecipe('${recipeId}', ${i})" title="Rate ${i} stars">${lit ? '★' : '☆'}</span>`;
    }
  }
  return html;
}

/* ============================================================
   FAVORITES
   ============================================================ */
function getFavorites() { return STORAGE.get('drfs_favorites') || []; }

function isFavorite(id) { return getFavorites().includes(id); }

function toggleFavorite(id, btn) {
  let favs = getFavorites();
  if (favs.includes(id)) {
    favs = favs.filter(f => f !== id);
    if (btn) { btn.textContent = '🤍'; btn.classList.remove('active'); }
    showToast('Removed from saved recipes.');
  } else {
    favs.push(id);
    if (btn) { btn.textContent = '❤️'; btn.classList.add('active'); }
    showToast('❤️ Saved to your favorites!');
  }
  STORAGE.set('drfs_favorites', favs);
  // Sync all fav buttons for this recipe on the page
  document.querySelectorAll(`[onclick*="toggleFavorite('${id}'"]`).forEach(b => {
    const active = favs.includes(id);
    b.textContent = active ? '❤️' : '🤍';
    b.classList.toggle('active', active);
  });
}

function showFavorites() {
  const favIds = getFavorites();
  const favRecipes = allRecipes.filter(r => favIds.includes(r.id));
  const grid  = document.getElementById('favGrid');
  const empty = document.getElementById('favEmpty');
  grid.innerHTML = '';
  if (favRecipes.length === 0) { empty.style.display = 'block'; }
  else {
    empty.style.display = 'none';
    favRecipes.forEach((r, i) => grid.appendChild(buildCard(r, i, true)));
  }
  switchView('favorites');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeUserMenu();
}

/* ============================================================
   RANDOM RECIPE PICKER
   ============================================================ */
function surpriseMe() {
  const idx = Math.floor(Math.random() * allRecipes.length);
  showDetail(idx);
  showToast('🎲 Here\'s a random recipe for you!');
}

/* ============================================================
   ADD CUSTOM RECIPE
   ============================================================ */
function openAddRecipe() {
  if (!currentUser) { showToast('Please login to add recipes!'); openLogin(); return; }
  openModal('addRecipeModal');
}
function closeAddRecipe() { closeModal('addRecipeModal'); }

function saveCustomRecipe() {
  const name       = document.getElementById('ar-name').value.trim();
  const category   = document.getElementById('ar-category').value;
  const image      = document.getElementById('ar-image').value.trim();
  const prepTime   = parseInt(document.getElementById('ar-time').value) || 0;
  const difficulty = document.getElementById('ar-difficulty').value;
  const calories   = parseInt(document.getElementById('ar-calories').value) || 0;
  const protein    = parseInt(document.getElementById('ar-protein').value) || 0;
  const carbs      = parseInt(document.getElementById('ar-carbs').value) || 0;
  const ingredients= document.getElementById('ar-ingredients').value.trim().split('\n').map(l => l.trim()).filter(Boolean);
  const steps      = document.getElementById('ar-steps').value.trim().split('\n').map(l => l.trim()).filter(Boolean);
  const errEl      = document.getElementById('arError');

  errEl.textContent = '';
  if (!name)               { errEl.textContent = 'Please enter a recipe name.'; return; }
  if (!category)           { errEl.textContent = 'Please select a category.'; return; }
  if (!prepTime)           { errEl.textContent = 'Please enter prep time.'; return; }
  if (ingredients.length < 1) { errEl.textContent = 'Please add at least one ingredient.'; return; }
  if (steps.length < 1)   { errEl.textContent = 'Please add at least one step.'; return; }

  const recipe = {
    id: 'custom_' + Date.now(),
    name, category, prepTime, difficulty, calories, protein, carbs,
    fat: 0,
    image: image || 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80',
    ingredients, steps,
    isCustom: true,
    author: currentUser.name,
  };

  const custom = STORAGE.get('drfs_custom_recipes') || [];
  custom.push(recipe);
  STORAGE.set('drfs_custom_recipes', custom);
  allRecipes.push(recipe);
  renderRecipes(getFilteredRecipes());
  closeAddRecipe();
  showToast(`🍳 "${name}" added successfully!`);

  // Clear form
  ['ar-name','ar-image','ar-time','ar-calories','ar-protein','ar-carbs','ar-ingredients','ar-steps'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('ar-category').value = '';
}

/* ============================================================
   MEAL PLANNER
   ============================================================ */
const DAYS   = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const MEALS  = ['Breakfast','Lunch','Dinner'];
let currentSlotKey = null;

function getMealPlan() { return STORAGE.get('drfs_meal_plan') || {}; }
function saveMealPlan(plan) { STORAGE.set('drfs_meal_plan', plan); }

function openMealPlan() {
  renderMealPlanGrid();
  openModal('mealPlanModal');
}
function closeMealPlan() { closeModal('mealPlanModal'); }

function renderMealPlanGrid() {
  const plan = getMealPlan();
  const grid = document.getElementById('mealPlanGrid');
  grid.innerHTML = '';

  // Headers
  grid.innerHTML += `<div class="mp-header"></div>`;
  MEALS.forEach(m => { grid.innerHTML += `<div class="mp-header">${m}</div>`; });

  DAYS.forEach(day => {
    grid.innerHTML += `<div class="mp-day-label">${day.slice(0,3)}</div>`;
    MEALS.forEach(meal => {
      const key = `${day}_${meal}`;
      const assigned = plan[key];
      const recipe   = assigned ? allRecipes.find(r => r.id === assigned) : null;
      grid.innerHTML += `
        <div class="mp-slot ${recipe ? 'filled' : ''}" onclick="openSlotPicker('${key}')">
          ${recipe
            ? `<div><div class="mp-slot-name">${recipe.name}</div>
                <span class="mp-slot-clear" onclick="event.stopPropagation(); clearSlot('${key}')">✕ clear</span></div>`
            : `<span class="mp-slot-empty">+ Add</span>`}
        </div>`;
    });
  });
}

function clearSlot(key) {
  const plan = getMealPlan();
  delete plan[key];
  saveMealPlan(plan);
  renderMealPlanGrid();
}

function clearMealPlan() {
  STORAGE.del('drfs_meal_plan');
  renderMealPlanGrid();
  showToast('🗑 Meal plan cleared.');
}

function shareMealPlan() {
  const plan = getMealPlan();
  let text = '📅 My Weekly Meal Plan 🌿\n\n';
  DAYS.forEach(day => {
    const meals = MEALS.map(m => {
      const r = allRecipes.find(r => r.id === plan[`${day}_${m}`]);
      return r ? `${m}: ${r.name}` : null;
    }).filter(Boolean);
    if (meals.length) text += `${day}:\n  ${meals.join('\n  ')}\n\n`;
  });
  if (text.trim() === '📅 My Weekly Meal Plan 🌿') {
    showToast('Your meal plan is empty!'); return;
  }
  navigator.clipboard.writeText(text).then(() => showToast('📋 Meal plan copied to clipboard!'));
}

// From detail page
function addToMealPlan(recipeId) {
  if (!currentUser) { showToast('Please login to use the meal planner!'); return; }
  openMealPlan();
}

/* Slot Picker */
function openSlotPicker(slotKey) {
  currentSlotKey = slotKey;
  const [day, meal] = slotKey.split('_');
  document.getElementById('slotPickerTitle').textContent = `${meal} — ${day}`;
  document.getElementById('slotSearchInput').value = '';
  renderSlotList('');
  openModal('slotPickerModal');
}
function closeSlotPicker() { closeModal('slotPickerModal'); }

function renderSlotList(query) {
  const list = document.getElementById('slotRecipeList');
  const filtered = allRecipes.filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
  list.innerHTML = filtered.map(r => `
    <div class="slot-item" onclick="assignSlot('${r.id}')">
      <img src="${r.image || ''}" alt="${r.name}" />
      <div><div class="slot-item-name">${r.name}</div><div class="slot-item-cat">${r.category}</div></div>
    </div>
  `).join('');
}

function assignSlot(recipeId) {
  if (!currentSlotKey) return;
  const plan = getMealPlan();
  plan[currentSlotKey] = recipeId;
  saveMealPlan(plan);
  closeSlotPicker();
  renderMealPlanGrid();
  const recipe = allRecipes.find(r => r.id === recipeId);
  showToast(`📅 "${recipe.name}" added to plan!`);
}

/* ============================================================
   USER AUTH (localStorage-based demo)
   ============================================================ */
function openLogin() { openModal('loginModal'); }
function closeLogin() { closeModal('loginModal'); }

function switchAuthTab(tab) {
  document.getElementById('loginForm').style.display    = tab === 'login'    ? 'block' : 'none';
  document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';
  document.getElementById('tabLogin').classList.toggle('active',    tab === 'login');
  document.getElementById('tabRegister').classList.toggle('active', tab === 'register');
}

function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPass').value;
  const errEl = document.getElementById('loginError');
  errEl.textContent = '';
  if (!email || !pass) { errEl.textContent = 'Please fill in all fields.'; return; }
  if (pass.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; return; }

  // Find existing user or create session for demo
  const users = STORAGE.get('drfs_users') || [];
  let user = users.find(u => u.email === email);
  if (!user) {
    errEl.textContent = 'No account found. Please register first.';
    return;
  }
  if (user.password !== pass) { errEl.textContent = 'Incorrect password.'; return; }

  currentUser = { name: user.name, email: user.email };
  STORAGE.set('drfs_current_user', currentUser);
  updateUserUI();
  closeLogin();
  showToast(`👋 Welcome back, ${user.name}!`);
}

function doRegister() {
  const name  = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass  = document.getElementById('regPass').value;
  const errEl = document.getElementById('regError');
  errEl.textContent = '';
  if (!name || !email || !pass) { errEl.textContent = 'Please fill in all fields.'; return; }
  if (pass.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; return; }

  const users = STORAGE.get('drfs_users') || [];
  if (users.find(u => u.email === email)) { errEl.textContent = 'Email already registered.'; return; }

  const user = { name, email, password: pass };
  users.push(user);
  STORAGE.set('drfs_users', users);
  currentUser = { name, email };
  STORAGE.set('drfs_current_user', currentUser);
  updateUserUI();
  closeLogin();
  showToast(`🌿 Welcome aboard, ${name}!`);
}

function doLogout() {
  currentUser = null;
  STORAGE.del('drfs_current_user');
  updateUserUI();
  closeUserMenu();
  showToast('👋 Logged out successfully.');
}

function updateUserUI() {
  const label = document.getElementById('userAvatarLabel');
  const dropdown = document.getElementById('userDropdown');
  const dropName  = document.getElementById('dropdownName');
  if (currentUser) {
    label.textContent = currentUser.name.split(' ')[0];
    dropName.textContent = `Logged in as ${currentUser.name}`;
  } else {
    label.textContent = 'Login';
    dropdown.style.display = 'none';
    dropName.textContent = '';
  }
}

function toggleUserMenu() {
  if (!currentUser) { openLogin(); return; }
  const dd = document.getElementById('userDropdown');
  dd.style.display = dd.style.display === 'none' ? 'block' : 'none';
}
function closeUserMenu() {
  document.getElementById('userDropdown').style.display = 'none';
}

// Close dropdown when clicking outside
document.addEventListener('click', e => {
  const wrap = document.getElementById('userMenuWrap');
  if (!wrap.contains(e.target)) closeUserMenu();
});

/* ============================================================
   DARK MODE
   ============================================================ */
function toggleDark() {
  const html    = document.documentElement;
  const isDark  = html.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);
  document.getElementById('darkToggle').textContent = isDark ? '🌙' : '☀️';
  STORAGE.set('drfs_dark', newTheme === 'dark');
}

/* ============================================================
   VIEW MANAGEMENT (animated transitions)
   ============================================================ */
function switchView(name) {
  const views = ['home-view', 'favorites-view', 'detail-view'];
  views.forEach(v => {
    const el = document.getElementById(v);
    if (el) el.style.display = 'none';
  });
  const target = {
    home: 'home-view',
    favorites: 'favorites-view',
    detail: 'detail-view',
  }[name];
  if (target) {
    const el = document.getElementById(target);
    el.style.display = 'block';
    // Re-trigger animation
    el.classList.remove('view');
    void el.offsetWidth;
    el.classList.add('view');
  }
}

function showHome() {
  switchView('home');
  renderRecipes(getFilteredRecipes());
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeUserMenu();
}

/* ============================================================
   NAVBAR HELPERS
   ============================================================ */
function scrollToRecipes() {
  setTimeout(() => {
    const el = document.getElementById('recipes-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, 50);
}
function scrollToSection(id) {
  switchView('home');
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, 60);
}

function toggleMenu() {
  const links = document.getElementById('navLinks');
  const ham   = document.getElementById('hamburger');
  links.classList.toggle('open');
  ham.classList.toggle('open');
}
document.getElementById('navLinks').addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    document.getElementById('navLinks').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
  }
});

window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

/* ============================================================
   MODAL HELPERS
   ============================================================ */
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}
// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});
// Close modals on ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
});

/* ============================================================
   TOAST
   ============================================================ */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  updateUserUI();
  renderRecipes(allRecipes);
});
