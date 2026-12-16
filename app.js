const express = require('express')
const gamesRouter = require('./routes/tasks')

const app = express()

app.use(express.json())

app.use((req, res, next) => {
  const startedAt = new Date().toISOString()

    res.on('finish', () => {
    console.log(`[${startedAt}] ${req.method} ${req.originalUrl} -> ${res.statusCode}`)
  })

  next()
})

app.get('/', (req, res) => {
  res.json({ message: 'server is healthy' })
})

app.use('/api/games', gamesRouter)

app.use((req, res) => {
  res.status(404).json({ message: 'Маршрут не найден' })
})

module.exports = app