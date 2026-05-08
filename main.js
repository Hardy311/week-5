import express from 'express';
import dotenv from 'dotenv';
import { getProduct } from './products.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_SECRET = process.env.SPECIAL_SECRET || 'SUPER_SAVER_2024';

app.use((req, res, next) => {
  req.isAdmin = req.query.secret === ADMIN_SECRET;
  next();
});

const renderPage = (heading, bodyText) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Product Vault</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 40px; background: #fff; color: #111; }
    main { max-width: 900px; margin: 0 auto; }
    h1 { font-size: 3rem; margin-bottom: 0.5rem; }
    p { font-size: 1.1rem; margin: 0.5rem 0; }
    code { background: #f2f2f2; padding: 3px 6px; border-radius: 4px; }
    .note { margin-top: 24px; padding: 16px; background: #f7f7f7; border-left: 4px solid #ffa500; }
  </style>
</head>
<body>
  <main>
    ${heading}
    ${bodyText}
  </main>
</body>
</html>`;

app.get(['/product', '/product/:id'], (req, res) => {
  const id = Number(req.params.id || req.query.id || 1);
  const product = getProduct(id);

  if (!product) {
    return res.status(404).send(renderPage('<h1>🚫 Product Not Found</h1>', '<p>This product does not exist.</p>'));
  }

  if (req.isAdmin) {
    return res.send(
      renderPage(
        `<h1>🔐 ADMIN UNLOCKED: ${product.name} is yours for $${product.discountPrice}!</h1>`,
        `<p>You unlocked the secret price.</p><div class="note">Special price: $${product.discountPrice}</div>`
      )
    );
  }

  return res.send(
    renderPage(
      `<h1>🛒 GUEST VIEW: ${product.name} is $${product.price}.</h1>`,
      `<p>Use <code>?secret=${ADMIN_SECRET}</code> to reveal the discounted price.</p>`
    )
  );
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));