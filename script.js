const PRODUCTS = [
  {
    "id": 1,
    "name": "ALEXANDRIA 2 Anniversary",
    "brand": "Xerjoff",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 69000,
    "image": "tester-01.jpg",
    "description": "Photo label not readable; please confirm exact name.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Brand+to+confirm+Tester+photo+01+—+amber+X+bottle"
  },
  {
    "id": 2,
    "name": "ACCENTO CRYSTAL",
    "brand": "Xerjoff",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 52000,
    "image": "tester-02.jpg",
    "description": "Photo label not readable; please confirm exact name.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Brand+to+confirm+Tester+photo+02+—+purple+bottle"
  },
  {
    "id": 3,
    "name": "MEANT TO BE SEEN",
    "brand": "Nishane",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 50700,
    "image": "tester-03.jpg",
    "description": "Nishane branding visible; exact fragrance needs confirmation.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Nishane+Nishane+—+name+to+confirm"
  },
  {
    "id": 4,
    "name": "PURPOSE",
    "brand": "Amouage",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 79000,
    "image": "tester-04.jpg",
    "description": "Brand appears on the green bottle; exact fragrance needs confirmation.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Abdul+Samad+Al+Qurashi+Abdul+Samad+Al+Qurashi+—+name+to+confirm"
  },
  {
    "id": 5,
    "name": "L'HOMME IDEAL",
    "brand": "Guerlain",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Tester",
    "price": 20000,
    "image": "tester-05.jpg",
    "description": "Guerlain branding appears visible; exact fragrance needs confirmation.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Guerlain+Guerlain+—+name+to+confirm"
  },
  {
    "id": 6,
    "name": "BOIS IMPERIALE",
    "brand": "Essentiel parfums paris",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 20000,
    "image": "tester-06.jpg",
    "description": "Bottle label is too small to confirm the fragrance.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Louis+Vuitton+Louis+Vuitton+—+name+to+confirm"
  },
  {
    "id": 7,
    "name": "Wūlóng Chá",
    "brand": "Nishane",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 50000,
    "image": "tester-07.jpg",
    "description": "The label appears to read Wulong Cha; please verify.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Nishane+Nishane+Wūlóng+Chá?+—+confirm"
  },
  {
    "id": 8,
    "name": "NAXOS",
    "brand": "Xerjoff",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 37000,
    "image": "tester-08.jpg",
    "description": "Bottle branding is not clear enough to identify.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Brand+to+confirm+Haramain+/+Arabic+house+—+confirm"
  },
  {
    "id": 9,
    "name": "HEURES D'ABSCENCE",
    "brand": "Louis Vuitton",
    "collection": "Niche",
    "gender": "Woman",
    "condition": "Tester",
    "price": 125000,
    "image": "tester-09.jpg",
    "description": "LV presentation visible; exact fragrance needs confirmation.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Louis+Vuitton+Louis+Vuitton+—+name+to+confirm"
  },
  {
    "id": 10,
    "name": "HACIVAT",
    "brand": "Nishane",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Tester",
    "price": 40000,
    "image": "tester-10.jpg",
    "description": "Nishane branding visible; exact fragrance needs confirmation.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Nishane+Nishane+—+name+to+confirm"
  },
  {
    "id": 11,
    "name": "OUTLANDS",
    "brand": "Amouage",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 99000,
    "image": "tester-11.jpg",
    "description": "Blue label is not legible at screenshot resolution.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Brand+to+confirm+White+bottle+—+brand+to+confirm"
  },
  {
    "id": 12,
    "name": "Guerlain Tobacco Honey",
    "brand": "Guerlain",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 125000,
    "image": "tester-12.jpg",
    "description": "Tobacco Honey text is visible on the bottle.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Guerlain+Guerlain+Tobacco+Honey"
  },
  {
    "id": 13,
    "name": "EL PADRINO",
    "brand": "Sospiro",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 49000,
    "image": "tester-13.jpg",
    "description": "Brand and fragrance name are not readable.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Brand+to+confirm+Green+velvet+bottle+—+brand+to+confirm"

  },
  {
    "id": 14,
    "name": "VIBRATO",
    "brand": "Sospiro",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Tester",
    "price": 39000,
    "image": "tester-14.jpg",
    "description": "Brand and fragrance name are not readable.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Brand+to+confirm+Green+velvet+bottle+—+brand+to+confirm"
  },
  {
    "id": 15,
    "name": "Sauvage ELIXIR",
    "brand": "Dior",
    "collection": "Designer",
    "gender": "Men",
    "condition": "Brand New",
    "price": 48000,
    "image": "tester-15.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Dior+Sauvage+Eau+de+Parfum"
  },
  {
    "id": 16,
    "name": "Bleu de Chanel",
    "brand": "Chanel",
    "collection": "Designer",
    "gender": "Men",
    "condition": "Brand New",
    "price": 42000,
    "image": "tester-16.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Chanel+Bleu+de+Chanel"
  },
  {
    "id": 17,
    "name": "Y Eau de Parfum",
    "brand": "Yves Saint Laurent",
    "collection": "Designer",
    "gender": "Men",
    "condition": "Brand New",
    "price": 26900,
    "image": "tester-17.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Yves+Saint+Laurent+Y+Eau+de+Parfum"
  },
  {
    "id": 18,
    "name": "La Vie Est Belle",
    "brand": "Lancôme",
    "collection": "Designer",
    "gender": "Women",
    "condition": "Brand New",
    "price": 22000,
    "image": "tester-18.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Lancôme+La+Vie+Est+Belle"
  },
  {
    "id": 19,
    "name": "Libre Eau de Parfum",
    "brand": "Yves Saint Laurent",
    "collection": "Designer",
    "gender": "Women",
    "condition": "Brand New",
    "price": 28000,
    "image": "tester-19.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Yves+Saint+Laurent+Libre+Eau+de+Parfum"
  },
  {
    "id": 20,
    "name": "Black Opium",
    "brand": "Yves Saint Laurent",
    "collection": "Designer",
    "gender": "Women",
    "condition": "Brand New",
    "price": 28000,
    "image": "tester-20.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Yves+Saint+Laurent+Black+Opium"
  },
  {
    "id": 21,
    "name": "Baccarat Rouge 540",
    "brand": "Maison Francis Kurkdjian",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 85000,
    "image": "tester-21.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Maison+Francis+Kurkdjian+Baccarat+Rouge+540"
  },
  {
    "id": 22,
    "name": "Naxos",
    "brand": "Xerjoff",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 46000,
    "image": "tester-22.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Xerjoff+Naxos"
  },
  {
    "id": 23,
    "name": "Erba Pura",
    "brand": "Xerjoff",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 52000,
    "image": "tester-23.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Xerjoff+Erba+Pura"
  },
  {
    "id": 24,
    "name": "Hacivat",
    "brand": "Nishane",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 49000,
    "image": "tester-24.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Nishane+Hacivat"
  },
  {
    "id": 25,
    "name": "Ani",
    "brand": "Nishane",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 47000,
    "image": "tester-25.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Nishane+Ani"
  },
  {
    "id": 26,
    "name": "Interlude Man",
    "brand": "Amouage",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 83000,
    "image": "tester-26.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Amouage+Interlude+Man"
  },
  {
    "id": 27,
    "name": "Reflection Man",
    "brand": "Amouage",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 94000,
    "image": "tester-27.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Amouage+Reflection+Man"
  },
  {
    "id": 28,
    "name": "Guidance",
    "brand": "Amouage",
    "collection": "Niche",
    "gender": "Women",
    "condition": "Brand New",
    "price": 95000,
    "image": "tester-28.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Amouage+Guidance"
  },
  {
    "id": 29,
    "name": "PURPOSE 50",
    "brand": "Amouage",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 125000,
    "image": "tester-29.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Amouage+Royal+Tobacco"
  },
  {
    "id": 30,
    "name": "Royal Incense",
    "brand": "Oman Luxury",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 48000,
    "image": "tester-30.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Oman+Luxury+Royal+Incense"
  },
  {
    "id": 31,
    "name": "CADEN",
    "brand": "Oman Luxury",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 72000,
    "image": "tester-31.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Oman+Luxury+Overdose"
  },
  {
    "id": 32,
    "name": "WANDERLUST",
    "brand": "Oman Luxury",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 52000,
    "image": "tester-32.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Oman+Luxury+Overdose"

  },
  {
    "id": 33,
    "name": "KHANJAR",
    "brand": "Oman Luxury",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 60000,
    "image": "tester-33.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Oman+Luxury+Overdose"

  },
  {
    "id": 34,
    "name": "Kalemat",
    "brand": "Arabian Oud",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 35000,
    "image": "tester-34.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Arabian+Oud+Kalemat"

  },
  {
    "id": 35,
    "name": "AL FAREED",
    "brand": "Arabian Oud",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 45000,
    "image": "tester-35.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Arabian+Oud+Kalemat"

  },
  {
    "id": 36,
    "name": "ANGELS' SHARE",
   "brand": " Kilian Paris",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 75000,
    "image": "tester-36.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Afnan+9PM"
  },
  {
    "id": 37,
    "name": "BLEU MOON",
    "brand": "Kilian Paris",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price":92000 ,
    "image": "tester-37.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Rasasi+Hawas"
  },
  {
    "id": 38,
    "name": "SMOKING HOT",
    "brand": "Kilian Paris",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 65000,
    "image": "tester-38.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Ajmal+Amber+Wood"
  },
  {
    "id": 39,
    "name": "BLOND AMBER",
    "brand": "Clive Christian",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 103000,
    "image": "tester-39.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Lattafa+Oud+for+Glory"
  },
  {
    "id": 40,
     "name": "MATSUKITA",
    "brand": "Clive Christian",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 91000,
    "image": "tester-40.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Lattafa+Oud+for+Glory"

  },
  {
    "id": 41,
   "name": "HEDONISTIC",
    "brand": "Clive Christian",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 140000,
    "image": "tester-41.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Lattafa+Oud+Mood"
  },
  {
    "id": 42,
    "name": "Oud Satin Mood",
    "brand": "Maison Francis Kurkdjian",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 48000,
    "image": "tester-42.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Maison+Francis+Kurkdjian+Oud+Satin+Mood"

  },
  {
    "id": 43,
     "name": "GENTLE FLUIDITY",
    "brand": "Maison Francis Kurkdjian",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price":55000,
    "image": "tester-43.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Maison+Francis+Kurkdjian+Oud+Satin+Mood"

  },
  {
    "id": 44,
    "name": "Delina exclusif",
    "brand": "Parfums de Marly",
    "collection": "Niche",
    "gender": "Women",
    "condition": "Brand New",
    "price": 72000,
    "image": "tester-44.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Parfums+de+Marly+Delina"

  },
  {
    "id": 45,
    "name": "Safari Extreme",
    "brand": "Abdul Samad Al Qurashi",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 45000,
    "image": "tester-45.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Abdul+Samad+Al+Qurashi+Musk+Kashmir"
  },
  {
    "id": 46,
    "name": "AL QURASHI BLEND",
    "brand": "Abdul Samad Al Qurashi",
    "collection": "Niche",
    "gender": "Men",
    "condition": "Brand New",
    "price": 65000,
    "image": "tester-46.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Abdul+Samad+Al+Qurashi+Safari+Extreme"
  },
  {
    "id": 47,
    "name": "HIBISCUS MAHAJAD",
    "brand": "Maison Crivelli",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 115000,
    "image": "tester-47.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Ibrahim+Al+Qurashi+Aseel+Special+Edition"
  },
  {
    "id": 48,
    "name": "Oud Maracujá",
    "brand": "Maison Crivelli",
    "collection": "Niche",
    "gender": "Unisex",
    "condition": "Brand New",
    "price": 115000,
    "image": "tester-48.jpg",
    "description": "Product image and local selling price to be added by the shop owner.",
    "fragranticaUrl": "https://www.fragrantica.com/search/?query=Maison+Crivelli+Oud+Maracujá"
  }
];

const state = {
  search: "", collection: "All", gender: "All", condition: "All", sort: "featured",
  cart: JSON.parse(localStorage.getItem("MAISON-FH-cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("MAISON-FH-wishlist") || "[]")
};
const $ = (s) => document.querySelector(s);
const grid = $("#productGrid");
const overlay = $("#overlay");
const money = (value) => value == null ? "Price to be confirmed" : new Intl.NumberFormat("en-US").format(value) + " DA";
const product = (id) => PRODUCTS.find(p => p.id === Number(id));
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem("MAISON-FH-cart",JSON.stringify(state.cart));localStorage.setItem("MAISON-FH-wishlist",JSON.stringify(state.wishlist));updateCounts()}
function updateCounts(){$("#cartCount").textContent=state.cart.reduce((n,x)=>n+x.qty,0);$("#wishCount").textContent=state.wishlist.length}
function imageMarkup(p){return p.image ? `<img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.hidden=false"><div class="placeholder-art" hidden>${escapeHtml(p.brand)}</div>` : `<div class="placeholder-art">${escapeHtml(p.brand)}<br><small>IMAGE TO ADD</small></div>`}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function fragranticaSearchUrl(p) {
  const query = `${p.brand} ${p.name}`;
  return `https://www.fragrantica.com/search/?query=${encodeURIComponent(query)}`;
}
function filtered(){
 let list=PRODUCTS.filter(p=>(state.collection==="All"||p.collection===state.collection)&&(state.gender==="All"||p.gender===state.gender)&&(state.condition==="All"||p.condition===state.condition)&&(`${p.name} ${p.brand}`).toLowerCase().includes(state.search.toLowerCase()));
 if(state.sort==="low")list.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity));
 if(state.sort==="high")list.sort((a,b)=>(b.price??-1)-(a.price??-1));
 return list;
}
function render(){
 const list=filtered();
 grid.innerHTML=list.map(p=>`<article class="product-card">
  <div class="product-image">${imageMarkup(p)}<span class="product-badge">${p.condition==="Tester"?"TESTER":"BRAND NEW"}</span>
  <button class="wish-btn ${state.wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="Add to wishlist">${state.wishlist.includes(p.id)?"♥":"♡"}</button></div>
  <div class="product-info"><div class="product-brand">${escapeHtml(p.brand)}</div><h3 class="product-name">${escapeHtml(p.name)}</h3>
  <div class="product-meta">${p.collection.toUpperCase()} · ${p.gender.toUpperCase()}</div>
  <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">ADD TO BAG +</button></div>
  <a class="fragrantica-link" href="${fragranticaSearchUrl(p)}" target="_blank" rel="noopener">Discover on Fragrantica ↗</a></div></article>`).join("");
 $("#emptyState").hidden=list.length>0;$("#resultCount").textContent=`SHOWING ${list.length} FRAGRANCES`;
}
function setFilter(key,value){state[key]=value;render()}
function addCart(id){const p=product(id);if(!p)return;if(p.price==null){toast("Price to be confirmed — please contact the shop.");}const row=state.cart.find(x=>x.id===p.id);if(row)row.qty++;else state.cart.push({id:p.id,qty:1});save();renderCart();toast("Added to your bag")}
function toggleWish(id){id=Number(id);state.wishlist=state.wishlist.includes(id)?state.wishlist.filter(x=>x!==id):[...state.wishlist,id];save();render();renderWishlist()}
function openDrawer(id){closePanels();$(id).classList.add("open");overlay.classList.add("show")}
function closePanels(){document.querySelectorAll(".drawer,.modal").forEach(x=>x.classList.remove("open"));overlay.classList.remove("show")}
function renderCart(){
 const target=$("#cartItems");
 if(!state.cart.length){target.innerHTML='<p class="empty-state">Your bag is waiting for a scent.</p>'}
 else target.innerHTML=state.cart.map(x=>{const p=product(x.id);return `<div class="cart-row">${p.image?`<img src="${p.image}" alt="">`:'<div class="placeholder-art">S</div>'}<div><strong>${escapeHtml(p.name)}</strong><small>${escapeHtml(p.brand)} · ${p.condition}</small><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button><button data-remove="${p.id}" title="Remove">×</button></div></div><b>${p.price==null?"—":money(p.price*x.qty)}</b></div>`}).join("");
 const total=state.cart.reduce((sum,x)=>{const p=product(x.id);return sum+(p.price==null?0:p.price*x.qty)},0);
 $("#cartTotal").textContent=money(total);
}
function renderWishlist(){
 const target=$("#wishItems"),items=state.wishlist.map(product).filter(Boolean);
 target.innerHTML=items.length?items.map(p=>`<div class="cart-row">${p.image?`<img src="${p.image}" alt="">`:'<div class="placeholder-art">S</div>'}<div><strong>${escapeHtml(p.name)}</strong><small>${escapeHtml(p.brand)} · ${money(p.price)}</small><div class="qty"><button data-add="${p.id}">ADD TO BAG</button><button data-unwish="${p.id}">REMOVE</button></div></div></div>`).join(""):'<p class="empty-state">Your wishlist is empty.</p>';
}
function showProduct(id){
 const p=product(id);if(!p)return;
 $("#modalContent").innerHTML=`<div class="modal-product">${p.image?`<img src="${p.image}" alt="${escapeHtml(p.name)}">`:'<div class="placeholder-art">IMAGE TO ADD</div>'}<div><div class="product-brand">${escapeHtml(p.brand)}</div><h2>${escapeHtml(p.name)}</h2><p>${escapeHtml(p.description)}</p><p>${p.collection} · ${p.gender} · ${p.condition}</p><h3>${money(p.price)}</h3><a class="fragrantica-link" href="${fragranticaSearchUrl(p)}" target="_blank" rel="noopener">Discover on Fragrantica ↗</a><p><button class="button button-dark" data-add="${p.id}">ADD TO BAG +</button></p></div></div>`;
 $("#productModal").classList.add("open");overlay.classList.add("show");
}
$("#searchInput").addEventListener("input",e=>setFilter("search",e.target.value));
$("#collectionFilter").addEventListener("change",e=>setFilter("collection",e.target.value));
$("#genderFilter").addEventListener("change",e=>setFilter("gender",e.target.value));
$("#conditionFilter").addEventListener("change",e=>setFilter("condition",e.target.value));
$("#sortFilter").addEventListener("change",e=>setFilter("sort",e.target.value));
$("#quickFilters").addEventListener("click",e=>{const b=e.target.closest("[data-quick]");if(!b)return;const v=b.dataset.quick;state.collection=v==="Designer"||v==="Niche"?v:"All";state.condition=v==="Tester"?"Tester":"All";document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));$("#collectionFilter").value=state.collection;$("#conditionFilter").value=state.condition;render()});
$("#clearFilters").addEventListener("click",()=>{Object.assign(state,{search:"",collection:"All",gender:"All",condition:"All",sort:"featured"});$("#searchInput").value="";$("#collectionFilter").value=$("#genderFilter").value=$("#conditionFilter").value="All";$("#sortFilter").value="featured";document.querySelectorAll(".chip").forEach((x,i)=>x.classList.toggle("active",i===0));render()});
grid.addEventListener("click",e=>{const w=e.target.closest("[data-wish]"),a=e.target.closest("[data-add]");if(w){toggleWish(w.dataset.wish);return}if(a){addCart(a.dataset.add);return}const card=e.target.closest(".product-card");if(card&&!e.target.closest("a,button"))showProduct(card.querySelector("[data-wish]").dataset.wish)});
document.body.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add&&!grid.contains(add)){addCart(add.dataset.add);return}
 const qty=e.target.closest("[data-qty]");if(qty){const x=state.cart.find(v=>v.id===Number(qty.dataset.qty));if(x){x.qty+=Number(qty.dataset.delta);if(x.qty<=0)state.cart=state.cart.filter(v=>v!==x);save();renderCart()}return}
 const rem=e.target.closest("[data-remove]");if(rem){state.cart=state.cart.filter(v=>v.id!==Number(rem.dataset.remove));save();renderCart();return}
 const uw=e.target.closest("[data-unwish]");if(uw){toggleWish(uw.dataset.unwish);return}
 if(e.target.closest("[data-close]"))closePanels();
});
$("#openCart").onclick=()=>{renderCart();openDrawer("#cartDrawer")};
$("#openWishlist").onclick=()=>{renderWishlist();openDrawer("#wishDrawer")};
$("#openSearch").onclick=()=>{$("#searchInput").focus();$("#shop").scrollIntoView({behavior:"smooth"})};
$("#showTesters").onclick=()=>{state.condition="Tester";$("#conditionFilter").value="Tester";render();$("#shop").scrollIntoView({behavior:"smooth"})};
overlay.onclick=closePanels;
$("#whatsappOrder").onclick=()=>{
 if(!state.cart.length){toast("Your bag is empty.");return}
 const lines=state.cart.map(x=>{const p=product(x.id);return `${p.name} (${p.brand}) x${x.qty} — ${p.price==null?"Price to confirm":money(p.price*x.qty)}`});
 const total=state.cart.reduce((s,x)=>s+(product(x.id).price||0)*x.qty,0);
 const msg=`Hello MAISON-FH, I would like to order:\n${lines.join("\n")}\nTotal of priced items: ${money(total)}\nPlease confirm availability and any prices to be confirmed.`;
 window.open(`https://wa.me/213000000000?text=${encodeURIComponent(msg)}`,"_blank");
};
$("#footerWhatsapp").href="https://wa.me/213000000000";
$("#menuToggle").onclick=()=>$("#mainNav").classList.toggle("open");
$("#mainNav").addEventListener("click",e=>{if(e.target.closest("a"))$("#mainNav").classList.remove("open")});
$("#year").textContent=new Date().getFullYear();
updateCounts();render();renderCart();renderWishlist();
