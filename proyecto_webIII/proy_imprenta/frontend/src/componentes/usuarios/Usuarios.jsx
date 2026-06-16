import { useState, useEffect } from 'react';
import { obtenerUsuariosBD, eliminarUsuarioBD } from '../../servicios/usuarioServicio';
import NuevoUsuario from './NuevoUsuario';
import './usuariosEstilos.css';

export default function Usuarios() {
    // Al inicio de tu componente Usuarios()
const sesion = JSON.parse(localStorage.getItem('usuario_sesion'));

if (!sesion || sesion.rol !== 'administrador') {
    return (
        <div style={{ padding: '40px', textAlign: 'center', color: '#dc2626' }}>
            <h2>Acceso Restringido</h2>
            <p>Solo el rol administrador de la imprenta puede gestionar las cuentas de acceso.</p>
        </div>
    );
}
    const [usuarios, setUsuarios] = useState([]);
    const [vista, setVista] = useState('lista');
    const [notificacion, setNotificacion] = useState(null);

    const cargarUsuarios = async () => {
        try {
            const datos = await obtenerUsuariosBD();
            setUsuarios(datos);
        } catch (err) { console.error("Error al cargar usuarios"); }
    };

    useEffect(() => { cargarUsuarios(); }, []);

    const manejarEliminar = async (id, nombre) => {
        if (window.confirm(`¿Revocar acceso a @${nombre}?`)) {
            await eliminarUsuarioBD(id);
            setNotificacion('Usuario dado de baja');
            cargarUsuarios();
            setTimeout(() => setNotificacion(null), 3000);
        }
    };

    return (
        <div className="contenedor-modulo-usuarios">
            <div className="encabezado-modulo">
                <h2>Seguridad: Control de Usuarios</h2>
                {vista === 'lista' && <button className="btn-primario-usuario" onClick={() => setVista('nuevo')}>+ Nuevo Usuario</button>}
            </div>

            {notificacion && <div className="alerta-exito">{notificacion}</div>}

            {vista === 'nuevo' ? (
                <NuevoUsuario alGuardar={() => { setVista('lista'); cargarUsuarios(); }} alCancelar={() => setVista('lista')} />
            ) : (
                <div className="tabla-contenedor">
                    <table className="tabla-sistema">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre de Usuario</th>
                                <th>Rol</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usuarios.map(u => (
                                <tr key={u.id}>
                                    <td>#{u.id}</td>
                                    <td className="texto-negrita">@{u.nombre_usuario}</td>
                                    <td><span className={`badge-rol ${u.rol}`}>{u.rol}</span></td>
                                    <td>
                                        <button className="btn-accion btn-eliminar" onClick={() => manejarEliminar(u.id, u.nombre_usuario)}>Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}