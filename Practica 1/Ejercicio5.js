// 5. Función que verifica si una palabra es palíndromo
function miFuncion(palabra) {
    palabra = palabra.toLowerCase();
    let longitud = palabra.length;
    for (let i = 0; i < longitud / 2; i++) {
        if (palabra[i] !== palabra[longitud - 1 - i]) {
            return false; 
        }
    }
    
    return true; 
}
let band1 = miFuncion(`oruro`) 
console.log(band1)
let band2 = miFuncion(`hola`) 
console.log(band2)