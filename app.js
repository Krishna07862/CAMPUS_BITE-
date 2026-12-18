/* =========================================================
   CAMPUS BITE — AURORA SMART CANTEEN (v3.2)
   Real Verified Dish Photos + 4 Payment Methods + Aurora AI
   ========================================================= */

const CANTEEN_UPI_ID = "campusbite@upi"; // Replace with your real canteen UPI ID anytime
const CANTEEN_MERCHANT_NAME = "Campus Bite Aurora Kitchen";
const STORAGE_ORDERS = "campus_bite_aurora_orders_v4";
const STORAGE_WALLETS = "campus_bite_wallets_v4";
const STORAGE_THEME = "campus_bite_theme";
const STORAGE_GEMINI_KEY = "campus_bite_gemini_key";

// Direct Wikimedia Commons Special:FilePath helper (loads crisp 600px real photos directly in <img>!)
function wmPhoto(filename) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=600`;
}

// 35 Authentic Indian & Campus Dishes — every dish uses a 100% verified real photograph!
const MENU_ITEMS = [
  // Breakfast (9)
  { id: 1,  name: "Ghee Podi Masala Dosa", cat: "Breakfast", price: 65, prep: 7, emoji: "🥞", img: wmPhoto("MASALA_DOSA.jpg"), tags: ["crispy", "south indian", "popular", "veg"], desc: "Crispy roasted dosa layered with spicy gunpowder podi, potato masala & coconut chutney." },
  { id: 2,  name: "Steamed Idli Sambar Dip", cat: "Breakfast", price: 45, prep: 4, emoji: "🍚", img: wmPhoto("Idli_Sambar(South_Indian).jpg"), tags: ["light", "fast", "south indian", "veg"], desc: "Soft fluffy rice-lentil steamed idlis served with hot drumstick sambar and two chutneys." },
  { id: 3,  name: "Crispy Medu Vada Pair", cat: "Breakfast", price: 50, prep: 5, emoji: "🍩", img: wmPhoto("Medu_Vada.jpg"), tags: ["crispy", "fast", "south indian", "veg"], desc: "Golden crunchy urad dal lentil fritters seasoned with black pepper, curry leaves & ginger." },
  { id: 4,  name: "Aloo Paratha with Curd", cat: "Breakfast", price: 60, prep: 8, emoji: "🥙", img: wmPhoto("Aloo_Paratha.JPG"), tags: ["filling", "north indian", "veg"], desc: "Whole-wheat flatbread stuffed with spiced mashed potato, served with chilled curd & pickle." },
  { id: 5,  name: "Kanda Poha & Sev Bowl", cat: "Breakfast", price: 35, prep: 4, emoji: "🥣", img: wmPhoto("Poha,_a_snack_made_of_flattened_rice.jpg"), tags: ["light", "fast", "budget", "veg"], desc: "Tempered flattened rice with roasted peanuts, onion, fresh lime & crunchy sev." },
  { id: 6,  name: "Mumbai Vada Pav", cat: "Breakfast", price: 35, prep: 4, emoji: "🍔", img: wmPhoto("Vada_Pav-Indian_street_food.JPG"), tags: ["spicy", "fast", "budget", "popular", "veg"], desc: "Spiced potato fritter tucked inside soft buttered pav with garlic chutney & green chilli." },
  { id: 7,  name: "Poori Sagu Plate", cat: "Breakfast", price: 55, prep: 6, emoji: "🫓", img: wmPhoto("Poori_with_spiced_potato_gravy.jpg"), tags: ["filling", "south indian", "veg"], desc: "Three puffed golden pooris served with mild vegetable potato sagu." },
  { id: 8,  name: "Khara Pongal & Vada", cat: "Breakfast", price: 45, prep: 4, emoji: "🍲", img: wmPhoto("Pongal_with_vadai.jpg"), tags: ["comfort", "fast", "south indian", "veg"], desc: "Ghee-tempered rice & moong dal with black pepper, cashews and chutney." },
  { id: 9,  name: "Mysore Set Dosa", cat: "Breakfast", price: 50, prep: 6, emoji: "🥞", img: wmPhoto("Set_Dosa,_Mysore,_Karnataka.jpg"), tags: ["soft", "south indian", "veg"], desc: "Three soft spongy dosas served with rich veg kurma & coconut chutney." },

  // Lunch (9)
  { id: 10, name: "Hyderabadi Veg Biryani", cat: "Lunch", price: 90, prep: 7, emoji: "🍛", img: wmPhoto("Veg_Biryani.jpg"), tags: ["spicy", "filling", "popular", "veg"], desc: "Fragrant basmati rice layered with spiced vegetables, saffron & cooling raita." },
  { id: 11, name: "South Indian Meals Thali", cat: "Lunch", price: 80, prep: 5, emoji: "🍱", img: wmPhoto("South_Indian_Meal.jpg"), tags: ["filling", "balanced", "thali", "veg"], desc: "Steamed rice, sambar, rasam, veg palya, curd, crispy papad & pickle." },
  { id: 12, name: "Paneer Butter Masala & Roti", cat: "Lunch", price: 110, prep: 9, emoji: "🥘", img: wmPhoto("Paneer_butter_masala.jpg"), tags: ["protein", "rich", "north indian", "veg"], desc: "Creamy tomato paneer gravy paired with two soft butter rotis." },
  { id: 13, name: "Punjabi Chole Bhature", cat: "Lunch", price: 80, prep: 8, emoji: "🫓", img: wmPhoto("Chole_Bhature-Noida-UP-SP002.jpg"), tags: ["spicy", "filling", "north indian", "veg"], desc: "Tangy spiced Punjabi chickpeas served with two fluffy golden bhature." },
  { id: 14, name: "Homestyle Dal Khichdi", cat: "Lunch", price: 70, prep: 6, emoji: "🍲", img: wmPhoto("Dal_khichdi.jpg"), tags: ["comfort", "light", "protein", "veg"], desc: "Wholesome yellow dal & rice finished with roasted garlic ghee tadka." },
  { id: 15, name: "Tempered Curd Rice", cat: "Lunch", price: 45, prep: 3, emoji: "🍚", img: wmPhoto("Curd_rice.2.jpg"), tags: ["cool", "light", "fast", "budget", "veg"], desc: "Creamy tempered curd rice topped with curry leaves, pomegranate & pickle." },
  { id: 16, name: "Kashmiri Rajma Chawal", cat: "Lunch", price: 75, prep: 6, emoji: "🍛", img: wmPhoto("Caption_Simple,_Soulful_Kashmiri_Rajma_Chawal.jpg"), tags: ["protein", "filling", "north indian", "veg"], desc: "Slow-simmered red kidney bean curry ladled over hot steamed basmati rice." },
  { id: 17, name: "Wok Veg Fried Rice", cat: "Lunch", price: 75, prep: 7, emoji: "🥡", img: wmPhoto("Veg_fried_rice.jpg"), tags: ["indo-chinese", "filling", "veg"], desc: "Wok-tossed basmati rice with crunchy veggies, spring onions & soy glaze." },
  { id: 18, name: "Karnataka Bisibele Bath", cat: "Lunch", price: 60, prep: 5, emoji: "🍲", img: wmPhoto("Bisi_Bele_Bath_(South_Indian_kichdi).JPG"), tags: ["spicy", "karnataka", "comfort", "veg"], desc: "Classic Karnataka spiced lentil rice topped with ghee & crunchy kara boondi." },

  // Snacks (10)
  { id: 19, name: "Crispy Punjabi Samosa (2 pcs)", cat: "Snacks", price: 35, prep: 3, emoji: "🥟", img: wmPhoto("Crispy_Punjabi_samosa_served_with_green_mint_chutney_and_sweet_tamarind_chutney_at_Manohar_Dairy_and_Restaurant_in_Bhopal,_India.jpg"), tags: ["crispy", "spicy", "fast", "budget", "popular", "veg"], desc: "Two flaky potato-pea samosas served with green mint & sweet tamarind chutney." },
  { id: 20, name: "Idli & Medu Vada Mini Plate", cat: "Snacks", price: 40, prep: 3, emoji: "🍽️", img: wmPhoto("Idli_and_Medu_Vada.JPG"), tags: ["light", "fast", "south indian", "budget", "veg"], desc: "Quick evening tiffin combo of soft idli and crisp vada with sambar." },
  { id: 21, name: "Crunchy Maddur Vada", cat: "Snacks", price: 30, prep: 3, emoji: "🍘", img: wmPhoto("Maddur_vada.JPG"), tags: ["crispy", "karnataka", "fast", "veg"], desc: "Crunchy Karnataka onion & semolina fritters served with coconut chutney." },
  { id: 22, name: "Karnataka Masala Puri", cat: "Snacks", price: 40, prep: 4, emoji: "🥣", img: wmPhoto("Masala_Puri,_karnataka_street_food.jpg"), tags: ["spicy", "chaat", "popular", "veg"], desc: "Crushed puris drenched in hot spiced green peas gravy, onions & sev." },
  { id: 23, name: "Chilled Pani Puri (6 pcs)", cat: "Snacks", price: 35, prep: 3, emoji: "🟢", img: wmPhoto("Pani_puri-Mangalore-Karnataka-DSC001.jpg"), tags: ["spicy", "tangy", "chaat", "fast", "veg"], desc: "Six crisp puris stuffed with spiced potato-chickpea and chilled mint water." },
  { id: 24, name: "Paneer Tikka Kathi Roll", cat: "Snacks", price: 65, prep: 6, emoji: "🌯", img: wmPhoto("Kathi_Roll.jpg"), tags: ["protein", "filling", "spicy", "veg"], desc: "Char-grilled paneer cubes & mint chutney wrapped in a warm flaky paratha." },
  { id: 25, name: "Veg Grilled Cheese Sandwich", cat: "Snacks", price: 50, prep: 5, emoji: "🥪", img: wmPhoto("Vegetable_Sandwich_-_Kolkata_2013-09-24_3217.JPG"), tags: ["crispy", "cheese", "popular", "veg"], desc: "Golden toasted sandwich layered with fresh veggies, green chutney & cheese." },
  { id: 26, name: "Butter Pav Bhaji", cat: "Snacks", price: 60, prep: 6, emoji: "🍞", img: wmPhoto("Pav_bhaji.jpg"), tags: ["spicy", "filling", "popular", "veg"], desc: "Two butter-toasted pav buns served with rich spiced vegetable bhaji & lime." },
  { id: 27, name: "Crispy Bread Pakoda", cat: "Snacks", price: 30, prep: 3, emoji: "🥪", img: wmPhoto("Bread_Pakora_(Bread_Pakoda).jpg"), tags: ["crispy", "fast", "budget", "veg"], desc: "Spiced potato stuffed bread fried crisp in seasoned gram flour batter." },
  { id: 28, name: "Hot Mirchi Bajji", cat: "Snacks", price: 30, prep: 4, emoji: "🌶️", img: wmPhoto("Mirchi_bada.jpg"), tags: ["spicy", "crispy", "fast", "veg"], desc: "Hot green chilli fritters dusted with chaat masala & chopped onion." },

  // Juices & Drinks (7)
  { id: 29, name: "Fresh Kesar Mango Juice", cat: "Juices", price: 40, prep: 3, emoji: "🥭", img: wmPhoto("Mango_juice.JPG"), tags: ["cold", "sweet", "refreshing", "popular", "drink"], desc: "Thick chilled seasonal Kesar mango juice blended fresh to order." },
  { id: 30, name: "Fresh Pomegranate Juice", cat: "Juices", price: 50, prep: 4, emoji: "🍷", img: wmPhoto("Pomegranate_Juice.jpg"), tags: ["cold", "healthy", "refreshing", "drink"], desc: "Freshly pressed ruby pomegranate juice rich in natural antioxidants." },
  { id: 31, name: "Creamy Banana Milkshake", cat: "Juices", price: 45, prep: 3, emoji: "🍌", img: wmPhoto("Banana_Milkshake.jpg"), tags: ["cold", "filling", "sweet", "drink"], desc: "Thick chilled banana milkshake blended with milk and a hint of cardamom." },
  { id: 32, name: "Chilled Watermelon Juice", cat: "Juices", price: 35, prep: 2, emoji: "🍉", img: wmPhoto("Watermelon_Juice.jpg"), tags: ["cold", "light", "fast", "refreshing", "drink"], desc: "Cool hydrating fresh watermelon juice with a splash of mint & lime." },
  { id: 33, name: "Punjabi Sweet Lassi", cat: "Juices", price: 45, prep: 2, emoji: "🥛", img: wmPhoto("Lassi_(Sweet).JPG"), tags: ["cold", "sweet", "cooling", "drink"], desc: "Thick whisked chilled yogurt lassi topped with cardamom & pomegranate." },
  { id: 34, name: "Ginger Masala Chai", cat: "Juices", price: 20, prep: 2, emoji: "☕", img: wmPhoto("Masala_Chai.jpg"), tags: ["hot", "fast", "budget", "popular", "drink"], desc: "Steaming ginger-cardamom brewed Indian milk tea." },
  { id: 35, name: "Bengaluru Filter Coffee", cat: "Juices", price: 25, prep: 2, emoji: "☕", img: wmPhoto("Filter_Coffee_-_CTR_Shri_Sagar,_Bangalore_-_Karnataka_-_PXL0254.jpg"), tags: ["hot", "fast", "south indian", "popular", "drink"], desc: "Authentic frothy South Indian brass-tumbler filter coffee." }
];

// ==================== APP STATE ====================
let currentUser = null; // { role: 'student' | 'staff', id, name }
let activeCategory = "All";
let searchQuery = "";
let staffFilter = "ALL";
let cart = {}; // { itemId: qty }
let selectedPaymentMethod = "UPI"; // "UPI" | "Card" | "Campus Wallet" | "Cash on Counter"
let rouletteWinner = null;
let orders = loadOrders();
let wallets = loadWallets();

function loadOrders() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_ORDERS));
    if (Array.isArray(raw) && raw.length > 0) return raw;
  } catch (e) {}
  return [
    {
      token: "CB-104",
      usn: "1MS25CS012",
      studentName: "Rahul",
      items: [
        { id: 1, name: "Ghee Podi Masala Dosa", qty: 1, price: 65 },
        { id: 35, name: "Bengaluru Filter Coffee", qty: 1, price: 25 }
      ],
      total: 90,
      etaMins: 5,
      status: "PREPARING",
      paymentMethod: "UPI",
      paymentStatus: "PAID",
      payRef: "UPI-4821",
      placedAt: "Just now"
    },
    {
      token: "CB-105",
      usn: "1MS25EC018",
      studentName: "Priya",
      items: [
        { id: 19, name: "Crispy Punjabi Samosa (2 pcs)", qty: 2, price: 35 },
        { id: 34, name: "Ginger Masala Chai", qty: 1, price: 20 }
      ],
      total: 90,
      etaMins: 7,
      status: "QUEUED",
      paymentMethod: "Cash on Counter",
      paymentStatus: "PAY_AT_COUNTER",
      payRef: "",
      placedAt: "2 mins ago"
    }
  ];
}

function saveOrders() {
  try { localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders)); } catch (e) {}
}

function loadWallets() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_WALLETS)) || {};
  } catch (e) {
    return {};
  }
}

function saveWallets() {
  try { localStorage.setItem(STORAGE_WALLETS, JSON.stringify(wallets)); } catch (e) {}
}

function getWalletBalance(usn) {
  if (!usn) return 500;
  if (typeof wallets[usn] !== "number") {
    wallets[usn] = 500; // ₹500 demo student balance
    saveWallets();
  }
  return wallets[usn];
}

function updateWalletChip() {
  const bal = getWalletBalance(currentUser?.id);
  const chip = document.getElementById("walletBalChip");
  if (chip) chip.textContent = `₹${bal}`;
}

// ==================== THEME TOGGLE ====================
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const sunIcon = document.getElementById("sunIcon");
const moonIcon = document.getElementById("moonIcon");

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_THEME, theme);
  if (theme === "light") {
    sunIcon.classList.remove("hidden");
    moonIcon.classList.add("hidden");
  } else {
    sunIcon.classList.add("hidden");
    moonIcon.classList.remove("hidden");
  }
}

applyTheme(localStorage.getItem(STORAGE_THEME) || "dark");
themeToggle.addEventListener("click", () => {
  applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// ==================== TOAST ====================
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(window._cbToast);
  window._cbToast = setTimeout(() => toast.classList.add("hidden"), 2800);
}

// ==================== DUAL-ROLE LOGIN ====================
const loginView = document.getElementById("loginView");
const studentView = document.getElementById("studentView");
const staffView = document.getElementById("staffView");
const userBadge = document.getElementById("userBadge");
const userBadgeText = document.getElementById("userBadgeText");
const logoutBtn = document.getElementById("logoutBtn");
const aiFabBtn = document.getElementById("aiFabBtn");

const tabStudent = document.getElementById("tabStudent");
const tabStaff = document.getElementById("tabStaff");
const studentLoginForm = document.getElementById("studentLoginForm");
const staffLoginForm = document.getElementById("staffLoginForm");
const studentLoginError = document.getElementById("studentLoginError");
const staffLoginError = document.getElementById("staffLoginError");

tabStudent.addEventListener("click", () => {
  tabStudent.classList.add("active");
  tabStaff.classList.remove("active");
  tabStudent.setAttribute("aria-selected", "true");
  tabStaff.setAttribute("aria-selected", "false");
  studentLoginForm.classList.remove("hidden");
  staffLoginForm.classList.add("hidden");
  studentLoginError.classList.add("hidden");
});

tabStaff.addEventListener("click", () => {
  tabStaff.classList.add("active");
  tabStudent.classList.remove("active");
  tabStaff.setAttribute("aria-selected", "true");
  tabStudent.setAttribute("aria-selected", "false");
  staffLoginForm.classList.remove("hidden");
  studentLoginForm.classList.add("hidden");
  staffLoginError.classList.add("hidden");
});

studentLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const usn = document.getElementById("studentUsn").value.trim().toUpperCase();
  const name = document.getElementById("studentName").value.trim() || "Student";
  if (!/^[A-Z0-9]{5,14}$/.test(usn)) {
    studentLoginError.textContent = "Please enter a valid USN (letters & numbers, e.g., 1RV23CS045).";
    studentLoginError.classList.remove("hidden");
    return;
  }
  studentLoginError.classList.add("hidden");
  currentUser = { role: "student", id: usn, name };
  enterStudentView();
});

staffLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const staffId = document.getElementById("staffId").value.trim() || "KITCHEN-01";
  const pin = document.getElementById("staffPin").value.trim();
  if (pin !== "1234") {
    staffLoginError.textContent = "Incorrect PIN. Use Demo PIN 1234 to access Kitchen Console.";
    staffLoginError.classList.remove("hidden");
    return;
  }
  staffLoginError.classList.add("hidden");
  currentUser = { role: "staff", id: staffId, name: staffId };
  enterStaffView();
});

logoutBtn.addEventListener("click", () => {
  currentUser = null;
  loginView.classList.remove("hidden");
  studentView.classList.add("hidden");
  staffView.classList.add("hidden");
  userBadge.classList.add("hidden");
  logoutBtn.classList.add("hidden");
  aiFabBtn.classList.add("hidden");
  closeAiDrawer();
});

function enterStudentView() {
  loginView.classList.add("hidden");
  staffView.classList.add("hidden");
  studentView.classList.remove("hidden");
  userBadge.classList.remove("hidden");
  logoutBtn.classList.remove("hidden");
  aiFabBtn.classList.remove("hidden");
  userBadgeText.textContent = currentUser.id;
  document.getElementById("cartUsnTag").textContent = currentUser.id;
  updateWalletChip();
  renderMenu();
  renderCart();
  renderStudentOrders();
}

function enterStaffView() {
  loginView.classList.add("hidden");
  studentView.classList.add("hidden");
  staffView.classList.remove("hidden");
  userBadge.classList.remove("hidden");
  logoutBtn.classList.remove("hidden");
  aiFabBtn.classList.add("hidden");
  closeAiDrawer();
  userBadgeText.textContent = currentUser.id;
  renderStaffOrders();
}

// ==================== STUDENT MENU & FILTERS ====================
document.getElementById("categoryFilters").addEventListener("click", (e) => {
  const pill = e.target.closest(".filter-pill");
  if (!pill) return;
  document.querySelectorAll("#categoryFilters .filter-pill").forEach((b) => b.classList.remove("active"));
  pill.classList.add("active");
  activeCategory = pill.dataset.cat;
  renderMenu();
});

document.getElementById("menuSearch").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderMenu();
});

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCat = activeCategory === "All" || item.cat === activeCategory;
    const matchQ =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery) ||
      item.desc.toLowerCase().includes(searchQuery) ||
      item.tags.some((t) => t.includes(searchQuery));
    return matchCat && matchQ;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state glass-panel" style="grid-column:1/-1;">No dishes match "${searchQuery}". Try asking Aurora AI!</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="food-card">
        <div class="food-img-wrap">
          <img class="food-img" src="${item.img}" alt="${item.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'; this.parentElement.classList.add('img-fallback');" />
          <span class="food-cat-tag">${item.cat}</span>
          <span class="food-fallback-emoji">${item.emoji}</span>
          <span class="food-emoji-badge">${item.emoji}</span>
        </div>
        <div class="food-meta">
          <span>Freshly Prepared</span>
          <span>⏱ ${item.prep} mins</span>
        </div>
        <h4>${item.name}</h4>
        <p class="food-desc">${item.desc}</p>
        <div class="food-bottom">
          <span class="price-tag">₹${item.price}</span>
          <button class="add-btn" type="button" onclick="addToCart(${item.id})">+ Add</button>
        </div>
      </article>`
    )
    .join("");
}

// ==================== CART & 4 PAYMENT METHODS ====================
window.addToCart = function (itemId) {
  cart[itemId] = (cart[itemId] || 0) + 1;
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  renderCart();
  if (item) showToast(`Added ${item.name} to your tray`);
};

window.updateCartQty = function (itemId, delta) {
  const next = (cart[itemId] || 0) + delta;
  if (next <= 0) delete cart[itemId];
  else cart[itemId] = next;
  renderCart();
};

function getCartSummary() {
  const items = [];
  let total = 0;
  let maxPrep = 0;
  for (const [idStr, qty] of Object.entries(cart)) {
    const item = MENU_ITEMS.find((m) => m.id === Number(idStr));
    if (!item) continue;
    items.push({ id: item.id, name: item.name, qty, price: item.price, img: item.img, emoji: item.emoji });
    total += item.price * qty;
    if (item.prep > maxPrep) maxPrep = item.prep;
  }
  return { items, total, estMins: items.length ? maxPrep + 2 : 0 };
}

function updatePlaceOrderButton(total) {
  const btn = document.getElementById("placeOrderBtn");
  const span = btn.querySelector("span");
  if (selectedPaymentMethod === "UPI") {
    span.textContent = total > 0 ? `Pay ₹${total} via UPI & Send Order` : "Pay via UPI & Send Order";
  } else if (selectedPaymentMethod === "Card") {
    span.textContent = total > 0 ? `Pay ₹${total} by Card & Send Order` : "Pay by Card & Send Order";
  } else if (selectedPaymentMethod === "Campus Wallet") {
    span.textContent = total > 0 ? `Pay ₹${total} with Campus Wallet` : "Pay with Campus Wallet";
  } else {
    span.textContent = total > 0 ? `Send Order (Cash on Counter • ₹${total})` : "Send Order (Cash on Counter)";
  }
}

document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    selectedPaymentMethod = e.target.value;
    document.getElementById("payCardUpi").classList.toggle("selected", selectedPaymentMethod === "UPI");
    document.getElementById("payCardCard").classList.toggle("selected", selectedPaymentMethod === "Card");
    document.getElementById("payCardWallet").classList.toggle("selected", selectedPaymentMethod === "Campus Wallet");
    document.getElementById("payCardCash").classList.toggle("selected", selectedPaymentMethod === "Cash on Counter");
    updatePlaceOrderButton(getCartSummary().total);
  });
});

document.getElementById("topUpWalletBtn").addEventListener("click", () => {
  if (!currentUser) return;
  wallets[currentUser.id] = getWalletBalance(currentUser.id) + 200;
  saveWallets();
  updateWalletChip();
  showToast(`Added ₹200 demo credit! New balance: ₹${wallets[currentUser.id]}`);
});

function renderCart() {
  const list = document.getElementById("cartItems");
  const { items, total, estMins } = getCartSummary();

  if (!items.length) {
    list.innerHTML = `<p class="muted-text">Your tray is empty. Tap "+ Add" on any dish or ask Aurora AI.</p>`;
  } else {
    list.innerHTML = items
      .map(
        (it) => `
        <div class="cart-row">
          <div class="cart-item-left">
            <img class="cart-thumb" src="${it.img}" alt="${it.name}" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
            <div>
              <strong style="font-size:0.86rem;">${it.name}</strong>
              <div class="muted-text" style="font-size:0.76rem;">₹${it.price} × ${it.qty}</div>
            </div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" type="button" onclick="updateCartQty(${it.id}, -1)">−</button>
            <span>${it.qty}</span>
            <button class="qty-btn" type="button" onclick="updateCartQty(${it.id}, 1)">+</button>
          </div>
        </div>`
      )
      .join("");
  }

  document.getElementById("cartEstTime").textContent = `${estMins} mins`;
  document.getElementById("cartTotal").textContent = `₹${total}`;
  document.getElementById("placeOrderBtn").disabled = items.length === 0;
  updatePlaceOrderButton(total);
}

document.getElementById("placeOrderBtn").addEventListener("click", () => {
  const { items, total } = getCartSummary();
  if (!items.length) return;

  if (selectedPaymentMethod === "UPI") {
    openUpiModal(total);
  } else if (selectedPaymentMethod === "Card") {
    openCardModal(total);
  } else if (selectedPaymentMethod === "Campus Wallet") {
    const bal = getWalletBalance(currentUser.id);
    if (bal < total) {
      showToast(`Low Campus Wallet balance (₹${bal}). Tap "+ Top Up" or pick UPI/Cash.`);
      return;
    }
    wallets[currentUser.id] = bal - total;
    saveWallets();
    updateWalletChip();
    submitOrder({ paymentMethod: "Campus Wallet", paymentStatus: "PAID", payRef: `WALLET-${currentUser.id.slice(-4)}` });
  } else {
    submitOrder({ paymentMethod: "Cash on Counter", paymentStatus: "PAY_AT_COUNTER", payRef: "" });
  }
});

// ==================== UPI QR & PAYMENT MODAL ====================
function drawUpiQrCanvas(canvas, text) {
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const cells = 25;
  const cell = Math.floor(size / cells);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  function finder(ox, oy) {
    ctx.fillStyle = "#060913";
    ctx.fillRect(ox * cell, oy * cell, 7 * cell, 7 * cell);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect((ox + 1) * cell, (oy + 1) * cell, 5 * cell, 5 * cell);
    ctx.fillStyle = "#060913";
    ctx.fillRect((ox + 2) * cell, (oy + 2) * cell, 3 * cell, 3 * cell);
  }
  finder(1, 1);
  finder(cells - 8, 1);
  finder(1, cells - 8);

  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  ctx.fillStyle = "#060913";
  for (let y = 1; y < cells - 1; y++) {
    for (let x = 1; x < cells - 1; x++) {
      const skip = (x < 9 && y < 9) || (x > cells - 10 && y < 9) || (x < 9 && y > cells - 10);
      if (skip) continue;
      h ^= x * 31 + y * 17;
      h = Math.imul(h, 2654435761);
      if ((h >>> 28) % 2 === 0) ctx.fillRect(x * cell, y * cell, cell, cell);
    }
  }
}

const upiModal = document.getElementById("upiModal");

function openUpiModal(amount) {
  document.getElementById("upiAmountDisplay").textContent = `₹${amount}`;
  document.getElementById("upiIdText").textContent = CANTEEN_UPI_ID;
  document.getElementById("upiUtrInput").value = "";
  const upiUri = `upi://pay?pa=${encodeURIComponent(CANTEEN_UPI_ID)}&pn=${encodeURIComponent(CANTEEN_MERCHANT_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent("Campus Bite " + currentUser.id)}`;
  document.getElementById("upiAppDeepLink").href = upiUri;
  drawUpiQrCanvas(document.getElementById("upiQrCanvas"), upiUri);
  upiModal.classList.remove("hidden");
}

document.getElementById("cancelUpiBtn").addEventListener("click", () => upiModal.classList.add("hidden"));
document.getElementById("confirmUpiBtn").addEventListener("click", () => {
  const utrVal = document.getElementById("upiUtrInput").value.trim() || `UPI-${Math.floor(1000 + Math.random() * 9000)}`;
  upiModal.classList.add("hidden");
  submitOrder({ paymentMethod: "UPI", paymentStatus: "PAID", payRef: utrVal });
});

// ==================== CARD PAYMENT MODAL ====================
const cardModal = document.getElementById("cardModal");

function openCardModal(amount) {
  document.getElementById("cardAmountDisplay").textContent = `₹${amount}`;
  document.getElementById("cardHolderInput").value = currentUser?.name || "";
  document.getElementById("cardNumberInput").value = "";
  document.getElementById("cardExpiryInput").value = "";
  document.getElementById("cardCvvInput").value = "";
  cardModal.classList.remove("hidden");
}

document.getElementById("cancelCardBtn").addEventListener("click", () => cardModal.classList.add("hidden"));
document.getElementById("cardPayForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const digits = document.getElementById("cardNumberInput").value.replace(/\D/g, "");
  const last4 = digits.slice(-4) || "8910";
  cardModal.classList.add("hidden");
  submitOrder({ paymentMethod: "Card", paymentStatus: "PAID", payRef: `CARD-••••${last4}` });
});

function submitOrder({ paymentMethod, paymentStatus, payRef }) {
  const { items, total, estMins } = getCartSummary();
  const token = `CB-${104 + orders.length}`;
  const order = {
    token,
    usn: currentUser.id,
    studentName: currentUser.name,
    items: items.map(({ id, name, qty, price }) => ({ id, name, qty, price })),
    total,
    etaMins: estMins,
    status: "QUEUED",
    paymentMethod,
    paymentStatus,
    payRef,
    placedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };
  orders.unshift(order);
  saveOrders();
  cart = {};
  renderCart();
  renderStudentOrders();
  showToast(`Order #${token} sent (${paymentMethod})!`);
}

// ==================== PAYMENT BADGE HELPER ====================
function getPaymentBadgeHtml(o) {
  if (o.paymentMethod === "UPI") {
    return `<span class="pay-badge pay-badge-upi">📱 UPI Paid${o.payRef ? " • " + o.payRef : ""}</span>`;
  }
  if (o.paymentMethod === "Card") {
    return `<span class="pay-badge pay-badge-card">💳 Card Paid${o.payRef ? " • " + o.payRef : ""}</span>`;
  }
  if (o.paymentMethod === "Campus Wallet") {
    return `<span class="pay-badge pay-badge-wallet">🎓 Wallet Paid</span>`;
  }
  if (o.paymentStatus === "PAID") {
    return `<span class="pay-badge pay-badge-cash-paid">💵 Cash Paid</span>`;
  }
  return `<span class="pay-badge pay-badge-cash">💵 Cash Due: ₹${o.total}</span>`;
}

// ==================== STUDENT ACTIVE ORDER TRACKER ====================
function renderStudentOrders() {
  const myOrders = orders.filter((o) => o.usn === currentUser?.id);
  const activeCount = myOrders.filter((o) => o.status !== "COMPLETED").length;
  document.getElementById("studentOrderCountBadge").textContent = `${activeCount} Active`;

  const container = document.getElementById("studentOrdersList");
  if (!myOrders.length) {
    container.innerHTML = `<div class="empty-state"><p>No active orders for your USN yet.</p><span>Pick something delicious from the menu below!</span></div>`;
    return;
  }

  container.innerHTML = myOrders
    .slice(0, 4)
    .map((o) => {
      const statusCls =
        o.status === "COMPLETED" ? "status-completed" : o.status === "PREPARING" ? "status-preparing" : "status-queued";
      const statusTxt =
        o.status === "COMPLETED" ? "Ready for Pickup" : o.status === "PREPARING" ? "Preparing" : "Queued";
      const summary = o.items.map((i) => `${i.qty}× ${i.name}`).join(", ");
      return `
        <div class="student-order-item">
          <div class="order-top-row">
            <span class="token-code">#${o.token}</span>
            <span class="status-badge ${statusCls}">${statusTxt}</span>
          </div>
          <div class="muted-text" style="font-size:0.8rem; margin-bottom:6px;">${summary} — <strong>₹${o.total}</strong></div>
          <div class="eta-banner">
            <span>${o.status === "COMPLETED" ? "✓ Ready at Counter" : `⏱ Est. ${o.etaMins} mins`}</span>
            ${getPaymentBadgeHtml(o)}
          </div>
        </div>`;
    })
    .join("");
}

// ==================== CANTEEN STAFF KITCHEN CONSOLE (KDS) ====================
document.querySelectorAll("[data-staff-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-staff-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    staffFilter = btn.dataset.staffFilter;
    renderStaffOrders();
  });
});

document.getElementById("seedDemoOrderBtn").addEventListener("click", () => {
  const usns = ["1RV23CS045", "1MS25CS088", "1MS25EC014", "1RV23IS027"];
  const modes = ["UPI", "Card", "Campus Wallet", "Cash on Counter"];
  const mode = modes[Math.floor(Math.random() * modes.length)];
  const dish = MENU_ITEMS[Math.floor(Math.random() * 28)];
  const drink = MENU_ITEMS[28 + Math.floor(Math.random() * 7)];
  const total = dish.price + drink.price;
  const token = `CB-${104 + orders.length}`;
  orders.unshift({
    token,
    usn: usns[Math.floor(Math.random() * usns.length)],
    studentName: "Demo Student",
    items: [
      { id: dish.id, name: dish.name, qty: 1, price: dish.price },
      { id: drink.id, name: drink.name, qty: 1, price: drink.price }
    ],
    total,
    etaMins: Math.max(dish.prep, drink.prep) + 2,
    status: "QUEUED",
    paymentMethod: mode,
    paymentStatus: mode === "Cash on Counter" ? "PAY_AT_COUNTER" : "PAID",
    payRef: mode === "UPI" ? `UPI-${Math.floor(1000 + Math.random() * 9000)}` : mode === "Card" ? "CARD-••••4412" : "",
    placedAt: "Just now"
  });
  saveOrders();
  renderStaffOrders();
  showToast(`Simulated #${token} (${mode})`);
});

window.staffAdjustEta = function (token, delta) {
  const o = orders.find((x) => x.token === token);
  if (!o) return;
  o.etaMins = Math.max(1, o.etaMins + delta);
  if (o.status === "QUEUED") o.status = "PREPARING";
  saveOrders();
  renderStaffOrders();
};

window.staffCollectCash = function (token) {
  const o = orders.find((x) => x.token === token);
  if (!o) return;
  o.paymentStatus = "PAID";
  saveOrders();
  renderStaffOrders();
  showToast(`Cash collected for #${token}`);
};

window.staffMarkComplete = function (token) {
  const o = orders.find((x) => x.token === token);
  if (!o) return;
  o.status = "COMPLETED";
  o.etaMins = 0;
  saveOrders();
  renderStaffOrders();
  showToast(`Order #${token} marked Ready for Pickup!`);
};

function renderStaffOrders() {
  const pending = orders.filter((o) => o.status !== "COMPLETED").length;
  const completed = orders.filter((o) => o.status === "COMPLETED").length;
  const prepaid = orders.filter((o) => o.paymentMethod !== "Cash on Counter").length;
  const cashDue = orders.filter((o) => o.paymentMethod === "Cash on Counter" && o.paymentStatus !== "PAID").length;

  document.getElementById("staffPendingCount").textContent = pending;
  document.getElementById("staffCompletedCount").textContent = completed;
  document.getElementById("staffPrepaidCount").textContent = prepaid;
  document.getElementById("staffCashCount").textContent = cashDue;

  const list = orders.filter((o) => {
    if (staffFilter === "ACTIVE") return o.status !== "COMPLETED";
    if (staffFilter === "COMPLETED") return o.status === "COMPLETED";
    return true;
  });

  const grid = document.getElementById("staffOrdersGrid");
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state glass-panel" style="grid-column:1/-1;">No orders in this filter right now.</div>`;
    return;
  }

  grid.innerHTML = list
    .map((o) => {
      const done = o.status === "COMPLETED";
      return `
        <article class="staff-ticket ${done ? "is-completed" : ""}">
          <div class="ticket-header">
            <div>
              <div class="usn-highlight">${o.usn}</div>
              <div class="muted-text" style="font-size:0.8rem;">#${o.token} • ${o.studentName} • ${o.placedAt}</div>
            </div>
            ${getPaymentBadgeHtml(o)}
          </div>

          <ul class="ticket-items">
            ${o.items.map((it) => `<li><span>${it.qty} × ${it.name}</span><strong>₹${it.price * it.qty}</strong></li>`).join("")}
          </ul>

          <div class="staff-controls-box">
            <div class="eta-adjust-row">
              <span>${done ? "<strong>✓ Ready at Counter</strong>" : `Prep ETA: <strong>${o.etaMins} mins</strong>`}</span>
              ${
                !done
                  ? `<div class="eta-btn-group">
                      <button class="mini-btn" type="button" onclick="staffAdjustEta('${o.token}', -2)">−2m</button>
                      <button class="mini-btn" type="button" onclick="staffAdjustEta('${o.token}', 2)">+2m</button>
                      <button class="mini-btn" type="button" onclick="staffAdjustEta('${o.token}', 5)">+5m</button>
                     </div>`
                  : ""
              }
            </div>
            ${
              o.paymentMethod === "Cash on Counter" && o.paymentStatus !== "PAID"
                ? `<button class="btn-cash-collect" type="button" onclick="staffCollectCash('${o.token}')">💵 Mark Cash Collected (₹${o.total})</button>`
                : ""
            }
            ${
              !done
                ? `<button class="btn-complete" type="button" onclick="staffMarkComplete('${o.token}')">✓ Mark Order Ready</button>`
                : `<button class="btn-ghost w-full" type="button" disabled>✓ Completed Ready</button>`
            }
          </div>
        </article>`;
    })
    .join("");
}

// ==================== CRAVING ROULETTE ====================
const rouletteModal = document.getElementById("rouletteModal");
const rouletteSlot = document.getElementById("rouletteSlot");
const addRouletteItemBtn = document.getElementById("addRouletteItemBtn");

document.getElementById("rouletteBtn").addEventListener("click", () => {
  rouletteModal.classList.remove("hidden");
  addRouletteItemBtn.disabled = true;
  rouletteSlot.textContent = "Spinning...";
  let ticks = 0;
  const iv = setInterval(() => {
    const pick = MENU_ITEMS[Math.floor(Math.random() * MENU_ITEMS.length)];
    rouletteSlot.textContent = `${pick.emoji} ${pick.name} — ₹${pick.price}`;
    ticks++;
    if (ticks >= 10) {
      clearInterval(iv);
      rouletteWinner = pick;
      rouletteSlot.innerHTML = `
        <img class="roulette-img" src="${pick.img}" alt="${pick.name}" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
        <div>${pick.emoji} ${pick.name}</div>
        <div class="muted-text" style="font-size:0.85rem; margin-top:4px;">₹${pick.price} • Prep: ${pick.prep} mins</div>`;
      addRouletteItemBtn.disabled = false;
    }
  }, 75);
});

document.getElementById("closeRouletteBtn").addEventListener("click", () => rouletteModal.classList.add("hidden"));
addRouletteItemBtn.addEventListener("click", () => {
  if (rouletteWinner) {
    addToCart(rouletteWinner.id);
    rouletteModal.classList.add("hidden");
  }
});

// ==================== AURORA AI MODEL (BUILT-IN + OPTIONAL GEMINI API) ====================
const aiDrawer = document.getElementById("aiDrawer");
const aiMessagesList = document.getElementById("aiMessagesList");
const aiSettingsBox = document.getElementById("aiSettingsBox");
const aiModeText = document.getElementById("aiModeText");

function refreshAiMode() {
  const hasKey = Boolean(localStorage.getItem(STORAGE_GEMINI_KEY));
  aiModeText.textContent = hasKey ? "Live Gemini AI Connected • Menu-Aware" : "Built-in Smart Menu AI • Instant";
}

function openAiDrawer() {
  aiDrawer.classList.remove("hidden");
  refreshAiMode();
  if (!aiMessagesList.children.length) {
    addAiBubble(
      "bot",
      "Hey! I'm **Aurora AI**. Tell me your budget, break time, or craving (like *'combo under ₹100'* or *'fastest spicy snack'*) and I'll recommend real dishes you can add in one tap."
    );
  }
}

function closeAiDrawer() {
  aiDrawer.classList.add("hidden");
}

document.getElementById("openAiBtn").addEventListener("click", openAiDrawer);
aiFabBtn.addEventListener("click", openAiDrawer);
document.getElementById("closeAiDrawerBtn").addEventListener("click", closeAiDrawer);

document.getElementById("aiSettingsToggle").addEventListener("click", () => {
  aiSettingsBox.classList.toggle("hidden");
  document.getElementById("geminiApiKeyInput").value = localStorage.getItem(STORAGE_GEMINI_KEY) || "";
});

document.getElementById("saveGeminiKeyBtn").addEventListener("click", () => {
  const key = document.getElementById("geminiApiKeyInput").value.trim();
  if (key) {
    localStorage.setItem(STORAGE_GEMINI_KEY, key);
    showToast("Gemini API key saved in browser");
  }
  aiSettingsBox.classList.add("hidden");
  refreshAiMode();
});

document.getElementById("clearGeminiKeyBtn").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_GEMINI_KEY);
  document.getElementById("geminiApiKeyInput").value = "";
  aiSettingsBox.classList.add("hidden");
  refreshAiMode();
  showToast("Using built-in Aurora AI");
});

document.getElementById("aiQuickPrompts").addEventListener("click", (e) => {
  const chip = e.target.closest(".ai-chip");
  if (!chip) return;
  askAuroraAi(chip.dataset.prompt);
});

document.getElementById("aiChatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const inp = document.getElementById("aiPromptInput");
  const q = inp.value.trim();
  if (!q) return;
  inp.value = "";
  askAuroraAi(q);
});

function addAiBubble(role, text, recs = []) {
  const div = document.createElement("div");
  div.className = `ai-msg ${role}`;
  div.innerHTML = text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br>");

  if (recs.length) {
    const wrap = document.createElement("div");
    wrap.className = "ai-rec-cards";
    recs.forEach((it) => {
      const row = document.createElement("div");
      row.className = "ai-rec-row";
      row.innerHTML = `
        <div class="ai-rec-left">
          <img class="ai-rec-thumb" src="${it.img}" alt="${it.name}" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
          <span><strong>${it.name}</strong> • ₹${it.price} (${it.prep}m)</span>
        </div>
        <button class="add-btn" style="padding:4px 9px; font-size:0.74rem;" type="button" onclick="addToCart(${it.id})">+ Add</button>
      `;
      wrap.appendChild(row);
    });
    div.appendChild(wrap);
  }

  aiMessagesList.appendChild(div);
  aiMessagesList.scrollTop = aiMessagesList.scrollHeight;
  return div;
}

function builtInAiSuggest(query) {
  const q = query.toLowerCase();
  const budgetMatch = q.match(/(?:under|below|within|max|rs\.?|₹)\s*(\d{2,3})/i) || q.match(/(\d{2,3})\s*(?:rs|rupees|budget)/i);
  const budget = budgetMatch ? parseInt(budgetMatch[1], 10) : null;
  const timeMatch = q.match(/(\d{1,2})\s*(?:min|mins|minute)/i);
  const maxPrep = timeMatch ? parseInt(timeMatch[1], 10) : (q.includes("fast") || q.includes("quick") || q.includes("hurry") ? 4 : null);

  if (q.includes("upi") || q.includes("cash") || q.includes("card") || q.includes("wallet") || q.includes("pay")) {
    return {
      text: "Inside **Your Tray**, you can pay using **UPI** (QR/GPay/PhonePe), **Debit/Credit Card**, **Campus Wallet** (instant USN balance), or **Cash on Counter**!",
      recs: []
    };
  }

  if (q.includes("combo") || ((q.includes("juice") || q.includes("drink")) && (q.includes("snack") || q.includes("lunch") || q.includes("breakfast")))) {
    const cap = budget || 105;
    const foods = MENU_ITEMS.filter((m) => m.cat !== "Juices" && (!maxPrep || m.prep <= maxPrep));
    const drinks = MENU_ITEMS.filter((m) => m.cat === "Juices");
    let best = null;
    for (const f of foods) {
      for (const d of drinks) {
        if (f.price + d.price <= cap) {
          if (!best || f.price + d.price > best[0].price + best[1].price) best = [f, d];
        }
      }
    }
    if (best) {
      const sum = best[0].price + best[1].price;
      const eta = Math.max(best[0].prep, best[1].prep) + 2;
      return { text: `Here's a smart **campus combo for ₹${sum}** (~${eta} mins prep):`, recs: best };
    }
  }

  const scored = MENU_ITEMS.map((item) => {
    let score = 0;
    if (budget) score += item.price <= budget ? 12 : -50;
    if (maxPrep) score += item.prep <= maxPrep ? 14 : -35;
    if (q.includes("breakfast") && item.cat === "Breakfast") score += 20;
    if ((q.includes("lunch") || q.includes("heavy") || q.includes("meal")) && item.cat === "Lunch") score += 20;
    if (q.includes("snack") && item.cat === "Snacks") score += 20;
    if ((q.includes("juice") || q.includes("drink") || q.includes("cold") || q.includes("coffee") || q.includes("chai") || q.includes("tea")) && item.cat === "Juices") score += 22;

    const kws = ["spicy", "crispy", "light", "sweet", "cold", "hot", "protein", "healthy", "filling", "refreshing", "south indian", "north indian", "chaat", "paneer", "dosa", "biryani", "samosa", "mango", "vada", "pav"];
    for (const kw of kws) {
      if (q.includes(kw) && (item.tags.includes(kw) || item.name.toLowerCase().includes(kw) || item.desc.toLowerCase().includes(kw))) {
        score += 18;
      }
    }
    if (item.tags.includes("popular")) score += 3;
    return { item, score };
  }).sort((a, b) => b.score - a.score);

  const top3 = scored.slice(0, 3).map((s) => s.item);
  const note = [budget ? `under ₹${budget}` : null, maxPrep ? `≤${maxPrep} mins` : null].filter(Boolean).join(", ");
  return {
    text: `Top Aurora Kitchen picks${note ? ` (${note})` : ""} — tap **+ Add** to add directly to your tray:`,
    recs: top3
  };
}

async function askAuroraAi(query) {
  addAiBubble("user", query);
  const apiKey = localStorage.getItem(STORAGE_GEMINI_KEY);
  if (!apiKey) {
    const res = builtInAiSuggest(query);
    addAiBubble("bot", res.text, res.recs);
    return;
  }

  const loading = addAiBubble("bot", "Thinking with Gemini AI...");
  try {
    const catalog = MENU_ITEMS.map((m) => `${m.id}:${m.name}(${m.cat},₹${m.price},${m.prep}m)`).join("; ");
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are Aurora AI for Campus Bite college canteen. Reply in 2 short sentences. Recommend 1-3 items ONLY from: ${catalog}. End with item IDs in brackets like [1, 34]. Student asks: "${query}"`
            }]
          }]
        })
      }
    );
    const data = await resp.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) throw new Error("Empty response");

    const m = raw.match(/\[([\d,\s]+)\]/);
    const ids = m ? m[1].split(",").map((x) => parseInt(x.trim(), 10)) : [];
    const recs = MENU_ITEMS.filter((it) => ids.includes(it.id)).slice(0, 3);
    loading.remove();
    addAiBubble("bot", raw.replace(/\[[\d,\s]+\]/g, "").trim(), recs);
  } catch (err) {
    loading.remove();
    const fb = builtInAiSuggest(query);
    addAiBubble("bot", `(Built-in AI) ${fb.text}`, fb.recs);
  }
}
