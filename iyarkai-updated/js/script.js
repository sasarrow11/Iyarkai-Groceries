(() => {
  const STORAGE_KEY = "iyarkai_cart";

  // ============ CATEGORY DEFINITIONS ============
  const categories = {
    "top": {
      name: "Top Categories",
      i18nKey: "catname_top",
      subcategories: ["All"],
    },
    "fruits-vegetables": {
      name: "Fruits & Vegetables",
      i18nKey: "catname_fv",
      subcategories: [
        "All", "Mangoes", "Seasonal Fruits", "Apples & Bananas",
        "Daily Picks", "Exotic Fruits", "Salads", "Leafy Vegetables", "Fruit Combos",
      ],
    },
    "grocery": {
      name: "Grocery & More",
      i18nKey: "catname_grocery",
      subcategories: ["All", "Rice & Grains", "Pulses & Dals", "Oils & Ghee", "Spices", "Atta & Flours", "Sugar & Salt"],
    },
    "snacks-drinks": {
      name: "Snacks & Drinks",
      i18nKey: "catname_snacks",
      subcategories: ["All", "Biscuits & Cookies", "Namkeen", "Juices", "Tea & Coffee", "Health Drinks"],
    },
    "household": {
      name: "Household Essentials",
      i18nKey: "catname_household",
      subcategories: ["All", "Detergents", "Cleaning", "Disposables", "Repellents", "Air Care"],
    },
    "grooming": {
      name: "Grooming & Hygiene",
      i18nKey: "catname_grooming",
      subcategories: ["All", "Bath & Body", "Hair Care", "Oral Care", "Skin Care", "Sanitary"],
    },
  };

  // ============ PRODUCTS ============
  const products = [
    { id: "fv1", name: "Mangosteen", price: 150, weight: "250 g", image: "img-mangosteen.png", category: "fruits-vegetables", subcategory: "Seasonal Fruits" },
    { id: "fv2", name: "watermelon", price: 110, weight: "250 g", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD0qedAEEvk9S0-G_e3ur6BXTD_5k7UJ4Cog&s", category: "fruits-vegetables", subcategory: "Seasonal Fruits" },
    { id: "fv2", name: "Grapes", price: 70, weight: "250 g", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Grapes%2C_Rostov-on-Don%2C_Russia.jpg/1280px-Grapes%2C_Rostov-on-Don%2C_Russia.jpg", category: "fruits-vegetables", subcategory: "Seasonal Fruits" },
    { id: "fv3", name: "Watermelon Salad", price: 25, weight: "1 Box (200 - 250 g)", image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=400&q=80", category: "fruits-vegetables", subcategory: "Salads" },
    { id: "fv4", name: "Banganapalli Mango", tamil: "Maambazham", price: 69, weight: "1 kg", image: "https://images.unsplash.com/photo-1605027990121-cbae9e0642df?w=400&q=80", category: "fruits-vegetables", subcategory: "Mangoes" },
    { id: "fv6", name: "Mixed Dry Fruits", price: 349, weight: "250 g", image: "img-mixed-dry-fruits.png", category: "fruits-vegetables", subcategory: "Dry fruits" },
    { id: "fv7", name: "Pineapple Salad", price: 35, weight: "1 Box (200 - 250 g)", image: "https://www.funfoodfrolic.com/wp-content/uploads/2020/08/Pineapple-Salad-Thumbnail.jpg", category: "fruits-vegetables", subcategory: "Salads" },
    { id: "fv8", name: "Muskmelon Salad", price: 30, weight: "1 Box (200 - 250 g)", image: "https://blogexplore.com/wp-content/uploads/2020/04/blogexplore.com-muskmelon-salad-recipe1.jpg", category: "fruits-vegetables", subcategory: "Salads" },
    { id: "fv9", name: "Banana Yellaki", tamil: "Yellaki", price: 89, weight: "1 kg", image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&q=80", category: "fruits-vegetables", subcategory: "Apples & Bananas" },
    { id: "fv10", name: "Muskmelon Rock", tamil: "Kirni Pazham", price: 42, weight: "1 pc (600 g - 1 kg)", image: "https://rukminim2.flixcart.com/image/480/640/jtx9evk0/plant-seed/u/s/j/1-wng-musk-melon-wonderland-original-imaff6fzwjf2vfcn.jpeg?q=90", category: "fruits-vegetables", subcategory: "Seasonal Fruits" },
    { id: "fv11", name: "Orange Mandarin", price: 56, weight: "2 pcs (200g - 300g)", image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&q=80", category: "fruits-vegetables", subcategory: "Daily Picks" },
    { id: "fv11", name: "Pomegranate", tamil: "Maadhulai", price: 185, weight: "500 g", image: "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=400&q=80", category: "fruits-vegetables", subcategory: "Daily Picks" },
    { id: "fv12", name: "Apple Royal Gala", price: 96, weight: "2 pcs (290g - 350g)", image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&q=80", category: "fruits-vegetables", subcategory: "Apples & Bananas" },
    { id: "fv13", name: "Banana Robusta", tamil: "Vazhaapazham", price: 39, weight: "1 kg", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&q=80", category: "fruits-vegetables", subcategory: "Apples & Bananas" },
    { id: "fv14", name: "Green Apple ", price: 99, weight: "1 kg", image: "https://images.pexels.com/photos/693794/pexels-photo-693794.jpeg", category: "fruits-vegetables", subcategory: "Apples & Bananas" },
    { id: "fv15", name: "Sweet Lime", tamil: "Sathkudi", price: 126, weight: "6 pcs (900g - 1200g)", image: "https://andamangreengrocers.com/wp-content/uploads/2021/12/sweet-lime-500x500-1.jpg", category: "fruits-vegetables", subcategory: "Daily Picks" },
    { id: "fv16", name: "Dragon Fruit", price: 199, weight: "2 pcs (400g - 500g)", image: "https://images.unsplash.com/photo-1527325678964-54921661f888?w=400&q=80", category: "fruits-vegetables", subcategory: "Exotic Fruits" },
    { id: "fv17", name: "Avocado", price: 249, weight: "2 pcs (300g - 400g)", image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&q=80", category: "fruits-vegetables", subcategory: "Exotic Fruits" },
    { id: "fv18", name: "Guava", price: 80, weight: "3 pcs (300g - 400g)", image: "https://www.health.com/thmb/XlWTD8TZF5574DVtMEfD-XSj5Lg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Guava-15d1050d22034909bfca038ef1f8aaa2.jpg", category: "fruits-vegetables", subcategory: "Exotic Fruits" },
    { id: "fv19", name: "kiwi", price: 70, weight: "3 pcs (300g - 400g)", image: "https://cdn.britannica.com/45/126445-050-4C0FA9F6/Kiwi-fruit.jpg", category: "fruits-vegetables", subcategory: "Exotic Fruits" },
    { id: "fv20", name: "Star Fruit", price: 100, weight: "1/2 kg", image: "https://www.bbassets.com/media/uploads/p/l/30000595_14-fresho-star-fruit.jpg", category: "fruits-vegetables", subcategory: "Exotic Fruits" },
    { id: "fv21", name: "Spinach", tamil: "Pasalai Keerai", price: 25, weight: "1 bunch (250g)", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80", category: "fruits-vegetables", subcategory: "Leafy Vegetables" },
    { id: "fv22", name: "Cabbage", tamil: "Goss", price: 30, weight: "1/2 kg", image: "https://hub.suttons.co.uk/wp-content/uploads/2025/01/suttons.cabbage.sunta_.jpg", category: "fruits-vegetables", subcategory: "Leafy Vegetables" },
    { id: "fv23", name: "Broccoli", tamil: "Pachai Poo Kosu", price: 40, weight: "1 kg", image: "https://storage.googleapis.com/multibhashi-website/website-media/2017/11/broccoli.jpg", category: "fruits-vegetables", subcategory: "Leafy Vegetables" },
    { id: "fv24", name: "Family Fruit Combo", price: 200, weight: "1 Box (1.5 - 2 kg)", image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&q=80", category: "fruits-vegetables", subcategory: "Fruit Combos" },
    { id: "g1", name: "Sona Masuri Rice", price: 720, weight: "10 kg", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80", category: "grocery", subcategory: "Rice & Grains" },
    { id: "g2", name: "Basmati Rice", price: 980, weight: "5 kg", image: "https://m.media-amazon.com/images/I/715EyrOdmRL._AC_UF894,1000_QL80_.jpg", category: "grocery", subcategory: "Rice & Grains" },
    { id: "g3", name: "Toor Dal", tamil: "Thuvaram Paruppu", price: 165, weight: "1 kg", image: "https://tiimg.tistatic.com/fp/1/007/105/fresh-toor-dal-for-cooking-135.jpg", category: "grocery", subcategory: "Pulses & Dals" },
    { id: "g4", name: "Moong Dal", tamil: "Pasi Paruppu", price: 145, weight: "1 kg", image: "https://healthybuddha.in/image/cache/catalog/Greenmoong-500x515.jpg", category: "grocery", subcategory: "Pulses & Dals" },
    { id: "g5", name: "Cold Pressed Coconut Oil", price: 320, weight: "1 L", image: "img-coconut-oil-minaliya.png", category: "grocery", subcategory: "Oils & Ghee" },
    { id: "g5b", name: "Coconut Oil (Parachute)", price: 180, weight: "500 ml", image: "img-parachute-coconut.png", category: "grocery", subcategory: "Oils & Ghee" },
    { id: "g6", name: "Pure Cow Ghee", price: 599, weight: "500 g", image: "https://images.unsplash.com/photo-1628773822503-930a7eaecf80?w=400&q=80", category: "grocery", subcategory: "Oils & Ghee" },
    { id: "g7", name: "Turmeric Powder", tamil: "Manjal", price: 89, weight: "200 g", image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80", category: "grocery", subcategory: "Spices" },
    { id: "g8", name: "Red Chilli Powder", tamil: "Milagai Thool", price: 110, weight: "200 g", image: "https://www.vasantmasala.com/cdn/shop/files/chilli-powder-spices-customise-672044_grande.jpg?v=1776339144", category: "grocery", subcategory: "Spices" },
    { id: "g9", name: "Whole Wheat Atta", price: 295, weight: "5 kg", image: "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=400&q=80", category: "grocery", subcategory: "Atta & Flours" },
    { id: "g10", name: "Ragi Flour", tamil: "Kezhvaragu", price: 95, weight: "500 g", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSi24HZp36mv72vJbNObgwXnCtj-p5OuxijQ&s", category: "grocery", subcategory: "Atta & Flours" },
    { id: "g11", name: "Organic Jaggery", tamil: "Vellam", price: 75, weight: "500 g", image: "https://m.media-amazon.com/images/I/71FAbn60bCL._AC_UF894,1000_QL80_.jpg", category: "grocery", subcategory: "Sugar & Salt" },
    { id: "g12", name: "Rock Salt", price: 45, weight: "1 kg", image: "https://5.imimg.com/data5/SELLER/Default/2024/7/437494913/EW/EI/PF/3295966/rock-salt-packaging-pouch.jpeg", category: "grocery", subcategory: "Sugar & Salt" },
    { id: "s1", name: "Whole Grain Cookies", price: 120, weight: "200 g", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80", category: "snacks-drinks", subcategory: "Biscuits & Cookies" },
    { id: "s2", name: "Multigrain Biscuits", price: 65, weight: "150 g", image: "https://images.unsplash.com/photo-1568051243851-f9b136146e97?w=400&q=80", category: "snacks-drinks", subcategory: "Biscuits & Cookies" },
    { id: "s3", name: "Burger ", price: 85, weight: "200 g", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80", category: "snacks-drinks", subcategory: "Namkeen" },
    { id: "s4", name: "Mixture Namkeen", price: 95, weight: "250 g", image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&q=80", category: "snacks-drinks", subcategory: "Namkeen" },
    { id: "s5", name: "Fresh Orange Juice", price: 60, weight: "500 ml", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80", category: "snacks-drinks", subcategory: "Juices" },
    { id: "s6", name: "COKE", price: 45, weight: "300 ml", image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=400&q=80", category: "snacks-drinks", subcategory: "Juices" },
    { id: "s7", name: "Organic Green Tea", price: 220, weight: "100 g", image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&q=80", category: "snacks-drinks", subcategory: "Tea & Coffee" },
    { id: "s8", name: "Filter Coffee Powder", price: 285, weight: "250 g", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80", category: "snacks-drinks", subcategory: "Tea & Coffee" },
    { id: "s9", name: "Health Mix Drink", price: 165, weight: "500 g", image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&q=80", category: "snacks-drinks", subcategory: "Health Drinks" },
    { id: "s10", name: "Ragi Malt Drink", price: 145, weight: "400 g", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80", category: "snacks-drinks", subcategory: "Health Drinks" },
    { id: "h1", name: "Eco Laundry Detergent", price: 199, weight: "1 kg", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSqHSdu1nRSZZ5dfdu0DSa98M7zkx5pnZQRhumm6D5uzik8OKmd3vkMCzsFtkHpzn-vXNqd8Hg2YxQoqxi-w9GUand5BuH57xJwFo25pTYpKmMACDmvYzAES0aTWeF7WL7PQ2vuUw&usqp=CAc", category: "household", subcategory: "Detergents" },
    { id: "h2", name: "Liquid Laundry Wash", price: 245, weight: "1 L", image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=400&q=80", category: "household", subcategory: "Detergents" },
    { id: "h3", name: "Floor Cleaner Lemon", price: 159, weight: "1 L", image: "img-vim-floor.png", category: "household", subcategory: "Cleaning" },
    { id: "h4", name: "Dish Wash Gel", price: 95, weight: "500 ml", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQckAvlhxQXMpL7T1L26SjNVxTT4HUWoNQxe78M5JtdF-71ep9I7uTj9ifiDZamKmN-3L2y2m6md9JtF3TYcK_KNPO3w66Y7l1tUF2E3gBsXW3KVh_PSrMvCfBtc8LdJXtl80b1Sg&usqp=CAc", category: "household", subcategory: "Cleaning" },
    { id: "h5", name: "Compostable Trash Bags", price: 149, weight: "30 pcs", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQhtGFtzlTqMqbridp_1W_qXkczSrTYEbn7k65EnrhLpVmow10ZpbPZKUHAzVeUkcViGQwHb2DOsNYczbIH5_al8zfQDaqpqhh9q46BoMgMCY6hW4KIWDWMS-5ZCxYRCvqTfrEfWA&usqp=CAc", category: "household", subcategory: "Disposables" },
    { id: "h6", name: "Paper Napkins", price: 85, weight: "100 pcs", image: "https://rukminim2.flixcart.com/image/480/480/klicfww0/facial-tissue/k/d/b/tissue-paper-200napkin-tshot-original-imagymcyj5gjbyyh.jpeg?q=90", category: "household", subcategory: "Disposables" },
    { id: "h7", name: "Herbal Mosquito Repellent", price: 175, weight: "60 ml", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTYdaPeu_nYdhSE1lmaNaAQ9qgLZ_3QtABhtGSzkxxUrBdD3IBeB9JHQPwcN7eeDu8tIBLDvyP7FS3BT7e8N8NSM4C7nfgYuVrPq0UkaTqbH1nyr5xR9O6bd-MnyvsJl1FkjYVWqA&usqp=CAc", category: "household", subcategory: "Repellents" },
    { id: "h8", name: "Natural Air Freshener", price: 199, weight: "200 ml", image: "https://houseofaroma.in/wp-content/uploads/2024/05/cidarwood-Patchouli-3.webp", category: "household", subcategory: "Air Care" },
    { id: "gh1", name: "Aloe Vera Bath Soap", price: 65, weight: "100 g", image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=400&q=80", category: "grooming", subcategory: "Bath & Body" },
    { id: "gh2", name: "Sandalwood Body Wash", price: 245, weight: "300 ml", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80", category: "grooming", subcategory: "Bath & Body" },
    { id: "gh3", name: "Herbal Shampoo", price: 285, weight: "250 ml", image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&q=80", category: "grooming", subcategory: "Hair Care" },
    { id: "gh4", name: "Coconut Hair Oil", price: 185, weight: "200 ml", image: "img-parachute-coconut.png", category: "grooming", subcategory: "Hair Care" },
    { id: "gh5", name: "Neem Toothpaste", price: 95, weight: "150 g", image: "img-colgate-neem.png", category: "grooming", subcategory: "Oral Care" },
    { id: "gh6", name: "Bamboo Toothbrush", price: 99, weight: "Pack of 2", image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&q=80", category: "grooming", subcategory: "Oral Care" },
    { id: "gh7", name: "Aloe Face Cream", price: 320, weight: "100 g", image: "https://images.unsplash.com/photo-1556228852-80b6e5eeff06?w=400&q=80", category: "grooming", subcategory: "Skin Care" },
    { id: "gh8", name: "Turmeric Face Wash", price: 195, weight: "100 ml", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&q=80", category: "grooming", subcategory: "Skin Care" },
    { id: "gh9", name: "Organic Cotton Pads", price: 145, weight: "Pack of 10", image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&q=80", category: "grooming", subcategory: "Sanitary" },
    { id: "gh10", name: "Hand Sanitizer Natural", price: 85, weight: "200 ml", image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=400&q=80", category: "grooming", subcategory: "Sanitary" },
  ];

  const topCategoryProductIds = ["fv3", "fv11", "fv1", "g5", "g6", "g7", "s5", "s7", "h3", "gh4", "gh5", "fv16"];

  // ============ UTILITIES ============
  const formatINR = (v) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v);

  // Translation helper — i18n.js is loaded before this script
  const tr = (key) => (typeof t === "function" ? t(key) : key);

  function readCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((x) => x && typeof x.id === "string")
        .map((x) => ({ id: x.id, qty: Number.isFinite(x.qty) ? x.qty : Number(x.qty) || 0 }))
        .filter((x) => x.qty > 0);
    } catch { return []; }
  }

  function writeCart(cart) { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); }
  function getCartCount() { return readCart().reduce((sum, item) => sum + item.qty, 0); }
  function setCartCountUI() {
    const count = getCartCount();
    document.querySelectorAll("[data-cart-count]").forEach((el) => { el.textContent = String(count); });
  }

  function addToCart(id) {
    const cart = readCart();
    const existing = cart.find((x) => x.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, qty: 1 });
    writeCart(cart);
    setCartCountUI();
  }

  function removeFromCart(id) { writeCart(readCart().filter((x) => x.id !== id)); setCartCountUI(); }
  function changeQty(id, delta) {
    const cart = readCart();
    const item = cart.find((x) => x.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    writeCart(cart);
    setCartCountUI();
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  }

  function initYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = year));
  }

  function initMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const links = document.querySelector("[data-nav-links]");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); },
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }

  // ============ PRODUCT CARD HTML (translated) ============
  function productCardHTML(p) {
    const translatedName = tr("prod_" + p.name) || p.name;
    const safeName = escapeHtml(translatedName);
    const tamilLabel = p.tamil ? ` <span style="color:var(--muted);font-weight:400;font-size:0.85em;">(${escapeHtml(p.tamil)})</span>` : "";
    const safeWeight = escapeHtml(p.weight || "");
    const addLabel = tr("card_add");
    return `
      <article class="card reveal">
        <div class="card-media">
          <img src="${p.image}" alt="${safeName}" loading="lazy" onerror="this.src='https://placehold.co/300x300/F1F0E5/4B3C25?text=${encodeURIComponent(translatedName)}'" />
          <span class="card-organic-badge" aria-label="Organic"></span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${safeName}${tamilLabel}</h3>
          <p class="card-weight">${safeWeight}</p>
          <div class="card-meta">
            <span class="price">${formatINR(p.price)}</span>
          </div>
          <button class="card-add" type="button" data-add-to-cart data-id="${p.id}">${addLabel}</button>
        </div>
      </article>
    `.trim();
  }

  function flashButton(btn) {
    const addedLabel = tr("card_added");
    const original = btn.getAttribute("data-original-label") || btn.textContent;
    btn.setAttribute("data-original-label", original);
    btn.textContent = addedLabel;
    btn.disabled = true;
    window.setTimeout(() => { btn.textContent = tr("card_add"); btn.disabled = false; }, 700);
  }

  function initAddToCartListeners() {
    document.addEventListener("click", (e) => {
      const btn = e.target?.closest?.("[data-add-to-cart]");
      if (!btn) return;
      const id = btn.getAttribute("data-id");
      if (!id) return;
      addToCart(id);
      flashButton(btn);
    });
  }

  // ============ CATEGORY PAGE ============
  function getQueryParam(name) { return new URLSearchParams(window.location.search).get(name); }

  function getCategoryProducts(catKey) {
    if (catKey === "top") {
      return topCategoryProductIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);
    }
    return products.filter((p) => p.category === catKey);
  }

  let _catKey = null;
  let _cat = null;
  let _allProducts = [];
  let _activeSub = "All";
  let _subcatRoot = null;
  let _productsRoot = null;
  let _productCountPill = null;
  let _titleEl = null;

  function renderSubcats() {
    if (!_subcatRoot) return;
    _subcatRoot.innerHTML = _cat.subcategories
      .map((sub) => {
        const translatedSub = tr("sub_" + sub) || sub;
        const thumb = sub === "All"
          ? (_allProducts[0]?.image || "")
          : (_allProducts.find((p) => p.subcategory === sub)?.image || _allProducts[0]?.image || "");
        return `
          <button class="subcat-item ${sub === _activeSub ? "is-active" : ""}" type="button" data-sub="${escapeHtml(sub)}">
            <span class="subcat-thumb">
              <img src="${thumb}" alt="" loading="lazy" onerror="this.style.display='none'" />
            </span>
            <span class="subcat-name">${escapeHtml(translatedSub)}</span>
          </button>
        `;
      }).join("");
  }

  function renderProducts() {
    if (!_productsRoot) return;
    let filtered = _allProducts.slice();
    if (_activeSub !== "All") filtered = filtered.filter((p) => p.subcategory === _activeSub);
    if (filtered.length === 0) {
      _productsRoot.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem 1rem;color:var(--muted);"><p style="font-size:1.1rem;margin:0 0 0.5rem;">No products found.</p></div>`;
    } else {
      _productsRoot.innerHTML = filtered.map(productCardHTML).join("");
    }
    const suffix = filtered.length === 1 ? tr("cat_items_suffix_one") : tr("cat_items_suffix_many");
    if (_productCountPill) _productCountPill.textContent = `${filtered.length} ${suffix}`;
    _productsRoot.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }

  function renderCategoryPage() {
    _titleEl = document.querySelector("[data-category-title]");
    _subcatRoot = document.querySelector("[data-subcat-list]");
    _productsRoot = document.querySelector("[data-products]");
    _productCountPill = document.querySelector("[data-product-count]");
    if (!_titleEl || !_subcatRoot || !_productsRoot) return;

    _catKey = getQueryParam("cat") || "fruits-vegetables";
    _cat = categories[_catKey] || categories["fruits-vegetables"];
    _allProducts = getCategoryProducts(_catKey);
    _activeSub = "All";

    // Translated category title
    const catTitle = tr(_cat.i18nKey) || _cat.name;
    _titleEl.textContent = catTitle;
    document.title = `Iyarkai Organic Stores • ${catTitle}`;

    renderSubcats();
    renderProducts();

    _subcatRoot.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sub]");
      if (!btn) return;
      _activeSub = btn.getAttribute("data-sub");
      renderSubcats();
      renderProducts();
      if (window.innerWidth < 980) {
        const main = document.querySelector(".category-main");
        if (main) main.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // ============ CART PAGE ============
  function renderCartPage() {
    const itemsRoot = document.querySelector("[data-cart-items]");
    if (!itemsRoot) return;
    const empty = document.querySelector("[data-cart-empty]");
    const subtotalEl = document.querySelector("[data-summary-subtotal]");
    const totalEl = document.querySelector("[data-summary-total]");
    const checkoutBtn = document.querySelector("[data-checkout]");
    const byId = new Map(products.map((p) => [p.id, p]));

    const rowHTML = (p, qty) => {
      const lineTotal = p.price * qty;
      const translatedName = tr("prod_" + p.name) || p.name;
      const tamilLabel = p.tamil ? ` <span style="color:var(--muted);font-weight:400;font-size:0.85em;">(${escapeHtml(p.tamil)})</span>` : "";
      return `
        <div class="cart-row" data-cart-row data-id="${p.id}">
          <div class="cart-item-title" data-cell>
            <span>${tr("cart_col_item")}</span>
            <span>${escapeHtml(translatedName)}${tamilLabel}<br><span style="font-size:0.82rem;color:var(--muted);font-weight:400;">${escapeHtml(p.weight || "")}</span></span>
          </div>
          <div class="right" data-cell><span>${tr("cart_col_price")}</span><span>${formatINR(p.price)}</span></div>
          <div class="center" data-cell>
            <span>${tr("cart_col_qty")}</span>
            <span class="qty">
              <button class="qty-btn" type="button" aria-label="Decrease quantity" data-qty-minus>−</button>
              <span class="qty-value" data-qty>${qty}</span>
              <button class="qty-btn" type="button" aria-label="Increase quantity" data-qty-plus>+</button>
            </span>
          </div>
          <div class="right" data-cell><span>${tr("cart_col_total")}</span><span>${formatINR(lineTotal)}</span></div>
          <div class="center" data-cell><span>${tr("cart_col_remove")}</span><button class="icon-btn" type="button" aria-label="Remove item" data-remove>✕</button></div>
        </div>
      `.trim();
    };

    const render = () => {
      const cart = readCart();
      const valid = cart.map((item) => ({ item, product: byId.get(item.id) })).filter((x) => Boolean(x.product));
      if (valid.length === 0) {
        itemsRoot.innerHTML = "";
        if (empty) empty.hidden = false;
        if (subtotalEl) subtotalEl.textContent = formatINR(0);
        if (totalEl) totalEl.textContent = formatINR(0);
        return;
      }
      if (empty) empty.hidden = true;
      const subtotal = valid.reduce((sum, x) => sum + x.product.price * x.item.qty, 0);
      if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
      if (totalEl) totalEl.textContent = formatINR(subtotal);
      itemsRoot.innerHTML = valid.map((x) => rowHTML(x.product, x.item.qty)).join("");
    };

    render();
    itemsRoot.addEventListener("click", (e) => {
      const target = e.target;
      const row = target?.closest?.("[data-cart-row]");
      const id = row?.getAttribute?.("data-id");
      if (!id) return;
      if (target.closest("[data-remove]")) { removeFromCart(id); render(); return; }
      if (target.closest("[data-qty-minus]")) { changeQty(id, -1); render(); return; }
      if (target.closest("[data-qty-plus]")) { changeQty(id, +1); render(); return; }
    });
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        alert("Demo checkout: cart saved locally. Connect a payment gateway to complete the flow.");
      });
    }

    // Re-render cart rows on lang change
    document.addEventListener("langchange", () => render());
  }

  // ============ LANG CHANGE — RE-RENDER DYNAMIC CONTENT ============
  document.addEventListener("langchange", () => {
    // Re-render category page (if present)
    if (_productsRoot) {
      const catTitle = tr(_cat.i18nKey) || _cat.name;
      if (_titleEl) _titleEl.textContent = catTitle;
      renderSubcats();
      renderProducts();
    }
  });

  // ============ INIT ============
  initYear();
  initMobileNav();
  initReveal();
  setCartCountUI();
  initAddToCartListeners();
  renderCategoryPage();
  renderCartPage();
})();
