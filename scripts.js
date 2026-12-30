/* scripts.js
   - recipes: dizisine yeni obje ekleyerek tarif ekle
   - her obje: id, title, thumb (görsel adresi), duration, difficulty, youtubeId, excerpt, description,
     ingredients[], steps[], tags[], cizim (görsel açılmazsa gösterilecek çizim: "menemen" veya "kek")
*/

const recipes = [
  {
    id: "kahvalti-pf",
    title: "Kolay Menemen",
    thumb: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder",
    duration: "15 dk",
    difficulty: "Kolay",
    youtubeId: "", // YouTube video id'n (boşsa video yerine Instagram bağlantısı çıkar)
    cizim: "menemen",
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
    youtubeId: "",
    cizim: "kek",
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

// ---------- Yardımcılar ----------
const $ = id => document.getElementById(id);

// Metni her zaman textContent ile yazar, HTML olarak yorumlamaz
function el(tag, props = {}, ...children){
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function drawing(name){
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", `#${name || "kek"}`);
  svg.append(use);
  return svg;
}

// ---------- Tarif kartı ----------
function createCard(recipe){
  const pic = el("div", { className: "card-pic" }, drawing(recipe.cizim));
  if(recipe.thumb){
    const img = el("img", { alt: "", loading: "lazy" });
    img.addEventListener("error", () => img.remove()); // altta çizim kalır
    img.src = recipe.thumb;
    pic.append(img);
  }
  return el("a", { className: "card", href: `#recipe-${recipe.id}` },
    pic,
    el("h3", { textContent: recipe.title }),
    el("p", { textContent: recipe.excerpt }),
    el("p", { className: "card-meta", textContent: `${recipe.duration} • ${recipe.difficulty}` })
  );
}

// ---------- Tarif detayı (#recipe-... adresiyle açılır) ----------
function renderDetail(recipe){
  const content = $("detail-content");
  const list = (tag, items) => el(tag, {}, ...items.map(t => el("li", { textContent: t })));

  const parts = [
    el("div", { className: "detail-top" },
      el("h2", { id: "detail-title", textContent: recipe.title }),
      el("p", { textContent: recipe.description }),
      el("p", { className: "detail-meta", textContent: `${recipe.duration} • ${recipe.difficulty}` })
    )
  ];

  if(recipe.youtubeId){
    parts.push(el("iframe", {
      className: "detail-video",
      src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(recipe.youtubeId)}?rel=0`,
      title: `${recipe.title} videosu`,
      allow: "encrypted-media; picture-in-picture; fullscreen"
    }));
  }

  parts.push(el("div", { className: "detail-body" },
    el("div", {}, el("h3", { textContent: "Malzemeler" }), list("ul", recipe.ingredients)),
    el("div", {}, el("h3", { textContent: "Hazırlanış" }), list("ol", recipe.steps))
  ));

  const foot = el("div", { className: "detail-foot" },
    el("div", { className: "actions" },
      el("a", { className: "btn", href: $("instagram").href, target: "_blank", rel: "noopener", textContent: "Videolarım Instagram'da" }))
  );
  // Ortak etiketi çok olan tarif önce gelir
  const common = r => (r.tags || []).filter(t => (recipe.tags || []).includes(t)).length;
  const others = recipes.filter(r => r !== recipe).sort((a, b) => common(b) - common(a)).slice(0, 3);
  if(others.length){
    foot.append(el("div", { className: "similar" },
      el("span", { textContent: "Diğer tarifler:" }),
      ...others.map(r => el("a", { href: `#recipe-${r.id}`, textContent: r.title }))
    ));
  }
  parts.push(foot);
  content.replaceChildren(...parts);
}

function handleHash(){
  const dialog = $("recipe-detail");
  const recipe = recipes.find(r => location.hash === `#recipe-${r.id}`);
  if(recipe){
    renderDetail(recipe);
    if(!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  } else if(dialog.open){
    dialog.close();
  }
}

// ---------- Siteyi paylaş ----------
async function shareSite(){
  const url = location.origin === "null" ? location.href.split("#")[0] : location.origin + location.pathname;
  const status = $("share-status");
  try{
    if(navigator.share){
      await navigator.share({ title: document.title, url });
    } else {
      await navigator.clipboard.writeText(url);
      status.textContent = "Bağlantı kopyalandı.";
    }
  } catch(err){
    if(err.name !== "AbortError") status.textContent = `Kopyalanamadı. Site adresi: ${url}`;
  }
}

// ---------- Başlangıç ----------
document.addEventListener("DOMContentLoaded", () => {
  $("year").textContent = new Date().getFullYear();
  $("recipes-grid").append(...recipes.map(createCard));

  const menuBtn = $("menu-btn"), nav = $("nav");
  const setMenu = open => { nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if(e.target.closest("a")) setMenu(false); });

  const dialog = $("recipe-detail");
  $("detail-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if(e.target === dialog) dialog.close(); }); // boşluğa dokununca
  dialog.addEventListener("close", () => {
    $("detail-content").replaceChildren(); // video varsa durur
    if(location.hash.startsWith("#recipe-")) history.replaceState(null, "", location.pathname + location.search);
  });

  $("share-btn").addEventListener("click", shareSite);
  window.addEventListener("hashchange", handleHash);
  handleHash();
});
