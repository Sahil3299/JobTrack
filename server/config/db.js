
const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI

    if (!mongoURI) {
      throw new Error('MONGO_URI is missing from environment variables')
    }

    const connection = await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 10000 })

    console.log(
      `MongoDB connected successfully: ${connection.connection.host}`
    )

  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    throw error
  }
}

module.exports = connectDB
