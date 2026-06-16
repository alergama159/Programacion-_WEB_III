import axios from 'axios';

const API_URL = 'http://localhost:3000/api/usuario';

// 1. Listar usuarios activos
export const obtenerUsuariosBD = async () => {
    const respuesta = await axios.get(`${API_URL}/`);
    return respuesta.data;
};

// 2. Registrar nuevo usuario
export const registrarUsuarioBD = async (datosUsuario) => {
    const respuesta = await axios.post(`${API_URL}/registro`, datosUsuario);
    return respuesta.data;
};

// 3. Baja lógica
export const eliminarUsuarioBD = async (id) => {
    const respuesta = await axios.put(`${API_URL}/eliminar/${id}`);
    return respuesta.data;
};

// 👇 4. ESTA ES LA FUNCIÓN QUE TE FALTA Y TE PIDE EL ERROR 👇
export const loginUsuarioBD = async (credenciales) => {
    // Apunta al router.post('/login') de tu backend
    const respuesta = await axios.post(`${API_URL}/login`, credenciales);
    return respuesta.data;
};

// 5. Función de Logout (para limpiar logs_acceso al salir)
export const logoutUsuarioBD = async (nombreUsuario) => {
    // Apunta al router.post('/logout') enviando el usuario en el body
    const respuesta = await axios.post(`${API_URL}/logout`, { nombre_usuario: nombreUsuario });
    return respuesta.data;
};