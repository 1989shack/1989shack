const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'signup.html'));
});

app.get('/portal', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'portal.html'));
});

app.get('/builder', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'builder.html'));
});

app.post('/api/signup', (req, res) => {
  const { name, phone, county } = req.body;
  const file = path.join(__dirname, 'data', 'users.json');
  let users = [];
  try { users = JSON.parse(fs.readFileSync(file, 'utf8')); } catch(e) { users = []; }
  const user = { name, phone, county, date: new Date().toISOString() };
  users.push(user);
  fs.writeFileSync(file, JSON.stringify(users, null, 2));
  res.json({ success: true, user });
});

app.get('/api/users', (req, res) => {
  const file = path.join(__dirname, 'data', 'users.json');
  let users = [];
  try { users = JSON.parse(fs.readFileSync(file, 'utf8')); } catch(e) { users = []; }
  res.json(users);
});

app.listen(PORT, () => console.log('1989SHACK Global running on http://localhost:' + PORT));