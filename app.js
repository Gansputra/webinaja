require('dotenv').config()
const express = require('express')
const app = express()

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(express.static('public'))

const indexRoutes = require('./routes/index')
app.use('/', indexRoutes)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`WebinAja running on port ${PORT}`)
})

const mysql = require('mysql2');
// Middleware biar Node.js bisa baca data form
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Koneksi Database
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'webinaja' // Ganti sesuai nama DB lu
});

// Route POST untuk handle form contact
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  const sql = "INSERT INTO contacts (nama, email, pesan) VALUES (?, ?, ?)";
  
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Gagal simpan ke database");
    }
    res.status(200).send("Data berhasil disimpan!");
  });
});

app.listen(3000, () => console.log('WebinAja jalan di port 3000!'));