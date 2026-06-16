import { useState } from 'react';
import { loginUsuarioBD } from '../../servicios/usuarioServicio';
import './loginEstilos.css';

export default function Login({ alIniciarSesion }) {
    const [credenciales, setCredenciales] = useState({
        nombre_usuario: '',
        password: ''
    });
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(false);

    const manejarInput = (e) => {
        setCredenciales({
            ...credenciales,
            [e.target.name]: e.target.value
        });
    };

    const manejarLogin = async (e) => {
        e.preventDefault();
        setError(null);
        setCargando(true);

        try {
            // Llama al POST /api/usuario/login de tu backend
            const respuesta = await loginUsuarioBD(credenciales);
            
            // Si el backend responde con éxito, le pasamos los datos del usuario a la App
            alIniciarSesion(respuesta.usuario);
        } catch (err) {
            // Atrapa los errores 401 (Usuario no existe / Contraseña inválida)
            setError(err.response?.data?.mensaje || 'Error al conectar con el servidor.');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="contenedor-login-pantalla">
            <div className="tarjeta-login">
                <div className="login-encabezado">
                    <h2>Sistema Imprenta</h2>
                    <p>Introduce tus credenciales para acceder</p>
                </div>

                {error && <div className="alerta-error-login">{error}</div>}

                <form onSubmit={manejarLogin}>
                    <div className="campo-login">
                        <label>Nombre de Usuario</label>
                        <input 
                            type="text" 
                            name="nombre_usuario" 
                            value={credenciales.nombre_usuario}
                            onChange={manejarInput}
                            placeholder="Ej: alejandro123"
                            autoComplete="off"
                            required 
                        />
                    </div>

                    <div className="campo-login">
                        <label>Contraseña</label>
                        <input 
                            type="password" 
                            name="password" 
                            value={credenciales.password}
                            onChange={manejarInput}
                            placeholder="********"
                            required 
                        />
                    </div>

                    <button type="submit" className="btn-enviar-login" disabled={cargando}>
                        {cargando ? 'Verificando...' : 'Iniciar Sesión'}
                    </button>
                </form>
            </div>
        </div>
    );
}