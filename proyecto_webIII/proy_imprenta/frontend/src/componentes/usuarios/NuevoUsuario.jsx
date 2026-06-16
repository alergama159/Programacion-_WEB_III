import { useState } from 'react';
import { registrarUsuarioBD } from '../../servicios/usuarioServicio';

export default function NuevoUsuario({ alGuardar, alCancelar }) {
    const [usuario, setUsuario] = useState({
        nombre_usuario: '',
        password: '',
        rol: 'operador'
    });
    const [seguridad, setSeguridad] = useState({ texto: 'Vacía', clase: 'vacia', porcentaje: 0 });
    const [error, setError] = useState(null);

    const evaluarContraseña = (clave) => {
        if (clave.length === 0) return { texto: 'Vacía', clase: 'vacia', porcentaje: 0 };
        if (clave.length < 6) return { texto: 'Muy Corta', clase: 'debil', porcentaje: 20 };
        
        const tieneMayuscula = /[A-Z]/.test(clave);
        const tieneNumero = /[0-9]/.test(clave);
        const largoSuficiente = clave.length >= 8;

        if (!largoSuficiente) return { texto: 'Débil (Min. 8 carac.)', clase: 'debil', porcentaje: 40 };
        if (!tieneMayuscula || !tieneNumero) return { texto: 'Media (Falta Mayús/Núm)', clase: 'media', porcentaje: 65 };
        
        return { texto: 'Fuerte', clase: 'fuerte', porcentaje: 100 };
    };

    const manejarInput = (e) => {
        const { name, value } = e.target;
        setUsuario({ ...usuario, [name]: value });
        if (name === 'password') setSeguridad(evaluarContraseña(value));
    };

    const enviarFormulario = async (e) => {
        e.preventDefault();
        try {
            await registrarUsuarioBD(usuario);
            alGuardar();
        } catch (err) {
            setError(err.response?.data?.mensaje || 'Error al registrar');
        }
    };

    return (
        <div className="formulario-tarjeta-usuario">
            <h3>Registrar Nuevo Usuario</h3>
            {error && <div className="alerta-error">{error}</div>}
            <form onSubmit={enviarFormulario} className="formulario-grid">
                <div className="campo-grupo span-2">
                    <label>Nombre de Usuario *</label>
                    <input type="text" name="nombre_usuario" onChange={manejarInput} required />
                </div>
                <div className="campo-grupo span-2">
                    <label>Contraseña *</label>
                    <input type="password" name="password" onChange={manejarInput} required />
                    <div className="contenedor-seguridad">
                        <div className="barra-progreso-fondo">
                            <div className={`barra-progreso-lleno ${seguridad.clase}`} style={{ width: `${seguridad.porcentaje}%` }}></div>
                        </div>
                        <small className={`texto-seguridad ${seguridad.clase}`}>Nivel: {seguridad.texto}</small>
                    </div>
                </div>
                <div className="campo-grupo span-2">
                    <label>Rol de Usuario</label>
                    <select name="rol" value={usuario.rol} onChange={manejarInput}>
                        <option value="operador">Operador</option>
                        <option value="administrador">Administrador</option>
                    </select>
                </div>
                <div className="contenedor-botones-form">
                    <button type="button" className="btn-cancelar" onClick={alCancelar}>Cancelar</button>
                    <button type="submit" className="btn-guardar-usuario" disabled={seguridad.porcentaje < 100}>Guardar Cuenta</button>
                </div>
            </form>
        </div>
    );
}