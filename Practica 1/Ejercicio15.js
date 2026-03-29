// 15. Proporcione un ejemplo para convertir un callback en una promesa. 
function funcionConCallback(valor, callback) {
    setTimeout(() => {
        callback("Resultado: " + valor);
    }, 2000);
}

function convertirAPromesa(valor) {
    return new Promise((resolve) => {
        funcionConCallback(valor, (resultado) => {
            resolve(resultado);
        });
    });
}

convertirAPromesa("Hola").then((res) => {
    console.log(res);
});