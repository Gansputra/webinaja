const db = require('../config/db')

exports.store = (req, res) => {
  const { name, email, message } = req.body

  const sql = 'INSERT INTO contacts SET ?'
  db.query(sql, { name, email, message }, err => {
    if (err) throw err
    res.redirect('/#contact')
  })
}
