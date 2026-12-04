require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const authRoutes = require('./routes/authRoutes')
const productoRoutes = require('./routes/productoRoutes')

const app = express()

app.use(express.json())

app.use('/auth', authRoutes)
app.use('/productos', productoRoutes)

const PORT = process.env.PORT || 3000

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB conectado correctamente')

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch(error => {
        console.error('Error al conectar con MongoDB:', error.message)
    })