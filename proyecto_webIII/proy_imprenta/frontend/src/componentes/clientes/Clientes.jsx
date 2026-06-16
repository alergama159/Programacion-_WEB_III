import { useState, useEffect } from 'react';
import { obtenerClientesBD, eliminarClienteBD } from '../../servicios/clienteServicio';
import NuevoCliente from './NuevoCliente';
import EditarCliente from './EditarCliente';
import BotonReporteCliente from './BotonReporteCliente';
import './clienteEstilos.css';

export default function Clientes() {
    const [clientes, setClientes] = useState([]);
    const [error, setError] = useState(null);
    const [mensajeExito, setMensajeExito] = useState(null);
    
    // Control de vistas: 'lista' | 'nuevo' | 'editar'
    const [vista, setVista] = useState('lista');
    // Almacena temporalmente el ID del cliente al que se le hace clic para editar
    const [idSeleccionado, setIdSeleccionado] = useState(null);

    const cargarClientes = async () => {
        try {
            const datos = await obtenerClientesBD();
            setClientes(datos);
            setError(null);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        cargarClientes();
    }, []);

    // Maneja la acción cuando se guarda un registro nuevo con éxito
    const manejarClienteGuardado = () => {
        setMensajeExito('¡Cliente registrado con éxito!');
        finalizarAccion();
    };

    // Maneja la acción cuando se edita un registro con éxito
    const manejarClienteActualizado = () => {
        setMensajeExito('¡Datos del cliente actualizados con éxito!');
        finalizarAccion();
    };

    // Limpia estados de navegación y refresca la tabla de MySQL
    const finalizarAccion = () => {
        cargarClientes();
        setVista('lista');
        setIdSeleccionado(null);
        setTimeout(() => setMensajeExito(null), 4000);
    };

    //FUNCIÓN PARA ELIMINAR CLIENTE
    const manejarEliminar = async (id, nombre) => {
        const confirmar = window.confirm(`¿Estás completamente seguro de eliminar al cliente "${nombre}"?`);
        
        if (confirmar) {
            try {
                await eliminarClienteBD(id); // Llama al DELETE de Axios
                setMensajeExito('Cliente eliminado del sistema.');
                cargarClientes(); // Recarga la tabla de inmediato
                setTimeout(() => setMensajeExito(null), 4000);
            } catch (err) {
                setError(err.response?.data?.mensaje || 'No se pudo eliminar al cliente.');
            }
        }
    };

    return (
        <div className="contenedor-modulo">
            <div className="encabezado-modulo">
                <h2>Gestión de Clientes - Imprenta</h2>
                {vista === 'lista' && (
                    <button className="btn-primario" onClick={() => setVista('nuevo')}>
                        Nuevo Cliente
                    </button>
                )}
            </div>

            {error && <div className="alerta-error">{error}</div>}
            {mensajeExito && <div className="alerta-exito">{mensajeExito}</div>}

            {/* Enrutador visual interno */}
            {vista === 'nuevo' ? (
                <NuevoCliente 
                    alGuardar={manejarClienteGuardado} 
                    alCancelar={() => setVista('lista')} 
                />
            ) : vista === 'editar' ? (
                <EditarCliente 
                    idCliente={idSeleccionado}
                    alGuardar={manejarClienteActualizado}
                    alCancelar={finalizarAccion}
                />
            ) : (
                <div className="tabla-contenedor">
                    <table className="tabla-sistema">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre / Razón Social</th>
                                <th>NIT / CI</th>
                                <th>Teléfono</th>
                                <th>Correo Electrónico</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clientes.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="tabla-vacia">
                                        No hay clientes registrados en el sistema.
                                    </td>
                                </tr>
                            ) : (
                                clientes.map((cliente) => (
                                    <tr key={cliente.id}>
                                        <td>{cliente.id}</td>
                                        <td className="texto-negrita">{cliente.nombre}</td>
                                        <td><code className="codigo-resaltado">{cliente.nit_ci}</code></td>
                                        <td>{cliente.telefono || '---'}</td>
                                        <td>{cliente.correo || '---'}</td>
                                        <td className="celda-acciones">
                                            {/* Botón de Editar */}
                                            <button 
                                                className="btn-accion btn-editar" 
                                                onClick={() => {
                                                    setIdSeleccionado(cliente.id);
                                                    setVista('editar');
                                                }}
                                                title="Editar Cliente"
                                            >
                                                Editar
                                            </button>
                                            {/* Botón de Eliminar */}
                                            <button 
                                                className="btn-accion btn-eliminar" 
                                                onClick={() => manejarEliminar(cliente.id, cliente.nombre)}
                                                title="Eliminar Cliente"
                                            >
                                                Eliminar
                                            </button>
                                            <BotonReporteCliente cliente={cliente} />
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