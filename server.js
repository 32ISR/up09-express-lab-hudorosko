const app = require('./app')

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`)
})


app.listen(PORT, () => {
  // TODO: выведите в консоль сообщение, что сервер запущен и слушает PORT
})