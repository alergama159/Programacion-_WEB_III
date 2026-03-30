function saludito(nombre){
    return new Promise((resolve,reject)=>{
        if(nombre.length>=3){
            resolve(`holas ${nombre}`);
        }else{
            reject("pon bien tu nombre maquinola");
        }
    });
};
function comoestas(nombre){
    return new Promise((resolve,reject)=>{
        if(nombre.length>=3){
            resolve(`como andas ${nombre}?`);
        }else{
            reject("no voy a preguntarte como estas");
        }
    });
};
const nom = "ale";
saludito(nom)
    .then((res)=>{
        console.log(res);
        return comoestas(nom);
    })
    .then((res)=>{
        console.log(res);
    })
    .catch((error)=>{
        console.log(error);
    });