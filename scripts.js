/* scripts.js
   - recipes: dizisine yeni obje ekleyerek içerik ekle
   - her obje: id, title, thumb (url), duration, difficulty, youtubeId, excerpt, description, ingredients[], steps[], tags[]
*/

const recipes = [
    {
    id: "kahvalti-pf",
    title: "Kolay Menemen",
    thumb: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder",
    duration: "15 dk",
    difficulty: "Kolay",
    youtubeId: "dQw4w9WgXcQ", // örnek id - bunu kendi YT id'n ile değiştir
    excerpt: "Domatesli, biberli, hızlı kahvaltılık menemen.",
    description: "Bu menemen tarifi kolay ve hızlı. Kahvaltılarda veya pratik öğünlerde ideal.",
    ingredients: [
      "3 adet yumurta",
      "2 adet domates",
      "1 adet yeşil biber",
      "Tuz, karabiber",
      "2 yemek kaşığı zeytinyağı"
    ],
    steps: [
      "Biberleri doğrayıp tavada zeytinyağında soteleyin.",
      "Doğranmış domatesleri ekleyip suyunu çekene kadar pişirin.",
      "Yumurtaları kırıp karıştırarak pişirin. Tuz ve karabiber ile servis edin."
    ],
    tags: ["kahvaltı","pratik","videolu"]
  },

  {
    id: "tatli-cc",
    title: "Çikolatalı Küçük Kek",
    thumb: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder",
    duration: "35 dk",
    difficulty: "Orta",
    youtubeId: "oHg5SJYRHA0",
    excerpt: "Yumuşacık, çikolata dolu mini kekler.",
    description: "Mutfakta kolayca hazırlayabileceğiniz, yoğun çikolata lezzetli mini kek tarifi.",
    ingredients: [
      "2 yumurta",
      "1 su bardağı şeker",
      "1 su bardağı un",
      "1/2 su bardağı kakao",
      "1/2 su bardağı süt",
      "1 çay bardağı sıvı yağ",
      "1 paket kabartma tozu"
    ],
    steps: [
      "Yumurta ve şekeri çırpın.",
      "Süt ve yağı ekleyip karıştırın.",
      "Kuru malzemeleri eleyerek ekleyip karıştırın.",
      "Kalıplara döküp 180°C'de 20-25 dk pişirin."
    ],
    tags: ["tatlı","fırın"]
  }
];

// ---------- Başlangıç ----------
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("recipes-grid");
  const yearEl = document.getElementById("year");
  yearEl.textContent = new Date().getFullYear();

  // Grid'e kartları ekle
  recipes.forEach(r => grid.appendChild(createCard(r)));

  // Mobile menu toggler
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  mobileBtn.addEventListener("click", () => {
    mobileNav.style.display = mobileNav.style.display === "block" ? "none" : "block";
  });

  // Hash change ile detay açma / kapama
  window.addEventListener("hashchange", handleHash);
  handleHash(); // sayfa ilk açıldığında kontrol et

  // Close button for detail
  document.getElementById("detail-close").addEventListener("click", closeDetail);
  document.getElementById("detail-backdrop").addEventListener("click", closeDetail);

  // Home link resets hash
  document.getElementById("home-link").addEventListener("click", e => { e.preventDefault(); location.hash = ""; });
  document.getElementById("link-home").addEventListener("click", e => { e.preventDefault(); location.hash = ""; });
});

// Create a single card element
function createCard(recipe){
  const wrapper = document.createElement("div");
  wrapper.className = "card";
  wrapper.setAttribute("data-id", recipe.id);

  const inner = document.createElement("div");
  inner.className = "card-inner";

  // FRONT
  const front = document.createElement("div");
  front.className = "card-front";
  const img = document.createElement("img");
  img.src = recipe.thumb;
  img.alt = recipe.title;
  front.appendChild(img);
  const meta = document.createElement("div");
  meta.className = "meta";
  meta.textContent = `${recipe.duration} • ${recipe.difficulty}`;
  front.appendChild(meta);

  // BACK
  const back = document.createElement("div");
  back.className = "card-back";
  const h3 = document.createElement("h3");
  h3.textContent = recipe.title;
  const p = document.createElement("p");
  p.textContent = recipe.excerpt;
  back.appendChild(h3);
  back.appendChild(p);

  const tagsWrap = document.createElement("div");
  tagsWrap.className = "tags";
  (recipe.tags || []).forEach(t => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = t;
    tagsWrap.appendChild(span);
  });
  back.appendChild(tagsWrap);

  inner.appendChild(front);
  inner.appendChild(back);
  wrapper.appendChild(inner);

  // Hover handled by CSS. Add click behavior:
  // - On click (or Enter key), go to detail view (hash)
  wrapper.addEventListener("click", (e) => {
    // If click was on card but user wanted flip (mobile), we'll toggle flip on small screens
    if(window.innerWidth <= 680){
      // toggle data attribute flip
      const isFlipped = wrapper.getAttribute("data-flip") === "true";
      wrapper.setAttribute("data-flip", isFlipped ? "false" : "true");
      // stop propagation so it doesn't open detail immediately
      // but if double click quickly, user can open detail via small button; simpler: long press not implemented
      return;
    }
    // desktop: open detail
    location.hash = `#recipe-${recipe.id}`;
  });

  // keyboard accessibility
  wrapper.tabIndex = 0;
  wrapper.addEventListener("keypress", (e) => {
    if(e.key === "Enter") location.hash = `#recipe-${recipe.id}`;
  });

  // Double-click to open on mobile (optional)
  wrapper.addEventListener("dblclick", () => location.hash = `#recipe-${recipe.id}`);

  return wrapper;
}

// Handle the hash (e.g. #recipe-kahvalti-pf) to show or hide detail
function handleHash(){
  const hash = location.hash || "";
  if(hash.startsWith("#recipe-")){
    const id = hash.replace("#recipe-","");
    const recipe = recipes.find(r => r.id === id);
    if(recipe) openDetail(recipe);
    else closeDetail();
  } else {
    closeDetail();
  }
}

// Render detail panel
function openDetail(recipe){
  const detail = document.getElementById("recipe-detail");
  detail.setAttribute("aria-hidden","false");

  const content = document.getElementById("detail-content");
  content.innerHTML = ""; // temizle

  // Başlık
  const header = document.createElement("div");
  header.style.padding = "18px 24px 0";
  const h2 = document.createElement("h2");
  h2.textContent = recipe.title;
  header.appendChild(h2);
  content.appendChild(header);

  // Body (video + aside)
  const body = document.createElement("div");
  body.className = "detail-body";

  // Video ve açıklama
  const main = document.createElement("div");

  // YouTube iframe
  const videoWrap = document.createElement("div");
  videoWrap.className = "video-wrap";
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube.com/embed/${recipe.youtubeId}?rel=0`;
  iframe.loading = "lazy";
  iframe.title = recipe.title + " - video";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
  iframe.allowFullscreen = true;
  videoWrap.appendChild(iframe);
  main.appendChild(videoWrap);

  // Açıklama
  const desc = document.createElement("div");
  desc.style.padding = "14px 0 0";
  const dd = document.createElement("p");
  dd.textContent = recipe.description;
  desc.appendChild(dd);
  main.appendChild(desc);

  // Aside (malzemeler)
  const aside = document.createElement("aside");
  aside.className = "detail-aside";
  const time = document.createElement("div");
  time.style.marginBottom = "10px";
  time.innerHTML = `<strong>Süre:</strong> ${recipe.duration} <br><strong>Zorluk:</strong> ${recipe.difficulty}`;
  aside.appendChild(time);

  const ingH = document.createElement("h4");
  ingH.textContent = "Malzemeler";
  aside.appendChild(ingH);
  const ul = document.createElement("ul");
  ul.className = "ingredients";
  recipe.ingredients.forEach(i => {
    const li = document.createElement("li");
    li.textContent = i;
    ul.appendChild(li);
  });
  aside.appendChild(ul);

  // Adımlar
  const stepsWrap = document.createElement("div");
  stepsWrap.style.gridColumn = "1 / -1";
  stepsWrap.style.padding = "0 24px 24px";
  stepsWrap.innerHTML = "<h3>Hazırlanış</h3>";
  const ol = document.createElement("ol");
  recipe.steps.forEach(s => {
    const li = document.createElement("li");
    li.style.marginBottom = "8px";
    li.textContent = s;
    ol.appendChild(li);
  });
  stepsWrap.appendChild(ol);

  body.appendChild(main);
  body.appendChild(aside);
  content.appendChild(body);
  content.appendChild(stepsWrap);

  // Benzer tarifler (basit)
  const sim = document.createElement("div");
  sim.style.padding = "0 24px 24px";
  sim.innerHTML = "<h4>Benzer Tarifler</h4>";
  const simRow = document.createElement("div");
  simRow.style.display = "flex";
  simRow.style.gap = "10px";
  simRow.style.flexWrap = "wrap";
  recipes.filter(r => r.id !== recipe.id).slice(0,3).forEach(r => {
    const c = document.createElement("button");
    c.className = "btn";
    c.style.padding = "8px 10px";
    c.textContent = r.title;
    c.addEventListener("click", () => {
      location.hash = `#recipe-${r.id}`;
    });
    simRow.appendChild(c);
  });
  sim.appendChild(simRow);
  content.appendChild(sim);

  // scroll top of detail panel
  const panel = document.querySelector(".detail-panel");
  if(panel) panel.scrollTop = 0;
}

// Close detail
function closeDetail(){
  const detail = document.getElementById("recipe-detail");
  detail.setAttribute("aria-hidden","true");
  if(location.hash && location.hash.startsWith("#recipe-")) history.pushState("", document.title, window.location.pathname + window.location.search);
}

/* SIMPLE: Add a method to programmatically add a recipe (useful for later) */
function addRecipe(recipeObj){
  recipes.unshift(recipeObj); // başa ekle
  const grid = document.getElementById("recipes-grid");
  grid.insertBefore(createCard(recipeObj), grid.firstChild);
}
