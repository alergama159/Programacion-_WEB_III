import axios from 'axios';

const API_URL = 'http://localhost:3000/api/estadisticas'; // Ajusta tu puerto si es necesario

export const obtenerDatosDashboard = async () => {
    const respuesta = await axios.get(`${API_URL}/dashboard`);
    return respuesta.data; // Devuelve { resumen, porEstado, topClientes }
};