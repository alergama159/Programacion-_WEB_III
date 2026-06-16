import axios from 'axios';
const API_URL = 'http://localhost:3000/api/clientes';

// 1. Obtener todos los clientes (GET)
export const obtenerClientesBD = async () => {
    const respuesta = await axios.get(API_URL);
    return respuesta.data; 
};

// 2. Obtener un solo cliente por ID 
export const obtenerClientePorIdBD = async (id) => {
    const respuesta = await axios.get(`${API_URL}/${id}`);
    return respuesta.data;
};

// 3. Insertar un nuevo cliente (POST)
export const guardarClienteBD = async (cliente) => {
    const respuesta = await axios.post(API_URL, cliente);
    return respuesta.data;
};

// 4. Actualizar un cliente existente (PUT)
export const actualizarClienteBD = async (id, cliente) => {
    const respuesta = await axios.put(`${API_URL}/${id}`, cliente);
    return respuesta.data;
};

// 5. Eliminar o dar de baja a un cliente (DELETE)
export const eliminarClienteBD = async (id) => {
    const respuesta = await axios.delete(`${API_URL}/${id}`);
    return respuesta.data;
};