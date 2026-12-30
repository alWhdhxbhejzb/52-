const products = [
 {id:1,name:"سماعات لاسلكية",store:"متجر التقنية",category:"إلكترونيات",price:120,emoji:"🎧",badge:"الأكثر طلباً"},
 {id:2,name:"ساعة ذكية",store:"متجر العصرية",category:"إلكترونيات",price:250,emoji:"⌚",badge:"رائج"},
 {id:3,name:"حذاء رياضي",store:"متجر الرياضة",category:"ملابس",price:180,emoji:"👟",badge:"الأكثر طلباً"},
 {id:4,name:"حقيبة يومية",store:"متجر اللمسة",category:"ملابس",price:95,emoji:"👜",badge:"اختيار مميز"},
 {id:5,name:"مصباح ديكور",store:"بيت وذوق",category:"المنزل",price:75,emoji:"💡",badge:"جديد"},
 {id:6,name:"طقم أكواب",store:"بيت وذوق",category:"المنزل",price:60,emoji:"☕",badge:"رائج"},
 {id:7,name:"علبة هدايا",store:"متجر الهدايا",category:"هدايا",price:85,emoji:"🎁",badge:"مميز"},
 {id:8,name:"سماعة مكتبية",store:"متجر التقنية",category:"إلكترونيات",price:145,emoji:"🔊",badge:"جديد"}
];
const stores=[["متجر التقنية","إلكترونيات وأجهزة","⚡"],["متجر العصرية","ملابس وإكسسوارات","✦"],["بيت وذوق","مستلزمات المنزل","⌂"],["متجر الهدايا","هدايا ومناسبات","🎁"]];
let cart={}, favorites=new Set(), activeCategory="الكل", query="", onlyFavorites=false;
const $=s=>document.querySelector(s);
const money=n=>`${n} د.ل`;
function renderProducts(){
 const filtered=products.filter(p=>(activeCategory==="الكل"||p.category===activeCategory)&&(`${p.name} ${p.store} ${p.category}`).includes(query)&&(!onlyFavorites||favorites.has(p.id)));
 $("#productGrid").innerHTML=filtered.length?filtered.map(p=>`<article class="product-card"><div class="product-visual"><span class="tag">${p.badge}</span><button class="fav ${favorites.has(p.id)?"on":""}" data-fav="${p.id}" aria-label="مفضلة">${favorites.has(p.id)?"♥":"♡"}</button><span>${p.emoji}</span></div><div class="product-info"><h3>${p.name}</h3><span class="store-name">${p.store}</span><div class="product-bottom"><strong class="price">${money(p.price)}</strong><button class="add-btn" data-add="${p.id}" aria-label="أضف للسلة">+</button></div></div></article>`).join(""):`<p class="empty">ما لقيناش منتجات مطابقة للبحث.</p>`;
}
function renderStores(){ $("#storeList").innerHTML=stores.map(s=>`<article class="store-card"><span class="store-avatar">${s[2]}</span><div><b>${s[0]}</b><small>${s[1]}</small></div></article>`).join("");}
function renderCart(){
 const ids=Object.keys(cart).filter(id=>cart[id]>0);$("#cartCount").textContent=ids.reduce((n,id)=>n+cart[id],0);
 $("#cartItems").innerHTML=ids.length?ids.map(id=>{let p=products.find(x=>x.id==id);return `<div class="cart-row"><span class="cart-emoji">${p.emoji}</span><div><b>${p.name}</b><small>${money(p.price)} · ${p.store}</small></div><div class="qty"><button data-minus="${id}">−</button><b>${cart[id]}</b><button data-plus="${id}">+</button></div></div>`}).join(""):`<p class="empty">السلة فاضية حالياً.</p>`;
 $("#cartTotal").textContent=money(ids.reduce((n,id)=>n+products.find(p=>p.id==id).price*cart[id],0));
}
function toast(msg){let t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1900)}
function openCart(){ $("#cartDrawer").classList.add("open");$("#overlay").classList.remove("hidden");}
function closeLayers(){ $("#cartDrawer").classList.remove("open");$("#overlay").classList.add("hidden");$("#infoModal").classList.add("hidden");}
function showModal(html){$("#modalContent").innerHTML=html;$("#infoModal").classList.remove("hidden");$("#overlay").classList.remove("hidden");}
$("#productGrid").addEventListener("click",e=>{
 const add=e.target.closest("[data-add]"),fav=e.target.closest("[data-fav]");
 if(add){let id=add.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();toast("انضاف المنتج للسلة");}
 if(fav){let id=Number(fav.dataset.fav);favorites.has(id)?favorites.delete(id):favorites.add(id);renderProducts();}
});
$("#cartItems").addEventListener("click",e=>{let plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");if(plus){let id=plus.dataset.plus;cart[id]++;}if(minus){let id=minus.dataset.minus;cart[id]--;if(cart[id]<=0)delete cart[id];}renderCart();});
document.querySelectorAll(".cart-open").forEach(b=>b.addEventListener("click",openCart));
$("#overlay").addEventListener("click",closeLayers);
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",closeLayers));
$("#categories").addEventListener("click",e=>{let b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;onlyFavorites=false;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("#searchInput").addEventListener("input",e=>{query=e.target.value.trim();renderProducts()});
$("#clearSearch").addEventListener("click",()=>{$("#searchInput").value="";query="";renderProducts()});
$("#searchFocus").addEventListener("click",()=>$("#searchInput").focus());
$("#showAll").addEventListener("click",()=>{activeCategory="الكل";onlyFavorites=false;query="";$("#searchInput").value="";document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x.dataset.category==="الكل"));renderProducts();$("#products").scrollIntoView()});
$("#favoritesBtn").addEventListener("click",()=>{onlyFavorites=true;activeCategory="الكل";document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x.dataset.category==="الكل"));renderProducts();$("#products").scrollIntoView();toast("المنتجات المحفوظة")});
function account(){showModal(`<h2>حسابك في اثنين وخمسين</h2><p>تسجيل الحساب غير مفعّل في النسخة التجريبية. عند تطوير النسخة الكاملة ستقدر تتابع طلباتك وتحفظ بياناتك.</p><button class="primary-btn full" data-close>تمام</button>`)}
$("#accountBtn").addEventListener("click",account);$("#accountNav").addEventListener("click",account);
$("#checkoutBtn").addEventListener("click",()=>{if(!Object.keys(cart).length){toast("السلة فاضية");return;}showModal(`<h2>متابعة الطلب</h2><p>إتمام الطلب والدفع الإلكتروني غير مفعّلين في هذه النسخة. حالياً لا يتم إرسال طلبات حقيقية أو تحصيل أموال.</p><button class="primary-btn full" data-close>حسناً</button>`);});
$("#allStores").addEventListener("click",()=>$("#stores").scrollIntoView());
renderProducts();renderStores();renderCart();
window.addEventListener("load",()=>setTimeout(()=>$("#splash").classList.add("hide"),1250));