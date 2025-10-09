// In frontend/server.js
const express = require('express');
const path = require('path');
const app = express();
const port = 3000; // Choose a different port than your FastAPI app

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'frontend')));

// Serve assets (CSS, JS) from their respective directories
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Route for the homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// You can add more routes for other pages, e.g.
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'about.html'));
});

app.listen(port, () => {
  console.log(`Frontend server listening at http://localhost:${port}`);
});