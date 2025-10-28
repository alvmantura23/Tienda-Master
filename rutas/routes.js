const express = require('express');
const router = express.Router();
const usuarioController = require('../controladores/control');
const { upload } = require('../utils');  




router.get('/',usuarioController.serveLoginPage);
router.post('/registro',usuarioController.registrarUsuario);
router.post('/inicioSesion' , usuarioController.iniciarSesion);
router.get('/nombreUsuario', usuarioController.verifyToken, usuarioController.nombreUsuario);
router.get('/obtener-imagenes', usuarioController.obtenerImagenesMarca);
router.get('/obtener-zapatillas', usuarioController.obtenerZapatillas);
router.get('/obtener-detalles-zapatilla', usuarioController.obtenerDetallesZapatilla);
router.get('/tablaUsuarios',usuarioController.verifyToken, usuarioController.llenarTablaUsuarios);
router.delete('/eliminarUsuario/:id', usuarioController.verifyToken, usuarioController.eliminarUsuario);
router.post('/guardar-carrito', usuarioController.verifyToken, usuarioController.guardarCarrito);
router.post('/limpiar-carrito', usuarioController.verifyToken, usuarioController.limpiarCarritoTemporal);
router.post('/cus3-limpiar-carrito', usuarioController.verifyToken, usuarioController.clearCarritoTemporal);
router.post('/guardar-detalles-compra', usuarioController.verifyToken, usuarioController.guardarDetallesCompra);
router.get('/obtener-ventas', usuarioController.verifyToken, usuarioController.obtenerVentas);
router.get('/verificar-producto/:productoId', usuarioController.verifyToken, usuarioController.verificarProducto);
router.post('/guardar-producto', upload.single('imagenProducto'), usuarioController.guardarProducto);

module.exports = router;