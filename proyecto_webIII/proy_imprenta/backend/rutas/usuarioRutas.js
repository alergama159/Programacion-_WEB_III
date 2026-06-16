const express = require('express');
const router = express.Router();
const usuarioControlador = require('../controladores/usuarioControlador');

router.get('/', usuarioControlador.listarUsuarios);
router.post('/registro', usuarioControlador.registrarUsuario); // Para crear cuentas de operadores/admin
router.post('/login', usuarioControlador.login);               // Para iniciar sesión y generar el log de ingreso
router.post('/logout', usuarioControlador.logout);             // Para cerrar sesión y generar el log de salida
router.put('/eliminar/:id', usuarioControlador.eliminarUsuario);
module.exports = router;