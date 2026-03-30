const personas = [
    { nombre: "Maria", edad: 25 },
    { nombre: "Carlos", edad: 17 },
    { nombre: "Ana", edad: 30 }
];
function elmay(persona){
    console.log(`el/la mayor es ${persona.nombre}, con ${persona.edad}`);
};
function buscarMayCall(lista,callback) {
    let may=lista[0];
    setTimeout(() => {
            for (let i = 0; i < lista.length; i++) {
                if (lista[i].edad>may.edad) {
                    may=lista[i];
                }
            }
            return callback(may);
        }, 1000);
};
buscarMayCall(personas,elmay);

function buscarmaypro(lista) {
    return new Promise((resolve,reject)=>{
        let may=lista[0];
        setTimeout(() => {
            for (let i = 0; i < lista.length; i++) {
                if (lista[i].edad>may.edad) {
                    may=lista[i];
                };
            };
            if(may==null){
                reject("hay un error");
            }else{
                resolve(`el/la mayor es ${may.nombre}, con ${may.edad}`)
            };
        }, 1000);
    });
};
buscarmaypro(personas)
    .then((res)=>{console.log(res)})
    .catch((error)=>{console.error(error)});