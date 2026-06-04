const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/Index.html');
});
app.get('/home', (req, res) => {
  res.sendFile(__dirname + '/Home.html');
});
app.get('/about', (req, res) => {
  res.sendFile(__dirname + '/about.html');
});
app.get('/contact', (req, res) => {
  res.sendFile(__dirname + '/Contact.html');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});