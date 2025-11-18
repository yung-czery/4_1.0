'use strict';

const express = require('express');
const app = express();

// define endpoint for exercise 1 here
app.get('/math/circle/:r', (req, res) => {
  const r = parseFloat(req.params.r);

  if (isNaN(r) || r <= 0) {
    return res.status(400).json({ error: 'Invalid radius' });
  }

  const area = Math.PI * r * r;
  const circumference = 2 * Math.PI * r;

  const result = { area, circumference };

  res.json(result);
});

//TODO2
app.get('/math/rectangle/:width/:height', (req, res) => {
  const width = parseFloat(req.params.width);
  const height = parseFloat(req.params.height);

  if (isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
    return res.status(400).json({ error: 'Invalid dimensions' });
  }

  const area = width * height;
  const perimeter = 2 * (width + height);

  const result = { area, perimeter };

  return res.json(result);
})

//TODO3
app.get('/math/power/:base/:exponent', (req, res) => {
  const base = parseFloat(req.params.base);
  const exponent = parseFloat(req.params.exponent);

  const { root } = req.query;

  if (isNaN(base) || isNaN(exponent)) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const result = Math.pow(base, exponent);

  if (root === 'true') {
    return res.json({ result, root: Math.sqrt(result) });
  }

  return res.json({ result });
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});