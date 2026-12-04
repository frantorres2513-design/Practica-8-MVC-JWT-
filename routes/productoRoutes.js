const express = require('express')
const router = express.Router()
const verificarToken = require('../middlewares/auth')

const {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

router.get('/', listarProductos)
router.get('/:id', obtenerProducto)

router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router