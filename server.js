const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public/index.html')));
app.get('/storyboard.html', (req, res) => res.sendFile(path.join(__dirname, 'public/storyboard.html')));
app.get('/howto.html', (req, res) => res.sendFile(path.join(__dirname, 'public/howto.html')));
app.get('/alphabet.html', (req, res) => res.sendFile(path.join(__dirname, 'public/alphabet.html')));
app.get('/developers.html', (req, res) => res.sendFile(path.join(__dirname, 'public/developers.html')));

app.listen(PORT, () => console.log(`Magic Signal rodando em http://localhost:${PORT}`));