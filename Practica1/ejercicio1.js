function miFuncion(texto) {
  const vocales = { a: 0, e: 0, i: 0, o: 0, u: 0 };
  let char='';
  for (let i=0 ; i<texto.length ;i++) {
    char = texto[i].toLowerCase();
    if (char=='a') {
      vocales.a++;
    }
    else if (char=='e') {
      vocales.e++;
    }
    else if (char=='i') {
      vocales.i++;
    }
    else if (char=='o') {
      vocales.o++;
    }
    else if (char=='u') {
      vocales.u++;
    }
  }
  return vocales;
}
let obj = miFuncion("euforia");
console.log(obj); // { a: 1, e: 1, i: 1, o: 1, u: 1 }