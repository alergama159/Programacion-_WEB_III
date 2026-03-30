function miFuncion(cadena) {
    let cadena_inv = "";
    for (let i = cadena.length - 1; i >= 0; i--) {
        cadena_inv += cadena[i];
    }
    if(cadena==cadena_inv){
        return true;
    }
    return false;
}
let band=miFuncion("oruro")
console.log(band); // true
let band1=miFuncion("hola")
console.log(band1); // false