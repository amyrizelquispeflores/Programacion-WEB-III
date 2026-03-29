// 9.  Crear una promesa que devuelva un mensaje de éxito después de 3 segundos.
function promesa() {
    return new Promise((resolve, reject) => {
        console.log("Iniciado, esperando 3 segundos...");       
        setTimeout(() => {
            resolve("Promesa cumplida después de 3 segundos");
        }, 3000);
    });
}
promesa()
    .then(mensaje => {
        console.log("Éxito:", mensaje);
    })
    .catch(error => {
        console.log("Error:", error);
    });