# 🧩 React, урок 6 — каркаси: роутинг і глобальний кошик

Мінімальний магазин, з якого можна **переносити шматки у свій проєкт**.

```bash
npm install
npm run dev
```

> Потрібен Node.js **22.22+** (вимога React Router 8). Перевірка: `node -v`.

## Каркаси

| № | Файли | Що дає |
|---|---|---|
| 1 | `main.jsx`, `App.jsx`, `components/Layout.jsx`, `pages/NotFoundPage.jsx` | сторінки, меню, 404 |
| 2 | `pages/ProductPage.jsx` | сторінка товару `/product/:id` |
| 3 | `context/CartContext.js`, `context/cartReducer.js`, `context/CartProvider.jsx` | кошик, доступний будь-де через `useCart()` |
| 4 | `pages/CartPage.jsx`, `pages/CheckoutPage.jsx`, `pages/ThanksPage.jsx` | кошик, оформлення, «Дякуємо» |

`npm i react-router` — єдина нова бібліотека.
