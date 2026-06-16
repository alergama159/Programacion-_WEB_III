import { useState } from 'react';
import { guardarClienteBD } from '../../servicios/clienteServicio';
import './clienteEstilos.css';

export default function NuevoCliente({ alGuardar, alCancelar }) {
    const [cliente, setCliente] = useState({
        nombre: '',
        nit_ci: '',
        telefono: '',
        correo: ''
    });
    const [error, setError] = useState(null);

    // Función única para leer dinámicamente cualquier input
    const manejarInput = (e) => {
        setCliente({
            ...cliente,
            [e.target.name]: e.target.value
        });
    };

    const enviarFormulario = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            await guardarClienteBD(cliente);
            alGuardar(); // Avisa al componente padre que el cliente fue creado con éxito
        } catch (err) {
            setError(err.message); // Captura errores como NIT duplicado o campos vacíos
        }
    };

    return (
        <div className="formulario-tarjeta">
            <h3>Registrar Nuevo Cliente</h3>
            
            {error && <div className="alerta-error">{error}</div>}

            <form onSubmit={enviarFormulario} className="formulario-grid">
                <div className="campo-grupo">
                    <label>Nombre / Razón Social *</label>
                    <input 
                        type="text" 
                        name="nombre"
                        value={cliente.nombre} 
                        onChange={manejarInput} 
                        placeholder="Ej: Imprenta El Norte"
                        required 
                    />
                </div>

                <div className="campo-grupo">
                    <label>NIT o CI *</label>
                    <input 
                        type="text" 
                        name="nit_ci"
                        value={cliente.nit_ci} 
                        onChange={manejarInput} 
                        placeholder="Ej: 87654321"
                        required 
                    />
                </div>

                <div className="campo-grupo">
                    <label>Teléfono / Celular</label>
                    <input 
                        type="text" 
                        name="telefono"
                        value={cliente.telefono} 
                        onChange={manejarInput} 
                        placeholder="Ej: 71524361" 
                    />
                </div>

                <div className="campo-grupo">
                    <label>Correo Electrónico</label>
                    <input 
                        type="email" 
                        name="correo"
                        value={cliente.correo} 
                        onChange={manejarInput} 
                        placeholder="Ej: cliente@correo.com" 
                    />
                </div>

                <div className="contenedor-botones-form">
                    <button type="button" className="btn-cancelar" onClick={alCancelar}>
                        Cancelar
                    </button>
                    <button type="submit" className="btn-guardar">
                        Guardar Cliente
                    </button>
                </div>
            </form>
        </div>
    );
}