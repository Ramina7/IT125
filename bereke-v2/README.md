# BEREKE – bilingual (RU/KG) multi-page prototype

Run: open this folder in VS Code, right-click index.html > "Open with Live Server".

Structure:
- index.html, catalog.html, how-it-works.html, business.html, about.html, contacts.html, login.html, register.html
- product.html (?id=N), cart.html, favorites.html, dashboard.html
- assets/css/style.css  shared styles
- assets/js/i18n.js     Russian + Kyrgyz translations (window.I18N)
- assets/js/app.js      shared header/footer, language switch, products, cart, auth, dashboard

Data lives in localStorage (keys bk_lang, bk2_*). No backend, no real payments.
Images: products use emoji tiles; businesses can upload photos in the dashboard. To use photo files, put them in assets/img/ and set an img field on a product in app.js.
