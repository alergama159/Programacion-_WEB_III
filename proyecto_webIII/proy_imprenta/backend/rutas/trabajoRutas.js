const express = require('express');
const router = express.Router();
const trabajoControlador = require('../controladores/trabajoControlador');

router.get('/', trabajoControlador.listarTrabajos);          // Listar órdenes activas
router.get('/:id', trabajoControlador.obtenerTrabajoId);  // Buscar orden por ID
router.post('/', trabajoControlador.crearTrabajo);          // Registrar nuevo trabajo
router.put('/:id', trabajoControlador.editarTrabajo);        // Modificar orden o cambiar ESTADO
router.delete('/:id', trabajoControlador.borrarTrabajo);     // Cancelación/Eliminación lógica
router.get('/cliente/:id', trabajoControlador.obtenerTrabajosDeCliente);

module.exports = router;