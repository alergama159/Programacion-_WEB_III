const bcrypt = require('bcryptjs');
const usuarioModelo = require('../modelos/usuarioModelo');
const db = require('../config/db');
const listarUsuarios = async(req, res) => {
    try{
        const usuarios = await usuarioModelo.obtTodos();
        res.status(200).json(usuarios);
    }catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los usuarios', error: error.message });
    }
}
const registrarUsuario = async (req, res) => {
    try {
        const { nombre_usuario, password, rol } = req.body;
        if (!nombre_usuario || nombre_usuario.trim() === '' || !password || password.trim() === '' || !rol || rol.trim() === '') {
            return res.status(400).json({ mensaje: 'Usuario, contraseña y rol son obligatorios y no pueden ir vacios' });
        }
        if (nombre_usuario.includes(' ')) {
            return res.status(400).json({ mensaje: 'El nombre de usuario no puede contener espacios' });
        }
        if (password.includes(' ')) {
            return res.status(400).json({ mensaje: 'La contraseña no puede contener espacios' });
        }
        if (rol.includes(' ')) {
            return res.status(400).json({ mensaje: 'El rol no puede contener espacios' });
        }
        const regexSeguridad = /^(?=.*[A-Z])(?=.*[0-9]).{8,}$/;
        
        if (!regexSeguridad.test(password)) {
            return res.status(400).json({ 
                mensaje: 'La contraseña es muy débil. Requisitos mínimos: Al menos 8 caracteres de largo, una letra mayúscula y un número.' 
            });
        }
        const usuarioExistente = await usuarioModelo.obtUsuarioNom(nombre_usuario.trim());
        if (usuarioExistente) {
            return res.status(400).json({ mensaje: 'El nombre de usuario ya existe' });
        }
        const salt = await bcrypt.genSalt(10);
        const passwordEncriptada = await bcrypt.hash(password, salt);
        const nuevoUsuario = await usuarioModelo.insertaUsuario({
            nombre_usuario,
            password: passwordEncriptada,
            rol
        });
        res.status(201).json({ mensaje: 'Usuario registrado con éxito', usuario: nuevoUsuario });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al registrar usuario', error: error.message });
    }
};
const login = async (req, res) => {
    try {
        const { nombre_usuario, password } = req.body;

        if (!nombre_usuario || !password) {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
        }

        const usuario = await usuarioModelo.obtUsuarioNom(nombre_usuario);
        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales incorrectas (Usuario no existe)' });
        }

        const contraseñaCorrecta = await bcrypt.compare(password, usuario.password);
        if (!contraseñaCorrecta) {
            return res.status(401).json({ mensaje: 'Credenciales incorrectas (Contraseña inválida)' });
        }

        const ip = req.ip || req.connection.remoteAddress; 
        const browser = req.headers['user-agent'] || 'Desconocido';
        await db.query(
            'INSERT INTO logs_acceso (usuario, ip, evento, browser) VALUES (?, ?, ?, ?)',
            [usuario.nombre_usuario, ip, 'ingreso', browser]
        );

        res.status(200).json({
            mensaje: 'Inicio de sesión exitoso',
            usuario: {
                id: usuario.id,
                nombre_usuario: usuario.nombre_usuario,
                rol: usuario.rol
            }
        });

    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor durante el login', error: error.message });
    }
};

const logout = async (req, res) => {
    try {
        const { nombre_usuario } = req.body;
        if (!nombre_usuario) {
            return res.status(400).json({ mensaje: 'Se requiere el nombre de usuario para cerrar sesión' });
        }

        const ip = req.ip || req.connection.remoteAddress;
        const browser = req.headers['user-agent'] || 'Desconocido';

        await db.query(
            'INSERT INTO logs_acceso (usuario, ip, evento, browser) VALUES (?, ?, ?, ?)',
            [nombre_usuario, ip, 'salida', browser]
        );

        res.status(200).json({ mensaje: 'Cierre de sesión registrado y exitoso' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al registrar el cierre de sesión', error: error.message });
    }
};
const eliminarUsuario = async (req, res) => {
    const { id } = req.params;

    try {
        const resultado = await usuarioModelo.darDeBaja(id);
        
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        res.json({ mensaje: 'Usuario dado de baja correctamente' });
    } catch (error) {
        console.error("Error al eliminar usuario:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al eliminar usuario' });
    }
};

module.exports = {
    listarUsuarios,
    registrarUsuario,
    login,
    logout,
    eliminarUsuario
};