//Java Script 

// 1. Función que cuenta vocales en un texto
function miFuncion(texto) {
    let contador = {
        a: 0,
        e: 0,
        i: 0,
        o: 0,
        u: 0
    };
    
    texto = texto.toLowerCase();
    
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];
        
        if (caracter === 'a') contador.a++;
        else if (caracter === 'e') contador.e++;
        else if (caracter === 'i') contador.i++;
        else if (caracter === 'o') contador.o++;
        else if (caracter === 'u') contador.u++;
    }
    
    return contador;
}

let obj = miFuncion("euforia");
console.log(obj);