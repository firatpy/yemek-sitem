/* scripts.js
   Tarif eklemek için recipes dizisine yeni obje ekle:
   - id, title, excerpt, description, ingredients[], steps[], tags[]
   - note: kartta görünen kısa bilgi ("Fırınsız", "15 dk · Kolay")
   - youtubeId: video adresindeki kimlik (youtube.com/shorts/KIMLIK)
   - thumb: gorseller/ klasöründeki dikey kapak. Kapağı olan tarifler kart, olmayanlar listede çıkar.
   - focus: kartta kapağın hangi bölümü görünsün (%0 üst, %100 alt)
*/

// "En çok izlenen" bölümünde gösterilecek tarifin id'si
const featuredId = "altin-badem-kurabiyesi";

const recipes = [
  {
    id: "altin-badem-kurabiyesi",
    title: "Altın Badem Kurabiyesi",
    note: "180°C'de 20 dk",
    youtubeId: "nYpyNbB-Ed8",
    thumb: "gorseller/kurabiye.jpg",
    excerpt: "Limon esintili, kıyır kıyır.",
    description: "Bu kurabiyenin sırrı ne mi? İçinde gizli bir yaz güneşi var. Beyaz çikolata, limon ve badem buluştu, ortaya kıyır kıyır efsane bir kurabiye çıktı!",
    ingredients: [
      "1 yumurta",
      "1 su bardağı pudra şekeri",
      "1 çay bardağı sıvı yağ",
      "1 su bardağı nişasta (mısır veya buğday)",
      "150 g oda sıcaklığında margarin (tereyağı da olur)",
      "2 - 2,5 su bardağı un (kontrollü ekle)",
      "1 paket kabartma tozu",
      "1 paket şekerli vanilin",
      "1 yeşil limonun kabuğu rendesi ve suyu",
      "1 avuç iri kıyım badem",
      "60-70 g beyaz çikolata parçaları",
      "Üzeri için Hindistan cevizi ve badem"
    ],
    steps: [
      "Yumurtayı ve pudra şekerini çırp.",
      "Sıvı yağı ekle, karıştır.",
      "Nişastayı ilave et, karıştırmaya devam et.",
      "Margarini ekleyip elinle pürüzsüz hale getir.",
      "Unu azar azar ekleyerek yoğur. Sonra kabartma tozu ve vanilini ekle.",
      "Limon kabuğu rendesini ve suyunu ekle.",
      "Badem ve beyaz çikolata parçalarını kat, yoğur.",
      "Elinle yuvarlayıp şekil ver.",
      "Yağlı kağıda diz, üstlerine Hindistan cevizi serp, badem koy.",
      "180°C fırında yaklaşık 20 dakika pişir. Kenarları hafif kızarınca tamamdır!"
    ],
    tags: ["tatlı", "kurabiye", "fırın"]
  },
  {
    id: "sucuklu-kasarli-patates",
    title: "Sucuklu Kaşarlı Patates",
    note: "200°C'de 5 dk",
    youtubeId: "AZI5Ri9zqhw",
    thumb: "gorseller/patates.jpg",
    focus: "78%",
    excerpt: "5 dakikada nefis bir atıştırmalık.",
    description: "5 dakikada nefis bir atıştırmalık! Kahvaltıya çok yakışmaz mı?",
    ingredients: ["Patates", "Kaşar", "Sucuk", "Salçalı ketçap sos"],
    steps: [
      "Kızarmış patatesleri çöp şişe diz.",
      "Sosu üzerine sür.",
      "Kaşar ekle.",
      "Sucukları diz.",
      "200°C fırında 5 dakika pişir. Sucuklar pişince çıkar."
    ],
    tags: ["atıştırmalık", "kahvaltı", "fırın"]
  },
  {
    id: "muzlu-dilim-pasta",
    title: "Muzlu Dilim Pasta",
    note: "Fırınsız",
    youtubeId: "CSTyI9yYq8k",
    thumb: "gorseller/pasta.jpg",
    focus: "70%",
    excerpt: "Zahmetsiz ve aşırı pratik.",
    description: "Fırınsız, zahmetsiz ve aşırı pratik muzlu dilim pasta!",
    ingredients: [
      "2 paket kakaolu bisküvi",
      "1 adet muz",
      "1 çay bardağından 2 parmak eksik süt",
      "1 yemek kaşığı kakao",
      "2 yemek kaşığı pudra şekeri",
      "2 tatlı kaşığı Hindistan cevizi",
      "2-3 yemek kaşığı eritilmiş çikolata (isteğe bağlı)",
      "Üzeri için eritilmiş çikolata veya çikolata sosu"
    ],
    steps: [
      "Bisküvileri rondodan geçir.",
      "Üzerine kakao, pudra şekeri, süt ve Hindistan cevizini ekleyip yoğur. Çok kuruysa biraz süt, çok yumuşaksa bisküvi ekle.",
      "Streç film serip karışımı dikdörtgen şeklinde yay ve rulo şeklinde sar.",
      "Dondurucuda 1 saat dinlendir.",
      "Dilimleyip üzerini eritilmiş çikolataya batır veya çikolata sosu gezdir."
    ],
    tags: ["tatlı", "fırınsız"]
  },
  {
    id: "cikolatali-kruvasan-pogaca",
    title: "Çikolatalı Kruvasan Poğaça",
    note: "180°C'de 30 dk",
    youtubeId: "Yy41c34lcjU",
    thumb: "gorseller/pogaca.jpg",
    focus: "18%",
    excerpt: "Kakaolu hamur, içi çikolatalı.",
    description: "Aradığınız o en pratik viral çikolatalı kruvasan poğaça!",
    ingredients: [
      "1 su bardağı ılık süt",
      "1 su bardağı ılık su",
      "1 çay bardağı sıvı yağ",
      "1 yumurta akı (sarısı üzerine)",
      "1 paket instant maya",
      "2 çay kaşığı şeker",
      "2 çay kaşığı tuz",
      "4,5 - 5 su bardağı un",
      "2 yemek kaşığı kakao",
      "Sürülebilir veya parça çikolata"
    ],
    steps: [
      "Un ve kakao hariç malzemeleri karıştır, unu ekleyip yoğur.",
      "Hamuru ikiye bölüp bir yarısına kakao yedir. İkisini de 40 dakika mayalandır.",
      "Sade hamuru açıp ortasına kakaolu hamuru koyarak kapat.",
      "Tek parça halinde açıp üçgenler kes, geniş kısımlarına çikolata koyup kruvasan gibi sar.",
      "Tepside 30 dakika mayalandırıp yumurta sarısı sür. 180°C'de 30 dakika pişir."
    ],
    tags: ["hamur işi", "tatlı", "fırın"]
  },
  {
    id: "doritoslu-misir",
    title: "Doritoslu Mısır",
    note: "Tavada",
    youtubeId: "rmh0y4msmag",
    thumb: "gorseller/misir.jpg",
    focus: "92%",
    excerpt: "Bol kaşarlı, baharatlı atıştırmalık.",
    description: "Favori atıştırmalıklarından biri olacak!",
    ingredients: [
      "300 g mısır",
      "1 yemek kaşığı tereyağı",
      "100 ml süt",
      "Rendelenmiş kaşar peyniri",
      "Pul biber",
      "Kırmızı toz biber",
      "Karabiber",
      "Tuz",
      "Servis için Doritos"
    ],
    steps: [
      "Tereyağını tavada erit.",
      "Mısırı ekleyip kavur.",
      "Baharatları ve sütü ekleyip karıştır.",
      "Süt çekince kaşarı ilave edip erit.",
      "Doritos ile servis et."
    ],
    tags: ["atıştırmalık", "tavada"]
  },
  {
    id: "badem-draje",
    title: "Çikolata Kaplı Badem Draje",
    note: "Fırınsız",
    youtubeId: "9VdAypgsDRU",
    thumb: "gorseller/draje.jpg",
    focus: "82%",
    excerpt: "Markettekileri unutturacak tarif.",
    description: "Çikolata kaplı badem draje, markettekileri unutturacak tarif.",
    ingredients: ["120 g badem", "150 g sütlü çikolata", "2-3 yemek kaşığı kakao"],
    steps: [
      "Bademleri tavada kavur ve soğumaya bırak.",
      "Çikolatayı benmari usulü erit.",
      "Bademleri çikolatayla güzelce karıştır.",
      "Hafifçe soğut, donmadan kapaklı bir kaba al.",
      "Kakaoyu ekleyip kuvvetlice çalkala. İlk başta topaklanabilir, çalkaladıkça açılır.",
      "Temiz bir kavanoza alıp çalkalamaya devam et. Gerekirse azar azar kakao ekle ve servis et."
    ],
    tags: ["tatlı", "atıştırmalık", "fırınsız"]
  },
  {
    id: "limonlu-orman-meyveli-kek",
    title: "Limonlu Orman Meyveli Kek",
    note: "160°C'de 45-50 dk",
    youtubeId: "lmT1YyzwMts",
    thumb: "gorseller/kek.jpg",
    focus: "62%",
    excerpt: "Ferah ve hazırlaması çok pratik.",
    description: "Limon ve orman meyvelerinin ferahlığıyla, hazırlaması en pratik kek tarifi!",
    ingredients: [
      "1 adet limon",
      "3 adet yumurta",
      "1 su bardağı şeker",
      "1 su bardağı süt",
      "Yarım su bardağı yağ",
      "2,5 su bardağı un",
      "1 paket kabartma tozu",
      "1 paket vanilya",
      "1 avuç orman meyvesi"
    ],
    steps: [
      "Orman meyveleri hariç tüm malzemeleri mikserle güzelce karıştır.",
      "Karışımı fırın kabına al, üzerine orman meyvelerini ekle.",
      "Önceden ısıtılmış 160°C fırında, kontrollü şekilde yaklaşık 45-50 dakika pişir."
    ],
    tags: ["tatlı", "kek", "fırın"]
  },
  {
    id: "kahvalti-pf",
    title: "Kolay Menemen",
    note: "15 dk · Kolay",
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
    note: "35 dk · Orta",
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

function photo(src, focus){
  const img = el("img", { alt: "", loading: "lazy", src });
  if(focus) img.style.objectPosition = `50% ${focus}`;
  return img;
}

// Kapak ve oynat düğmesi. Dokununca video sayfanın içinde açılır,
// dosya bilgisayardan açıldıysa (file://) YouTube'a gider.
function videoCover(recipe){
  const frame = el("div", { className: "video-frame" });
  const link = el("a", {
    className: "video-play", target: "_blank", rel: "noopener",
    href: `https://www.youtube.com/shorts/${recipe.youtubeId}`,
    ariaLabel: `${recipe.title} videosunu izle`
  }, photo(recipe.thumb), el("span"));
  link.addEventListener("click", e => {
    if(!location.protocol.startsWith("http")) return;
    e.preventDefault();
    const iframe = el("iframe", {
      title: `${recipe.title} videosu`,
      allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
      referrerPolicy: "strict-origin-when-cross-origin",
      src: `https://www.youtube.com/embed/${recipe.youtubeId}?autoplay=1&playsinline=1&rel=0`
    });
    frame.replaceChildren(iframe);
    iframe.focus();
  });
  frame.append(link);
  return frame;
}

// ---------- Tarif listesi ----------
function createCard(recipe){
  return el("a", { className: "card gir", href: `#recipe-${recipe.id}` },
    el("div", { className: "card-pic" }, photo(recipe.thumb, recipe.focus)),
    el("h3", { textContent: recipe.title }),
    el("p", { textContent: recipe.excerpt }),
    el("p", { className: "card-meta", textContent: recipe.note })
  );
}

function createRow(recipe){
  return el("li", { className: "gir" }, el("a", { href: `#recipe-${recipe.id}` },
    el("h3", { textContent: recipe.title }),
    el("span", { textContent: recipe.excerpt }),
    el("span", { textContent: recipe.note })
  ));
}

function renderRecipes(){
  const top = recipes.find(r => r.id === featuredId);
  $("video-title").textContent = top.title;
  $("video-text").textContent = top.description;
  $("video-recipe").href = `#recipe-${top.id}`;
  $("video-slot").replaceChildren(videoCover(top));

  const rest = recipes.filter(r => r !== top);
  $("recipes-grid").append(...rest.filter(r => r.thumb).map(createCard));
  $("recipes-list").append(...rest.filter(r => !r.thumb).map(createRow));
}

// ---------- Hareketler ----------
function leaf(){
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", "#yaprak");
  svg.append(use);
  return svg;
}

function startMotion(){
  // Şerit iki kez yazılır, yarısı kadar kayınca başa sarması görünmez
  for(let i = 0; i < 2; i++) recipes.forEach(r => $("serit").append(el("span", { textContent: r.title }), leaf()));

  // Bölümler ekrana girince yumuşakça belirir, yan yana olanlar sırayla
  const items = document.querySelectorAll(".gir");
  const show = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      e.target.style.transitionDelay = `${i * 90}ms`;
      e.target.classList.add("geldi");
      show.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.documentElement.classList.add("hareketli");
  items.forEach(i => show.observe(i));

  const btn = $("hareket-btn");
  const setPaused = paused => {
    document.documentElement.classList.toggle("dur", paused);
    btn.textContent = paused ? "Animasyonu başlat" : "Animasyonu durdur";
    try{ localStorage.setItem("dur", paused ? "1" : ""); } catch(e){ /* kayıt kapalıysa sorun değil */ }
  };
  btn.addEventListener("click", () => setPaused(!document.documentElement.classList.contains("dur")));
  try{ if(localStorage.getItem("dur")) setPaused(true); } catch(e){ /* kayıt kapalı */ }
}

// ---------- Tarif detayı (#recipe-... adresiyle açılır) ----------
function renderDetail(recipe){
  const content = $("detail-content");
  const list = (tag, items) => el(tag, {}, ...items.map(t => el("li", { textContent: t })));

  const text = el("div", { className: "detail-text" },
    el("div", {},
      el("h2", { id: "detail-title", textContent: recipe.title }),
      el("p", { className: "detail-note", textContent: recipe.note }),
      el("p", { textContent: recipe.description })),
    el("div", {}, el("h3", { textContent: "Malzemeler" }), list("ul", recipe.ingredients)),
    el("div", {}, el("h3", { textContent: "Yapılışı" }), list("ol", recipe.steps))
  );

  // Ortak etiketi çok olan tarif önce gelir
  const common = r => (r.tags || []).filter(t => (recipe.tags || []).includes(t)).length;
  const others = recipes.filter(r => r !== recipe).sort((a, b) => common(b) - common(a)).slice(0, 3);
  if(others.length){
    text.append(el("div", { className: "similar" },
      el("span", { textContent: "Diğer tarifler:" }),
      ...others.map(r => el("a", { href: `#recipe-${r.id}`, textContent: r.title }))
    ));
  }
  const hasVideo = recipe.youtubeId && recipe.thumb;
  content.replaceChildren(el("div", { className: hasVideo ? "detail-grid" : "detail-grid tek" },
    ...(hasVideo ? [el("div", { className: "detail-video" }, videoCover(recipe))] : []),
    text));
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
  renderRecipes();
  startMotion();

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
