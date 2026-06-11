const express = require('express');
const path = require('path');
const app = express();

app.get('/cities.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'data', 'cities.json'));
});

app.listen(8000, () => {
  console.log('Server running at http://localhost:8000/cities.json');
});
