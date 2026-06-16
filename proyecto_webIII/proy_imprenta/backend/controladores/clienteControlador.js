const clienteModelo = require('../modelos/clienteModelo');

const listarClientes = async (req, res) => {
    try {
        const clientes = await clienteModelo.obtTodo();
        res.status(200).json(clientes);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los clientes', error: error.message });
    }
};

const obtenerClienteId = async (req, res) => {
    try {
        const { id } = req.params;
        if (isNaN(id)) {
            return res.status(400).json({ mensaje: 'El ID proporcionado debe ser un número válido' });
        }
        const cliente = await clienteModelo.obtCliente(id);
        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado o inactivo' });
        }
        res.status(200).json(cliente);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el cliente', error: error.message });
    }
};

const crearCliente = async (req, res) => {
    try {
        const { nombre, nit_ci, telefono, correo } = req.body;
        if (!nombre || nombre.trim() === '') {
            return res.status(400).json({ mensaje: 'El nombre del cliente es obligatorio y no puede estar vacío' });
        }
        if (!nit_ci || nit_ci.trim() === '') { 
            return res.status(400).json({ mensaje: 'El NIT o CI es obligatorio' }); 
        }
        const nit_limpio = nit_ci.replace(/\s+/g, '');
        const cliente = await clienteModelo.obtClienteNit(nit_limpio);
        if(cliente){
            return res.status(400).json({ mensaje: 'El cliente ya existe' });
        }
        const nuevoCliente = await clienteModelo.insertaCliente({ nombre, nit_ci: nit_limpio, telefono, correo });
        res.status(201).json({ mensaje: 'Cliente creado con éxito', cliente: nuevoCliente });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el cliente', error: error.message });
    }
};

const editarCliente = async (req, res) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;
        if (isNaN(id)) {
            return res.status(400).json({ mensaje: 'El ID proporcionado debe ser un número válido' });
        }
        if (datosActualizados.nombre && datosActualizados.nombre.trim() === '') {
            return res.status(400).json({ mensaje: 'El nombre del cliente no puede quedar vacío' });
        }
        const clienteExistente = await clienteModelo.obtCliente(id);
        if (!clienteExistente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado o inactivo' });
        }

        const clienteEditado = await clienteModelo.actualizaCliente(id, datosActualizados);
        res.status(200).json({ mensaje: 'Cliente actualizado con éxito', cliente: clienteEditado });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el cliente', error: error.message });
    }
};

const borrarCliente = async (req, res) => {
    try {
        const { id } = req.params;
        if (isNaN(id)) {
            return res.status(400).json({ mensaje: 'El ID proporcionado debe ser un número válido' });
        }

        const clienteExistente = await clienteModelo.obtCliente(id);
        if (!clienteExistente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' });
        }

        await clienteModelo.eliminaCliente(id);
        res.status(200).json({ mensaje: `Cliente con ID ${id} eliminado lógicamente con éxito` });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el cliente', error: error.message });
    }
};

module.exports = {
    listarClientes,
    obtenerClienteId,
    crearCliente,
    editarCliente,
    borrarCliente
};