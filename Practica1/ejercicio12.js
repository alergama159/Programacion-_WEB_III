const personas = [
    {
        nombre: "Juan",
        edad: 20
    },
        {
        nombre: "Maria",
        edad: 22
    },
        {
        nombre: "Carlos",
        edad: 25
    }
];
function busqueda1 (nom, personas, callback1, callback2){
    setTimeout(() => {
        let flag=false;
        for (let i = 0; i < personas.length; i++) {
            const nombre = personas[i].nombre;
            if (nombre == nom) {
                flag=true;
            }
        }
        if(flag){
            callback1();
        }else{
            callback2();
        };
    }, 2000); 
};
function funcionExito() {
    console.log("Se encontro a la persona");
};
function funcionNoExito() {
    console.log("No se encontro a la persona")
};
//busqueda1("Juan", personas, funcionExito, funcionNoExito);
function busqueda(nom,personas){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
        let flag=false;
        for (let i = 0; i < personas.length; i++) {
            const nombre = personas[i].nombre;
            if (nombre == nom) {
                flag=true;
            }
        }
        if(flag){
            resolve("se encontro a la persona");
        }else{
            reject("no se encontro a la persona");
        };
    }, 2000); 
    });
}
async function esta(nom,personas) {
    try{
        const res = await busqueda(nom,personas);
        console.log(res);
    }
    catch(error){
        console.error(error);
    }
    finally{
        console.log("terminó la busqueda");
    }
}
esta("Juan",personas);