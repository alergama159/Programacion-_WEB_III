const express = require('express');
const router = express.Router(); 
const clienteControlador = require('../controladores/clienteControlador');

router.get('/', clienteControlador.listarClientes);          // Listar todos
router.get('/:id', clienteControlador.obtenerClienteId);  // Buscar por ID
router.post('/', clienteControlador.crearCliente);          // Crear nuevo cliente
router.put('/:id', clienteControlador.editarCliente);        // Editar cliente
router.delete('/:id', clienteControlador.borrarCliente);     // Eliminación lógica

module.exports = router;