import axios from 'axios';

// La URL base de tu API de Node.js para las órdenes de trabajo
const API_URL = 'http://localhost:3000/api/trabajos';

// 1. Obtener todos los trabajos (GET)
export const obtenerTrabajosBD = async () => {
    const respuesta = await axios.get(API_URL);
    return respuesta.data;
};

// 2. Obtener un solo trabajo por ID (GET)
export const obtenerTrabajoPorIdBD = async (id) => {
    const respuesta = await axios.get(`${API_URL}/${id}`);
    return respuesta.data;
};

// 3. Insertar un nuevo trabajo (POST)
export const guardarTrabajoBD = async (trabajo) => {
    const respuesta = await axios.post(API_URL, trabajo);
    return respuesta.data;
};

// 4. Actualizar un trabajo existente (PUT)
export const actualizarTrabajoBD = async (id, trabajo) => {
    const respuesta = await axios.put(`${API_URL}/${id}`, trabajo);
    return respuesta.data;
};

// 5. Eliminar un trabajo (DELETE)
export const eliminarTrabajoBD = async (id) => {
    const respuesta = await axios.delete(`${API_URL}/${id}`);
    return respuesta.data;
};
export const obtenerTrabajosPorClienteBD = async (idCliente) => {
    const respuesta = await axios.get(`${API_URL}/cliente/${idCliente}`);
    return respuesta.data; // Retorna la lista de trabajos que envía el controlador
};