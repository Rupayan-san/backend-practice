//creating a server
require('dotenv').config()
const express = require('express') //this returns a function
const app = express() // creates app
const port = 3000

//defines routes
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('<h1>This is heading</h1>')
})

//start server
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
