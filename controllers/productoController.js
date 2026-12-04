const Producto = require('../models/Producto')

// Listar todos los productos
const listarProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.status(200).json(productos)
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al listar productos'
        })
    }
}

// Obtener producto por id
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json(producto)
    } catch (error) {
        res.status(400).json({
            mensaje: 'Id no valido'
        })
    }
}

// Crear producto
const crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (!nombre || !descripcion || precio == null || precio === '') {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        const producto = await Producto.create({
            nombre,
            descripcion,
            precio
        })

        res.status(201).json(producto)
    } catch (error) {
        res.status(400).json({
            mensaje: 'Datos del producto no validos'
        })
    }
}

// Actualizar producto
const actualizarProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (!nombre || !descripcion || precio == null || precio === '') {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { returnDocument: 'after', runValidators: true }
        )

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json(producto)
    } catch (error) {
        res.status(400).json({
            mensaje: 'Datos o id no validos'
        })
    }
}

// Eliminar producto
const eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id)

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto
        })
    } catch (error) {
        res.status(400).json({
            mensaje: 'Id no valido'
        })
    }
}

// Exportar las funciones
module.exports = {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}