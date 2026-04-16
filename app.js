const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 8080;

const products = [
  { id: 1, name: 'Laptop Sleeve', category: 'Accessories', price: 25 },
  { id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 35 },
  { id: 3, name: 'USB-C Dock', category: 'Electronics', price: 89 }
];

app.get('/', (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>DevSecOps Catalog - Blue</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 40px;
          background: #eef4ff;
          color: #1a1a1a;
        }
        .banner {
          background: #1e3a8a;
          color: white;
          padding: 16px;
          border-radius: 8px;
        }
        .card {
          background: white;
          margin-top: 20px;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }
        ul {
          line-height: 1.8;
        }
      </style>
    </head>
    <body>
      <div class="banner">
        <h1>DevSecOps CloudTech Product Catalog</h1>
        <p>BLUE Environment - Version 1.0</p>
      </div>

      <div class="card">
        <h2>Available Products</h2>
        <ul>
          ${products.map(p => `<li>${p.name} (${p.category}) - $${p.price}</li>`).join('')}
        </ul>
        <p><strong>Hostname:</strong> ${os.hostname()}</p>
      </div>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    version: '1.0-blue',
    environment: 'blue',
    hostname: os.hostname()
  });
});

app.get('/api/products', (req, res) => {
  res.status(200).json({
    version: '1.0-blue',
    environment: 'blue',
    products
  });
});

app.listen(PORT, () => {
  console.log(`Blue app listening on port ${PORT}`);
});