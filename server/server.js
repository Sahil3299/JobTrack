require('dotenv').config()
const app = require('./app')
const connectDB = require('./config/db')
const PORT = process.env.PORT || 5000

async function start() {
  await connectDB()
  const server = app.listen(PORT, () => console.log(`JobTrack API listening on port ${PORT}`))
  const shutdown = (signal) => server.close(() => { console.log(`${signal}: HTTP server closed`); process.exit(0) })
  process.once('SIGTERM', () => shutdown('SIGTERM')); process.once('SIGINT', () => shutdown('SIGINT'))
}
start().catch((error) => { console.error('Unable to start JobTrack API:', error.message); process.exit(1) })
