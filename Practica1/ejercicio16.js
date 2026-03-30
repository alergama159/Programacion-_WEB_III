const empleados = [
    { id: 1, nombre: "Maria", cargo: "Inspectora" },
    { id: 2, nombre: "Carlos", cargo: "Técnico" }
];

function obtenerEmpleado(id,lista) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let empleado = lista[0];
            for(let i=0;i<lista.length;i++){
                if (empleado.id==lista[i].id) {
                    resolve(empleado);
                } else {
                    reject(`No se encontró al empleado con ID: ${id}`);
                };
            };
        }, 1500);
    });
}
obtenerEmpleado(1,empleados)
    .then((res) => {
        console.log("Empleado encontrado:", res.nombre);
    })
    .catch((error) => {
        console.error(error);
    });
async function ejecutarBus(id,lista) {
    try{
        const res=await obtenerEmpleado(id,lista);
        console.log("Empleado encontrado:", res.nombre);
    }catch(err){
        console.error(err);
    };
};
ejecutarBus(1,empleados);