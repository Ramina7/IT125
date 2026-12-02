/* BEREKE shared script: layout, i18n, products, cart, favorites, auth, dashboard.
   Each page sets <body data-page="..."> and only the matching code runs. */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const D = window.I18N, page = document.body.dataset.page;
let lang = ls.get("bk_lang", "ru"); if (!D[lang]) lang = "ru";
const t = (k, v) => { let s = D[lang][k] ?? D.ru[k] ?? k; for (const x in (v || {})) s = s.replace("{" + x + "}", v[x]); return s; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

/* ---------- Data ---------- */
const CATS = [["bakery", "🥖"], ["veg", "🥬"], ["dairy", "🥛"], ["meals", "🍱"], ["sweets", "🍰"], ["groc", "🛒"], ["cafe", "☕"]];
/* n = name [ru, kg], d = description [ru, kg]; products added by businesses use plain name/desc strings */
const SEED = [
{ id: 1, n: ["Свежий хлеб", "Жаңы нан"], d: ["Пшеничные буханки, испечённые сегодня утром и оставшиеся к закрытию.", "Бүгүн эртең менен бышырылган, жабылганга чейин сатылбай калган буудай нан."], biz: "Хлебный Дом", owner: "demo", cat: "bakery", old: 80, nw: 45, qty: 20, loc: "bishkek", dl: day(0), e: "🥖", c: "#fde3bf", t: 6 },
{ id: 2, n: ["Круассаны (4 шт.)", "Круассандар (4 даана)"], d: ["Масляные круассаны, лучше съесть сегодня.", "Майлуу круассандар, бүгүн жегени жакшы."], biz: "Sweet Corner", owner: "x", cat: "bakery", old: 120, nw: 70, qty: 12, loc: "bishkek", dl: day(0), e: "🥐", c: "#f9d9a8", t: 5 },
{ id: 3, n: ["Овощной бокс", "Жашылча кутусу"], d: ["Сезонный набор: помидоры, огурцы, перцы, морковь (около 4 кг).", "Мезгилдик топтом: помидор, бадыраң, калемпир, сабиз (болжол менен 4 кг)."], biz: "Fresh Market", owner: "x", cat: "veg", old: 250, nw: 150, qty: 8, loc: "karabalta", dl: day(1), e: "🥦", c: "#dff0d3", t: 4 },
{ id: 4, n: ["Готовый обед", "Даяр түшкү тамак"], d: ["Плов, салат и компот. Забрать до 21:00.", "Палоо, салат жана компот. 21:00гө чейин алып кетиңиз."], biz: "Dastorkon Café", owner: "x", cat: "meals", old: 300, nw: 180, qty: 10, loc: "bishkek", dl: day(0), e: "🍱", c: "#fbd5cf", t: 3 },
{ id: 5, n: ["Кусочки торта (2 шт.)", "Торт кесимдери (2 даана)"], d: ["Кусочки «Наполеона» и медовика из сегодняшней партии.", "Бүгүнкү партиядагы «Наполеон» жана бал торттун кесимдери."], biz: "Sweet Corner", owner: "x", cat: "sweets", old: 200, nw: 120, qty: 14, loc: "bishkek", dl: day(0), e: "🍰", c: "#f5d6e8", t: 2 },
{ id: 6, n: ["Кефир 1 л", "Кефир 1 л"], d: ["Свежий кефир, срок годности скоро истекает.", "Жаңы кефир, жарактуулук мөөнөтү жакында бүтөт."], biz: "Alma Market", owner: "x", cat: "dairy", old: 90, nw: 50, qty: 30, loc: "tokmok", dl: day(2), e: "🥛", c: "#d6e8f6", t: 1 },
{ id: 7, n: ["Самса (5 шт.)", "Самса (5 даана)"], d: ["Говяжья самса прямо из печи, перед едой разогреть.", "Тандырдан жаңы чыккан уй этинен самса, жеерден мурун ысытыңыз."], biz: "Хлебный Дом", owner: "demo", cat: "cafe", old: 150, nw: 80, qty: 16, loc: "bishkek", dl: day(0), e: "🥟", c: "#fde3bf", t: 7 },
{ id: 8, n: ["Набор: паста и рис", "Паста жана күрүч топтому"], d: ["По 2 кг пасты и риса, упаковка слегка повреждена.", "2 кг паста жана 2 кг күрүч, таңгагы бир аз бузулган."], biz: "Alma Market", owner: "x", cat: "groc", old: 260, nw: 160, qty: 9, loc: "karabalta", dl: day(5), e: "🍝", c: "#f9ecc2", t: 0 }
];
let P = ls.get("bk2_p", null); if (!P) { P = SEED; ls.set("bk2_p", P); }
let cart = ls.get("bk2_c", {}), favs = ls.get("bk2_f", []), orders = ls.get("bk2_o", []), user = ls.get("bk2_u", null), biz = ls.get("bk2_b", null);
const li = () => lang === "kg" ? 1 : 0;
const pn = p => p.n ? p.n[li()] : p.name, pd = p => p.d ? p.d[li()] : p.desc;
const locName = l => D[lang]["loc_" + l] || l;
const disc = p => Math.round(100 - p.nw / p.old * 100);
const bg = p => p.img ? `background-image:url(${p.img})` : `background:${p.c || "#eee"}`;
const save = () => { ls.set("bk2_p", P); ls.set("bk2_c", cart); ls.set("bk2_f", favs); ls.set("bk2_o", orders); const c = $("#cc"), f = $("#fc"); if (c) c.textContent = Object.values(cart).reduce((a, b) => a + b, 0); if (f) f.textContent = favs.length; };
const toast = m => { const e = $("#toast"); e.textContent = m; e.style.display = "block"; clearTimeout(toast.h); toast.h = setTimeout(() => e.style.display = "none", 2400); };
const go = u => { location.href = u; };

/* ---------- Shared header / footer ---------- */
const NAV = [["index.html", "home", "n_home"], ["catalog.html", "catalog", "n_catalog"], ["how-it-works.html", "how", "n_how"], ["business.html", "business", "n_biz"], ["about.html", "about", "n_about"], ["contacts.html", "contacts", "n_contacts"]];
function layout() {
  const cur = document.body.dataset.nav;
  $("#hdr").innerHTML = `<header><div class="wrap nav"><a class="logo" href="index.html">BEREKE<small>Береке</small></a>
  <nav id="nav">${NAV.map(n => `<a href="${n[0]}" data-i18n="${n[2]}" class="${cur === n[1] ? "on" : ""}" ${cur === n[1] ? 'aria-current="page"' : ""}></a>`).join("")}
  <a class="only-m" href="login.html" data-i18n="login"></a><a class="only-m" href="register.html" data-i18n="register"></a></nav>
  <div class="right"><div class="lang" role="group" aria-label="Language"><button data-l="ru">RU</button><button data-l="kg">KG</button></div>
  <a class="ic" href="favorites.html" aria-label="Favorites">♥<b id="fc">0</b></a><a class="ic" href="cart.html" aria-label="Cart">🛒<b id="cc">0</b></a>
  <a class="btn ghost sm hide-m" id="authBtn" href="login.html"></a><a class="btn sm hide-m" href="catalog.html" data-i18n="explore"></a>
  <button class="ic" id="burger" aria-label="Menu">☰</button></div></div></header>`;
  $("#ftr").innerHTML = `<footer><div class="wrap"><div class="cols"><div><div class="logo">BEREKE</div><p style="opacity:.85" data-i18n="ft_desc"></p><p>📘 Facebook · 📸 Instagram · ✈️ Telegram</p></div>
  <div><h4 data-i18n="ft_explore"></h4>${NAV.map(n => `<a href="${n[0]}" data-i18n="${n[2]}"></a>`).join("")}</div>
  <div><h4 data-i18n="ft_partners"></h4><a href="business.html" data-i18n="become_partner"></a><a href="dashboard.html" data-i18n="ft_dash"></a><a href="login.html" data-i18n="login"></a><a href="register.html" data-i18n="register"></a></div>
  <div><h4 data-i18n="ft_contact"></h4><a href="mailto:hello@bereke.example">hello@bereke.example</a><a href="tel:+996000000000">+996 000 000 000</a><a href="#" data-demo="privacy" data-i18n="privacy"></a><a href="#" data-demo="terms" data-i18n="terms"></a></div></div>
  <p style="opacity:.6;font-size:13px;margin-top:24px" data-i18n="ft_copy"></p></div></footer>`;
  $("#burger").onclick = () => $("#nav").classList.toggle("open");
  $$(".lang button").forEach(b => b.onclick = () => setLang(b.dataset.l));
  $$("[data-demo]").forEach(a => a.onclick = e => { e.preventDefault(); toast(t(a.dataset.demo) + ": " + t("demo_page")); });
}

/* ---------- i18n ---------- */
function applyI18n() {
  document.documentElement.lang = lang === "kg" ? "ky" : "ru";
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $$("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
  document.title = t(document.body.dataset.title) + " – BEREKE";
  $$(".lang button").forEach(b => b.classList.toggle("on", b.dataset.l === lang));
  const a = $("#authBtn");
  if (user) { a.textContent = t("hi") + " " + user.name; a.href = "#"; a.onclick = e => { e.preventDefault(); if (confirm(t("logout_q"))) { user = null; ls.set("bk2_u", null); applyI18n(); } }; }
  else { a.textContent = t("login"); a.href = "login.html"; a.onclick = null; }
}
function setLang(l) { lang = l; ls.set("bk_lang", l); applyI18n(); render(); }

/* ---------- Product card ---------- */
function card(p) {
  return `<div class="card"><div class="img" style="${bg(p)}">${p.img ? "" : p.e || "🍽️"}<span class="badge">−${disc(p)}%</span>
  <button class="fav" aria-label="Favorite" data-fav="${p.id}">${favs.includes(p.id) ? "❤️" : "🤍"}</button></div>
  <div class="body"><h3>${esc(pn(p))}</h3><div class="meta">${esc(p.biz)} · 📍${esc(locName(p.loc))}</div>
  <div class="price">${p.nw} ${t("som")}<s>${p.old} ${t("som")}</s></div><div class="meta">⏰ ${t("pickup_by")} ${p.dl} · ${p.qty} ${t("left")}</div>
  <a class="btn sm" href="product.html?id=${p.id}">${t("view")}</a></div></div>`;
}
function bindCards() { $$("[data-fav]").forEach(b => b.onclick = () => { const id = +b.dataset.fav; favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id]; save(); render(); toast(t("fav_upd")); }); }
const catsHTML = () => CATS.map(c => `<a class="cat" href="catalog.html?cat=${c[0]}"><span>${c[1]}</span>${t("c_" + c[0])}</a>`).join("");
const live = () => P.filter(p => p.qty > 0);

/* ---------- Page renderers ---------- */
const R = {};
R.home = () => {
  $("#cats").innerHTML = catsHTML();
  $("#best").innerHTML = [...live()].sort((a, b) => disc(b) - disc(a)).slice(0, 3).map(card).join("");
  $("#pop").innerHTML = [...live()].sort((a, b) => b.t - a.t).slice(0, 4).map(card).join("");
};
R.catalog = () => {
  const keep = { c: R.catalog.pre ?? $("#fcat").value, l: $("#floc").value }; R.catalog.pre = undefined;
  $("#fcat").innerHTML = `<option value="">${t("f_allcat")}</option>` + CATS.map(c => `<option value="${c[0]}">${t("c_" + c[0])}</option>`).join("");
  $("#floc").innerHTML = `<option value="">${t("f_allloc")}</option>` + [...new Set(P.map(p => p.loc))].map(l => `<option value="${esc(l)}">${esc(locName(l))}</option>`).join("");
  $("#fcat").value = keep.c; $("#floc").value = keep.l;
  const q = $("#fq").value.toLowerCase(), c = $("#fcat").value, pr = $("#fprice").value, d = +$("#fdisc").value, l = $("#floc").value, s = $("#fsort").value;
  const r = live().filter(p => (!q || (pn(p) + p.biz).toLowerCase().includes(q)) && (!c || p.cat === c) && (!l || p.loc === l) && disc(p) >= d && (!pr || (pr === "999" ? p.nw > 200 : p.nw <= +pr)));
  r.sort((a, b) => s === "price" ? a.nw - b.nw : s === "disc" ? disc(b) - disc(a) : b.t - a.t || b.id - a.id);
  $("#grid").innerHTML = r.map(card).join(""); $("#none").hidden = r.length > 0;
};
R.product = () => {
  const p = P.find(x => x.id === +new URLSearchParams(location.search).get("id"));
  if (!p) { go("catalog.html"); return; }
  $("#pd").innerHTML = `<a href="catalog.html">${t("back")}</a><div class="detail" style="margin-top:14px"><div class="img" style="${bg(p)}">${p.img ? "" : p.e}<span class="badge">−${disc(p)}%</span></div>
  <div><h2>${esc(pn(p))}</h2><p class="meta">${t("sold_by")}: <b>${esc(p.biz)}</b></p><div class="price" style="font-size:36px">${p.nw} ${t("som")}<s>${p.old} ${t("som")}</s></div><p>${esc(pd(p))}</p>
  <p>⏰ ${t("deadline")}: <b>${p.dl}</b><br>📦 ${t("avail")}: <b>${p.qty}</b><br>📍 ${esc(locName(p.loc))} · ${esc(p.biz)}</p>
  <p>${t("you_save")} <b style="color:var(--or)">${p.old - p.nw} ${t("som")}</b> ${t("per_item")}. ${t("pay_note")}</p>
  <button class="btn" id="addBtn">${t("add_cart")}</button> <button class="btn ghost" id="favBtn">${favs.includes(p.id) ? t("saved") : t("add_fav")}</button></div></div>`;
  $("#addBtn").onclick = () => add(p.id);
  $("#favBtn").onclick = () => { favs = favs.includes(p.id) ? favs.filter(x => x !== p.id) : [...favs, p.id]; save(); render(); toast(t("fav_upd")); };
};
R.favs = () => { $("#favGrid").innerHTML = live().filter(p => favs.includes(p.id)).map(card).join("") || `<p class="empty">${t("fav_empty")}</p>`; };
R.cart = () => {
  if (R.cart.done) { $("#cartBox").innerHTML = `<p class="empty">✅ ${t("order_ok", { n: R.cart.done })}<br><a href="catalog.html">${t("find_deal")}</a></p>`; return; }
  const ids = Object.keys(cart).filter(i => P.find(p => p.id == i));
  if (!ids.length) { $("#cartBox").innerHTML = `<p class="empty">${t("cart_empty")} <a href="catalog.html">${t("find_deal")}</a></p>`; return; }
  let tot = 0, sv = 0;
  const rows = ids.map(i => { const p = P.find(x => x.id == i), n = cart[i]; tot += p.nw * n; sv += (p.old - p.nw) * n;
    return `<div class="row"><div class="th" style="${bg(p)}">${p.img ? "" : p.e}</div><div class="g"><b>${esc(pn(p))}</b><div class="meta">${esc(p.biz)} · ${p.nw} ${t("som")}</div></div>
    <div class="q"><button aria-label="-" data-q="${p.id}" data-d="-1">−</button><b>${n}</b><button aria-label="+" data-q="${p.id}" data-d="1">+</button></div><b>${p.nw * n} ${t("som")}</b></div>`; }).join("");
  $("#cartBox").innerHTML = rows + `<h3 style="margin-top:16px">${t("summary")}</h3><p>${t("items_total")}: <b>${tot} ${t("som")}</b><br>${t("you_save")}: <b style="color:var(--or)">${sv} ${t("som")}</b></p><p class="meta">${t("cart_note")}</p><button class="btn" id="orderBtn">${t("place_order")}</button>`;
  $$("[data-q]").forEach(b => b.onclick = () => qty(+b.dataset.q, +b.dataset.d));
  $("#orderBtn").onclick = checkout;
};
R.dash = () => {
  if (!biz) { toast(t("biz_first")); setTimeout(() => go("business.html"), 1200); return; }
  $("#dTitle").textContent = t("d_t") + " " + biz.name;
  $("#pcat").innerHTML = CATS.map(c => `<option value="${c[0]}">${t("c_" + c[0])}</option>`).join("");
  const mine = P.filter(p => p.owner === biz.owner);
  $("#myList").innerHTML = mine.map(p => `<div class="row"><div class="th" style="${bg(p)}">${p.img ? "" : p.e || "🍽️"}</div><div class="g"><b>${esc(pn(p))}</b><div class="meta">${p.nw}/${p.old} ${t("som")} · ${p.qty} ${t("left")} · ${p.dl}</div></div>
    <button class="btn ghost sm" data-edit="${p.id}">${t("edit")}</button><button class="btn red sm" data-del="${p.id}">${t("del")}</button></div>`).join("") || `<p class="empty">${t("d_none")}</p>`;
  const mo = orders.flatMap(o => o.items.filter(i => i.owner === biz.owner).map(i => ({ ...i, no: o.no, who: o.who, date: o.date })));
  $("#myOrders").innerHTML = mo.map(o => { const p = P.find(x => x.id === o.id); return `<div class="row"><div class="g"><b>#${o.no}</b> ${esc(o.who)}<div class="meta">${o.n} × ${esc(p ? pn(p) : o.name)} · ${o.sum} ${t("som")} · ${o.date}</div></div></div>`; }).join("") || `<p class="empty">${t("d_noord")}</p>`;
  $("#pfT").textContent = $("#pForm").pid.value ? t("d_edit") : t("d_add");
  $$("[data-edit]").forEach(b => b.onclick = () => editP(+b.dataset.edit));
  $$("[data-del]").forEach(b => b.onclick = () => delP(+b.dataset.del));
};
function render() { applyI18n(); save(); R[page] && R[page](); bindCards(); applyI18n(); }

/* ---------- Cart / orders ---------- */
function add(id) { const p = P.find(x => x.id === id); if ((cart[id] || 0) >= p.qty) { toast(t("only", { n: p.qty })); return; } cart[id] = (cart[id] || 0) + 1; save(); toast(t("added")); }
function qty(id, d) { const p = P.find(x => x.id === id); cart[id] = (cart[id] || 0) + d; if (cart[id] <= 0) delete cart[id]; else if (cart[id] > p.qty) { cart[id] = p.qty; toast(t("only", { n: p.qty })); } save(); render(); }
function checkout() {
  const items = Object.keys(cart).map(i => { const p = P.find(x => x.id == i); return { id: +i, name: pn(p), owner: p.owner, n: cart[i], sum: p.nw * cart[i] }; });
  if (!items.length) return;
  items.forEach(it => { P.find(p => p.id === it.id).qty -= it.n; });
  const no = 1001 + orders.length; orders.push({ no, who: user ? user.name : "Guest", items, date: new Date().toLocaleString() });
  cart = {}; R.cart.done = no; save(); render();
}

/* ---------- Page setup (event handlers, run once) ---------- */
function init() {
  if (page === "catalog") {
    R.catalog.pre = new URLSearchParams(location.search).get("cat") || undefined;
    ["fq", "fcat", "fprice", "fdisc", "floc", "fsort"].forEach(i => $("#" + i).addEventListener("input", render));
    $("#fReset").onclick = () => { ["fq", "fcat", "fprice", "floc"].forEach(i => $("#" + i).value = ""); $("#fdisc").value = "0"; $("#fsort").value = "new"; render(); };
  }
  if (page === "login" || page === "register") {
    $("#aForm").onsubmit = e => { e.preventDefault(); const f = new FormData(e.target);
      user = { name: f.get("name") || f.get("email").split("@")[0], email: f.get("email") }; ls.set("bk2_u", user); applyI18n(); toast(t("welcome", { n: user.name })); setTimeout(() => go("index.html"), 900); };
  }
  if (page === "business") {
    $("#bizForm").onsubmit = e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); delete f.pw;
      biz = { ...f, owner: "b" + Date.now() }; ls.set("bk2_b", biz); toast(t("biz_ok")); setTimeout(() => go("dashboard.html"), 900); };
    $("#demoBtn").onclick = () => { biz = { name: "Хлебный Дом", owner: "demo", type: "ty_bakery", city: "Бишкек" }; ls.set("bk2_b", biz); go("dashboard.html"); };
  }
  if (page === "contacts") { $("#cForm").onsubmit = e => { e.preventDefault(); e.target.reset(); toast(t("ct_ok")); }; }
  if (page === "dash") { $("#pForm").onsubmit = submitProduct; }
}
function editP(id) { const p = P.find(x => x.id === id), f = $("#pForm");
  f.pid.value = p.id; f.pname.value = pn(p); f.desc.value = pd(p); f.cat.value = p.cat; f.old.value = p.old; f.nw.value = p.nw; f.qty.value = p.qty; f.loc.value = p.loc; f.dl.value = p.dl; $("#pfT").textContent = t("d_edit"); f.scrollIntoView(); }
function delP(id) { if (confirm(t("del_q"))) { P = P.filter(p => p.id !== id); delete cart[id]; favs = favs.filter(x => x !== id); save(); render(); } }
function submitProduct(e) {
  e.preventDefault(); const f = e.target, old = +f.old.value, nw = +f.nw.value;
  if (nw >= old) { toast(t("price_err")); return; }
  const done = img => {
    const id = f.pid.value ? +f.pid.value : Math.max(0, ...P.map(p => p.id)) + 1, ex = P.find(p => p.id === id);
    const o = { id, name: f.pname.value, desc: f.desc.value, cat: f.cat.value, old, nw, qty: +f.qty.value, loc: f.loc.value, dl: f.dl.value, biz: biz.name, owner: biz.owner,
      e: ex ? ex.e : CATS.find(c => c[0] === f.cat.value)[1], c: ex ? ex.c : "#fde3bf", t: ex ? ex.t : Date.now(), img: img || (ex && ex.img) };
    P = ex ? P.map(p => p.id === id ? o : p) : [...P, o]; f.reset(); f.pid.value = ""; save(); render(); toast(t("saved_ok"));
  };
  const file = f.photo.files[0];
  if (file) { if (file.size > 700000) { toast(t("photo_err")); return; } const r = new FileReader(); r.onload = () => done(r.result); r.readAsDataURL(file); } else done();
}

layout(); init(); render();
})();
