import { useState, useEffect } from 'react';
import { obtenerTrabajosBD, eliminarTrabajoBD } from '../../servicios/trabajoServicio';
import NuevoTrabajo from './NuevoTrabajo';
import EditarTrabajo from './EditarTrabajo';
import './trabajosEstilos.css';

export default function Trabajos() {
    const [trabajos, setTrabajos] = useState([]);
    const [error, setError] = useState(null);
    const [mensajeExito, setMensajeExito] = useState(null);
    
    const [vista, setVista] = useState('lista');
    const [idSeleccionado, setIdSeleccionado] = useState(null);

    const manejarTrabajoActualizado = () => {
    setMensajeExito('¡Orden de trabajo actualizada!');
    cargarTrabajos();
    setVista('lista');
    setIdSeleccionado(null);
    setTimeout(() => setMensajeExito(null), 4000);
    };

    const cargarTrabajos = async () => {
        try {
            const datos = await obtenerTrabajosBD();
            setTrabajos(datos);
            setError(null);
        } catch (err) {
            setError('No se pudieron recuperar las órdenes de trabajo.');
        }
    };

    useEffect(() => {
        cargarTrabajos();
    }, []);

    const manejarTrabajoGuardado = () => {
        setMensajeExito('¡Orden de trabajo creada con éxito!');
        cargarTrabajos();
        setVista('lista');
        setTimeout(() => setMensajeExito(null), 4000);
    };

    const manejarEliminar = async (id) => {
        if (window.confirm(`¿Seguro que deseas eliminar la orden N° ${id}?`)) {
            try {
                await eliminarTrabajoBD(id);
                setMensajeExito('Orden de trabajo eliminada.');
                cargarTrabajos();
                setTimeout(() => setMensajeExito(null), 4000);
            } catch (err) {
                setError('No se pudo eliminar el trabajo.');
            }
        }
    };

    // Función auxiliar para pintar las etiquetas de estado según el proceso de impresión
    const obtenerClaseEstado = (estado) => {
    if (estado === 'Pendiente') return 'badge-pendiente';
    if (estado === 'En Diseno') return 'badge-proceso';    // Usa el color azul de proceso para diseño
    if (estado === 'Imprimiendo') return 'badge-proceso'; // O puedes crear clases nuevas en tu CSS
    return 'badge-finalizado'; // Para 'Entregado'
};

    return (
        <div className="contenedor-modulo-trabajos">
            <div className="encabezado-modulo">
                <h2>Control de Órdenes de Trabajo</h2>
                {vista === 'lista' && (
                    <button className="btn-primario-trabajo" onClick={() => setVista('nuevo')}>
                        Nueva Orden
                    </button>
                )}
            </div>

            {error && <div className="alerta-error">{error}</div>}
            {mensajeExito && <div className="alerta-exito">{mensajeExito}</div>}

            {vista === 'nuevo' ? (
                <NuevoTrabajo 
                    alGuardar={manejarTrabajoGuardado} 
                    alCancelar={() => setVista('lista')} 
                />
            ) : vista === 'editar' ? (
                <EditarTrabajo 
                    idTrabajo={idSeleccionado}
                    alGuardar={manejarTrabajoActualizado}
                    alCancelar={() => {
                        setVista('lista');
                        setIdSeleccionado(null);
                    }}
                />
                
            ) : (
                <div className="tabla-contenedor">
                    <table className="tabla-sistema">
                        <thead>
                            <tr>
                                <th>N° Orden</th>
                                <th>ID Cliente</th>
                                <th>Descripción del Pedido</th>
                                <th>Cantidad</th>
                                <th>Precio Total</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {trabajos.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="tabla-vacia">
                                        No hay órdenes de trabajo registradas.
                                    </td>
                                </tr>
                            ) : (
                                trabajos.map((trabajo) => (
                                    <tr key={trabajo.id}>
                                        <td><strong>#{trabajo.id}</strong></td>
                                        <td>{trabajo.cliente_nombre || `ID: ${trabajo.cliente_id}`}</td>
                                        <td className="descripcion-celda">{trabajo.descripcion}</td>
                                        <td>{trabajo.cantidad} unidades</td>
                                        <td className="precio-resaltado">{trabajo.precio_total} Bs.</td>
                                        <td>
                                            <span className={`badge-estado ${obtenerClaseEstado(trabajo.estado)}`}>
                                                {trabajo.estado || 'Sin Estado'}
                                            </span>
                                        </td>
                                        <td className="celda-acciones">
                                            <button 
                                                className="btn-accion btn-editar" 
                                                onClick={() => {
                                                    setIdSeleccionado(trabajo.id);
                                                    setVista('editar');
                                                }}
                                                title="Editar Orden">
                                                Editar
                                            </button>
                                            <button 
                                                className="btn-accion btn-eliminar" 
                                                onClick={() => manejarEliminar(trabajo.id)} 
                                                title="Eliminar Orden">
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}