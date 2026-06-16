const trabajoModelo = require('../modelos/trabajoModelo');
const clienteModelo = require('../modelos/clienteModelo')

const listarTrabajos = async (req, res) => {
    try {
        const trabajos = await trabajoModelo.obtTodo();
        res.status(200).json(trabajos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los trabajos', error: error.message });
    }
};

const obtenerTrabajosDeCliente = async (req, res) => {
        try {
            const { id } = req.params; // Captura el ID de la URL (ej: /cliente/5)
            const trabajos = await trabajoModelo.obtenerPorCliente(id);
            
            // Respondemos al frontend con los datos en formato JSON
            res.json(trabajos);
        } catch (error) {
            console.error("Error en obtenerTrabajosDeCliente:", error);
            res.status(500).json({ mensaje: "Error al obtener los trabajos del cliente" });
        }
    };

const obtenerTrabajoId = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ mensaje: 'El ID del trabajo debe ser un número válido' });
        }

        const trabajo = await trabajoModelo.obtTrabajo(id);
        if (!trabajo) {
            return res.status(404).json({ mensaje: 'Trabajo no encontrado o inactivo' });
        }
        res.status(200).json(trabajo);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el trabajo', error: error.message });
    }
};
const crearTrabajo = async (req, res) => {
    try {
        const { cliente_id, descripcion, cantidad, precio_total, estado } = req.body;

        if (!cliente_id || isNaN(cliente_id)) {
            return res.status(400).json({ mensaje: 'Se requiere un ID de cliente válido' });
        }
        const clienteExiste = await clienteModelo.obtCliente(cliente_id);
        if (!clienteExiste) {
            return res.status(404).json({ mensaje: 'El cliente asignado no existe o está inactivo' });
        }
        if (!descripcion || descripcion.trim() === '') {
            return res.status(400).json({ mensaje: 'La descripción del trabajo es obligatoria' });
        }
        if (cantidad === undefined || isNaN(cantidad) || cantidad <= 0) {
            return res.status(400).json({ mensaje: 'La cantidad debe ser un número mayor a cero' });
        }
        if (precio_total === undefined || isNaN(precio_total) || precio_total < 0) {
            return res.status(400).json({ mensaje: 'El precio total debe ser un número válido' });
        }
        const nuevoTrabajo = await trabajoModelo.insertaTrabajo({ 
            cliente_id, 
            descripcion, 
            cantidad, 
            precio_total, 
            estado 
        });
        
        res.status(201).json({ mensaje: 'Trabajo registrado con éxito', trabajo: nuevoTrabajo });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al registrar el trabajo', error: error.message });
    }
};

const editarTrabajo = async (req, res) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;

        if (isNaN(id)) {
            return res.status(400).json({ mensaje: 'El ID proporcionado debe ser un número válido' });
        }

        if (datosActualizados.descripcion && datosActualizados.descripcion.trim() === '') {
            return res.status(400).json({ mensaje: 'La descripción del trabajo no puede quedar vacía' });
        }

        if (datosActualizados.cantidad !== undefined && (isNaN(datosActualizados.cantidad) || datosActualizados.cantidad <= 0)) {
            return res.status(400).json({ mensaje: 'La cantidad modificada debe ser un número mayor a cero' });
        }

        const trabajoExistente = await trabajoModelo.obtTrabajo(id);
        if (!trabajoExistente) {
            return res.status(404).json({ mensaje: 'Trabajo no encontrado o ya inactivo' });
        }

        const trabajoCombinado = { ...trabajoExistente, ...datosActualizados };

        const trabajoEditado = await trabajoModelo.actualizaTrabajo(id, trabajoCombinado);
        res.status(200).json({ mensaje: 'Trabajo actualizado con éxito', trabajo: trabajoEditado });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el trabajo', error: error.message });
    }
};

const borrarTrabajo = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ mensaje: 'El ID proporcionado debe ser un número válido' });
        }

        const trabajoExistente = await trabajoModelo.obtTrabajo(id);
        if (!trabajoExistente) {
            return res.status(404).json({ mensaje: 'El trabajo no existe o ya fue eliminado' });
        }

        await trabajoModelo.eliminaTrabajo(id);
        res.status(200).json({ mensaje: `Trabajo con ID ${id} eliminado lógicamente con éxito` });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el trabajo', error: error.message });
    }
};

module.exports = {
    listarTrabajos,
    obtenerTrabajoId,
    crearTrabajo,
    editarTrabajo,
    borrarTrabajo,
    obtenerTrabajosDeCliente
};