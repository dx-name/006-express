const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const DATA_FILE = path.join('/data', 'counts.json');
const PORT = 3001;

let counts = {};

try {
  counts = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
} catch (e) {
  counts = {};
}

function save() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(counts));
}

app.use(express.json());

app.post('/counter/books/:id/incr', (req, res) => {
  const id = req.params.id;
  counts[id] = (counts[id] || 0) + 1;
  save();
  res.json({ id, count: counts[id] });
});

app.get('/counter/books/:id', (req, res) => {
  res.json({ id: req.params.id, count: counts[req.params.id] || 0 });
});

app.listen(PORT, () => console.log(`Counter service on port ${PORT}`));
