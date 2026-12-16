const express = require('express')

const router = express.Router()

let tasks = []

router.get('/', (req, res) => {
  res.status(200).json(tasks)
})

router.post('/', (req, res) => {
  const { title, genre, rating, isCompleted } = req.body

  if (!title || String(title).trim().length < 2) {
    return res.status(400).json({
      error: "'title' обязательное поле, мин. 2 символа"
    })
  }

  const newGame = {
    id: Date.now(),
    title: String(title).trim(),
    genre: genre ? String(genre).trim() : 'Не указан',
    rating: rating !== undefined ? Number(rating) : 0,
    isCompleted: Boolean(isCompleted)
  }

  tasks.push(newGame)

  res.status(201).json(newGame)
})

router.get('/:id', (req, res) => {
  const id = Number(req.params.id)
  const task = tasks.find(el => el.id === id)

  if (!task) {
    return res.status(404).json({ error: 'Игра не найдена' })
  }

  res.status(200).json(task)
})

router.patch('/:id', (req, res) => {
  const id = Number(req.params.id)
  const taskIndex = tasks.findIndex(el => el.id === id)

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Игра не найдена' })
  }

  const updates = { ...req.body }
  delete updates.id

  if (updates.title !== undefined) {
    if (String(updates.title).trim().length < 2) {
      return res.status(400).json({
        error: "'title' должно содержать мин. 2 символа"
      })
    }
    updates.title = String(updates.title).trim()
  }

  if (updates.genre !== undefined) {
    updates.genre = String(updates.genre).trim()
  }

  if (updates.rating !== undefined) {
    updates.rating = Number(updates.rating)
  }

  if (updates.isCompleted !== undefined) {
    updates.isCompleted = Boolean(updates.isCompleted)
  }

  tasks[taskIndex] = { ...tasks[taskIndex], ...updates }

  res.status(200).json(tasks[taskIndex])
})

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id)
  const task = tasks.find(el => el.id === id)

  if (!task) {
    return res.status(404).json({ error: 'Игра не найдена' })
  }

  tasks = tasks.filter(el => el.id !== id)

  res.status(204).end()
})

module.exports = router
