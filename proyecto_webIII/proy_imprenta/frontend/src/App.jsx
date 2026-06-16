import { useState } from 'react';
import Sidebar from './componentes/navegacion/Sidebar';
import Login from './componentes/usuarios/Login';
import Trabajos from './componentes/trabajos/Trabajos';
import Clientes from './componentes/clientes/Clientes';
import Usuarios from './componentes/usuarios/Usuarios';
import { logoutUsuarioBD } from './servicios/usuarioServicio';
import Estadisticas from './componentes/estadisticas/Estadisticas';
import './App.css'; 

export default function App() {
    const [usuarioLogueado, setUsuarioLogueado] = useState(() => {
        const guardado = localStorage.getItem('usuario_sesion');
        return guardado ? JSON.parse(guardado) : null;
    });
    const [pestana, setPestana] = useState('trabajos');

    // Manejadores de sesión
    const manejarInicioSesion = (datosUsuario) => {
        setUsuarioLogueado(datosUsuario);
        localStorage.setItem('usuario_sesion', JSON.stringify(datosUsuario));
    };

    const manejarCerrarSesion = async () => {
        try {
            if (usuarioLogueado?.nombre_usuario) {
                await logoutUsuarioBD(usuarioLogueado.nombre_usuario);
            }
        } catch (err) {
            console.error("Error al registrar log de salida:", err);
        } finally {
            setUsuarioLogueado(null);
            localStorage.removeItem('usuario_sesion');
        }
    };

    //muestra el Login
    if (!usuarioLogueado) {
        return <Login alIniciarSesion={manejarInicioSesion} />;
    }

    // Evaluamos el rol 
    const esAdmin = usuarioLogueado?.rol?.toLowerCase().trim() === 'administrador';

    return (
        <div className="sistema-layout">
            <Sidebar 
                pestana={pestana} 
                setPestana={setPestana} 
                rol={usuarioLogueado.rol} 
            />

            {/*CONTENEDOR PRINCIPAL DERECHO */}
            <div className="contenido-derecha">
                <header className="barra-superior">
                    <div className="info-usuario">
                        Bienvenido, <strong>@{usuarioLogueado.nombre_usuario}</strong> ({usuarioLogueado.rol})
                    </div>
                    <button className="btn-logout-header" onClick={manejarCerrarSesion}>
                        Salir
                    </button>
                </header>

                <main className="area-trabajo">
    {pestana === 'trabajos' && <Trabajos />}
    {pestana === 'clientes' && <Clientes />}
    
    {/* Filtro para Usuarios */}
    {pestana === 'usuarios' && (
        esAdmin ? <Usuarios /> : <div className="acceso-denegado">No tienes permisos como operador.</div>
    )}

    {/* 🎯 LA PIEZA QUE FALTABA: Filtro para Estadísticas */}
    {pestana === 'estadisticas' && (
        esAdmin ? <Estadisticas /> : <div className="acceso-denegado">No tienes permisos para ver las finanzas.</div>
    )}
</main>
            </div>
        </div>
    );
}