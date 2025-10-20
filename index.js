require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/Insta', (req, res) => {
  res.send('_om_pathare_02')
})
app.get('/Heading', (req, res) => {
  res.send('<h1>My Name Is Om Pathare</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})