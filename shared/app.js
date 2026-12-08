const PRODUCTS = [
  { id: 1, cat: "roses", price: 890, emoji: "🌹", bg: "#fbe0e8" },
  { id: 2, cat: "roses", price: 1190, emoji: "🌹", bg: "#f7c9d3" },
  { id: 3, cat: "season", price: 590, emoji: "🌷", bg: "#fde7c9" },
  { id: 4, cat: "season", price: 650, emoji: "🌻", bg: "#fdf0b8" },
  { id: 5, cat: "mixed", price: 790, emoji: "💐", bg: "#e8def7" },
  { id: 6, cat: "mixed", price: 490, emoji: "🌼", bg: "#e3f1d8" },
  { id: 7, cat: "indoor", price: 690, emoji: "🪻", bg: "#efdcf2" },
  { id: 8, cat: "gifts", price: 1290, emoji: "🎁", bg: "#fbe0cf" },
  { id: 9, cat: "gifts", price: 1890, emoji: "💍", bg: "#f6eeee" }
];
const LANGS = { cs: "cs-CZ", uk: "uk-UA", en: "en-GB" };
const T = {
  cs: {
    demo: "Ukázkový web (demo) · vytvořeno jako příklad pro květinářství", logoSub: "květinářství",
    navBouquets: "Kytice", navDelivery: "Doručení", navContact: "Kontakt", cart: "Košík", cartOpen: "Otevřít košík", close: "Zavřít",
    eyebrow: "Praha · čerstvé květiny každý den", h1: "Kytice, které udělají radost",
    lead: "Vyberte si kytici na mobilu, my ji uvážeme a doručíme ještě dnes.", choose: "Vybrat kytici",
    season: "<strong>Sezónní nabídka:</strong> Valentýn · MDŽ · Den matek. Objednávejte alespoň 2 dny předem.",
    catalog: "Naše kytice", all: "Vše", add: "Do košíku",
    i1t: "Doručení po Praze", i1p: "Do 3 hodin od objednávky, 150 Kč. Zdarma od 1 500 Kč.",
    i2t: "Osobní odběr", i2p: "Zdarma v prodejně, Po–So 9:00–19:00.",
    i3t: "Svatby a firmy", i3p: "Svatební kytice, výzdoba a pravidelné aranžmá pro kanceláře.",
    fName: "Květinářství Flora (fiktivní firma pro demo)", fAddr: "Květinová 1, Praha 3 · +420 000 000 000 · info@example.cz",
    fNote: "Ukázkový web. Objednávky se neodesílají. Fotografie: Unsplash.",
    yourCart: "Váš košík", subtotal: "Mezisoučet:", total: "Celkem:", empty: "Košík je prázdný.",
    name: "Jméno", phone: "Telefon", mode: "Způsob převzetí", modeDel: "Doručení po Praze (150 Kč)", modePick: "Osobní odběr (zdarma)",
    address: "Adresa doručení", date: "Datum", note: "Vzkaz na přání", submit: "Odeslat objednávku",
    errCart: "Košík je prázdný.", errFields: "Vyplňte jméno, telefon a datum.", errAddr: "Vyplňte adresu doručení.",
    thanks: "Děkujeme!", thanksP: "Toto je ukázka, objednávka nebyla odeslána. Na skutečném webu by majitel dostal e-mail s detaily a zákazník potvrzení.",
    cats: { roses: "Růže", season: "Sezónní", mixed: "Smíšené", indoor: "Pokojové", gifts: "Dárky" },
    p: {
      1: ["Růžová romance", "15 růží, eukalyptus, ručně vázaná."], 2: ["Rudá láska", "25 rudých růží na Valentýna."],
      3: ["Jarní tulipány", "Mix 20 tulipánů v krepovém papíru."], 4: ["Slunečný den", "Slunečnice, gerbery a zeleň."],
      5: ["Pastelový sen", "Pivoňky, frézie a eustoma v pastelech."], 6: ["Luční kytice", "Polní styl, ideální na poděkování."],
      7: ["Orchidej v květináči", "Phalaenopsis, vydrží měsíce."], 8: ["Dárkový box Flora", "Kytice, svíčka a čokoláda v boxu."],
      9: ["Svatební kytice", "Na míru, konzultace předem."]
    }
  },
  uk: {
    demo: "Демонстраційний сайт (демо) · створений як приклад для квіткарні", logoSub: "квіткарня",
    navBouquets: "Букети", navDelivery: "Доставка", navContact: "Контакти", cart: "Кошик", cartOpen: "Відкрити кошик", close: "Закрити",
    eyebrow: "Прага · свіжі квіти щодня", h1: "Букети, що дарують радість",
    lead: "Оберіть букет на телефоні, ми його зберемо й доставимо ще сьогодні.", choose: "Обрати букет",
    season: "<strong>Сезонна пропозиція:</strong> Валентин · 8 березня · День матері. Замовляйте щонайменше за 2 дні.",
    catalog: "Наші букети", all: "Усі", add: "До кошика",
    i1t: "Доставка по Празі", i1p: "Протягом 3 годин після замовлення, 150 Kč. Безкоштовно від 1 500 Kč.",
    i2t: "Самовивіз", i2p: "Безкоштовно в магазині, Пн–Сб 9:00–19:00.",
    i3t: "Весілля та компанії", i3p: "Весільні букети, декор і регулярні композиції для офісів.",
    fName: "Квіткарня Flora (вигадана фірма для демо)", fAddr: "Květinová 1, Прага 3 · +420 000 000 000 · info@example.cz",
    fNote: "Демонстраційний сайт. Замовлення не надсилаються. Фото: Unsplash.",
    yourCart: "Ваш кошик", subtotal: "Проміжна сума:", total: "Разом:", empty: "Кошик порожній.",
    name: "Ім'я", phone: "Телефон", mode: "Спосіб отримання", modeDel: "Доставка по Празі (150 Kč)", modePick: "Самовивіз (безкоштовно)",
    address: "Адреса доставки", date: "Дата", note: "Побажання на листівці", submit: "Надіслати замовлення",
    errCart: "Кошик порожній.", errFields: "Вкажіть ім'я, телефон і дату.", errAddr: "Вкажіть адресу доставки.",
    thanks: "Дякуємо!", thanksP: "Це демо, замовлення не було надіслано. На справжньому сайті власник отримав би лист з деталями, а клієнт підтвердження.",
    cats: { roses: "Троянди", season: "Сезонні", mixed: "Мікс", indoor: "Кімнатні", gifts: "Подарунки" },
    p: {
      1: ["Рожева романтика", "15 троянд, евкаліпт, ручна в'язка."], 2: ["Червоне кохання", "25 червоних троянд до Дня Валентина."],
      3: ["Весняні тюльпани", "Мікс із 20 тюльпанів у крафтовому папері."], 4: ["Сонячний день", "Соняшники, гербери та зелень."],
      5: ["Пастельна мрія", "Півонії, фрезії та еустома в пастельних тонах."], 6: ["Лучний букет", "Польовий стиль, ідеально для подяки."],
      7: ["Орхідея у горщику", "Фаленопсис, цвіте місяцями."], 8: ["Подарунковий бокс Flora", "Букет, свічка й шоколад у боксі."],
      9: ["Весільний букет", "На замовлення, попередня консультація."]
    }
  },
  en: {
    demo: "Demo website · built as a sample for a flower shop", logoSub: "flower shop",
    navBouquets: "Bouquets", navDelivery: "Delivery", navContact: "Contact", cart: "Cart", cartOpen: "Open cart", close: "Close",
    eyebrow: "Prague · fresh flowers every day", h1: "Bouquets that bring joy",
    lead: "Pick a bouquet on your phone. We'll arrange it and deliver it today.", choose: "Choose a bouquet",
    season: "<strong>Seasonal offers:</strong> Valentine's Day · Women's Day · Mother's Day. Please order at least 2 days ahead.",
    catalog: "Our bouquets", all: "All", add: "Add to cart",
    i1t: "Delivery in Prague", i1p: "Within 3 hours of ordering, 150 CZK. Free from 1,500 CZK.",
    i2t: "Store pickup", i2p: "Free at the shop, Mon–Sat 9:00–19:00.",
    i3t: "Weddings and businesses", i3p: "Bridal bouquets, decoration and regular arrangements for offices.",
    fName: "Flora flower shop (fictional business for demo)", fAddr: "Květinová 1, Prague 3 · +420 000 000 000 · info@example.cz",
    fNote: "Demo website. Orders are not sent. Photos: Unsplash.",
    yourCart: "Your cart", subtotal: "Subtotal:", total: "Total:", empty: "Your cart is empty.",
    name: "Name", phone: "Phone", mode: "How to receive", modeDel: "Delivery in Prague (150 CZK)", modePick: "Store pickup (free)",
    address: "Delivery address", date: "Date", note: "Card message", submit: "Place order",
    errCart: "Your cart is empty.", errFields: "Please fill in name, phone and date.", errAddr: "Please enter a delivery address.",
    thanks: "Thank you!", thanksP: "This is a demo and the order was not sent. On a real site the owner would get an email with the details and the customer a confirmation.",
    cats: { roses: "Roses", season: "Seasonal", mixed: "Mixed", indoor: "Indoor plants", gifts: "Gifts" },
    p: {
      1: ["Pink Romance", "15 roses with eucalyptus, hand-tied."], 2: ["Red Love", "25 red roses for Valentine's Day."],
      3: ["Spring Tulips", "Mix of 20 tulips in kraft paper."], 4: ["Sunny Day", "Sunflowers, gerberas and greenery."],
      5: ["Pastel Dream", "Peonies, freesia and lisianthus in pastels."], 6: ["Meadow Bouquet", "Wildflower style, perfect as a thank-you."],
      7: ["Potted Orchid", "Phalaenopsis, blooms for months."], 8: ["Flora Gift Box", "Bouquet, candle and chocolate in a box."],
      9: ["Bridal Bouquet", "Made to order, consultation first."]
    }
  }
};
let lang = "cs";
try { const s = localStorage.getItem("flora-lang"); if (T[s]) lang = s; else { const b = (navigator.language || "").slice(0, 2); if (T[b]) lang = b; } } catch (e) {}
const tr = k => T[lang][k];
const PH = window.PHOTO_DIR || "photos/";
const DELIVERY = 150, FREE_FROM = 1500;
const cur = () => (lang === "en" ? "CZK" : "Kč");
const fmt = n => n.toLocaleString(LANGS[lang]) + " " + cur();
const $ = id => document.getElementById(id);
let cart = {}, filter = "all";
try { cart = JSON.parse(localStorage.getItem("flora-cart") || "{}"); } catch (e) {}
const save = () => { try { localStorage.setItem("flora-cart", JSON.stringify(cart)); } catch (e) {} };
const prod = id => PRODUCTS.find(p => p.id == id);

function applyLang() {
  document.documentElement.lang = lang;
  document.title = "Flora – " + tr("logoSub");
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (el.hasAttribute("data-html")) el.innerHTML = tr(el.dataset.i18n); else el.textContent = tr(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", tr(el.dataset.i18nAria)));
  document.querySelectorAll("#lang button").forEach(b => b.classList.toggle("on", b.dataset.l === lang));
  $("formError").textContent = "";
  renderFilters(); renderGrid(); renderCart();
}
function renderFilters() {
  const cats = ["all", ...new Set(PRODUCTS.map(p => p.cat))];
  $("filters").innerHTML = cats.map(c => `<button class="chip${c === filter ? " on" : ""}" data-c="${c}">${c === "all" ? tr("all") : tr("cats")[c]}</button>`).join("");
}
function renderGrid() {
  $("grid").innerHTML = PRODUCTS.filter(p => filter === "all" || p.cat === filter).map(p => `
    <article class="card">
      <div class="thumb" style="background:${p.bg}"><img src="${PH}${p.id}.jpg" alt="${tr("p")[p.id][0]}" width="640" height="640" loading="lazy"></div>
      <div class="card-body">
        <h3>${tr("p")[p.id][0]}</h3><p>${tr("p")[p.id][1]}</p>
        <span class="price">${fmt(p.price)}</span>
        <button class="btn" data-add="${p.id}">${tr("add")}</button>
      </div>
    </article>`).join("");
}
function subtotal() { return Object.entries(cart).reduce((s, [id, q]) => s + prod(id).price * q, 0); }
function shipping() {
  const mode = document.querySelector('input[name="mode"]:checked').value;
  const s = subtotal();
  return mode === "delivery" && s > 0 && s < FREE_FROM ? DELIVERY : 0;
}
function renderCart() {
  const ids = Object.keys(cart);
  $("cartCount").textContent = ids.reduce((s, id) => s + cart[id], 0);
  $("cartItems").innerHTML = ids.length ? ids.map(id => {
    const p = prod(id);
    return `<div class="row"><img class="mini" src="${PH}${p.id}.jpg" alt="" width="48" height="48"><span class="nm">${tr("p")[p.id][0]}<br><small>${fmt(p.price)}</small></span>
      <span class="qty"><button data-dec="${id}">−</button>${cart[id]}<button data-inc="${id}">+</button></span></div>`;
  }).join("") : `<div class="empty">${tr("empty")}</div>`;
  $("subtotal").textContent = fmt(subtotal());
  $("total").textContent = fmt(subtotal() + shipping());
  $("addrWrap").style.display = document.querySelector('input[name="mode"]:checked').value === "delivery" ? "" : "none";
}
function openCart(on) {
  $("drawer").classList.toggle("on", on);
  $("overlay").classList.toggle("on", on);
  $("drawer").setAttribute("aria-hidden", String(!on));
}
function change(id, d) { cart[id] = (cart[id] || 0) + d; if (cart[id] <= 0) delete cart[id]; save(); renderCart(); }

document.addEventListener("click", e => {
  const t = e.target;
  if (t.dataset.l) { lang = t.dataset.l; try { localStorage.setItem("flora-lang", lang); } catch (x) {} applyLang(); }
  if (t.dataset.c) { filter = t.dataset.c; renderFilters(); renderGrid(); }
  if (t.dataset.add) { change(t.dataset.add, 1); openCart(true); }
  if (t.dataset.inc) change(t.dataset.inc, 1);
  if (t.dataset.dec) change(t.dataset.dec, -1);
});
$("cartOpen").onclick = () => openCart(true);
$("cartClose").onclick = $("overlay").onclick = $("doneClose").onclick = () => openCart(false);
document.addEventListener("keydown", e => { if (e.key === "Escape") openCart(false); });
document.querySelectorAll('input[name="mode"]').forEach(r => r.addEventListener("change", renderCart));

const d = new Date(); d.setDate(d.getDate() + 1);
$("orderForm").elements.date.min = d.toISOString().slice(0, 10);

$("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target.elements, err = $("formError");
  if (!Object.keys(cart).length) return err.textContent = tr("errCart");
  if (!f.name.value.trim() || !f.phone.value.trim() || !f.date.value) return err.textContent = tr("errFields");
  if (f.mode.value === "delivery" && !f.address.value.trim()) return err.textContent = tr("errAddr");
  err.textContent = "";
  cart = {}; save(); renderCart(); e.target.reset();
  e.target.hidden = true; $("done").hidden = false;
  $("doneClose").addEventListener("click", () => { e.target.hidden = false; $("done").hidden = true; }, { once: true });
});

applyLang();
