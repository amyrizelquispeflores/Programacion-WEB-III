//Callback y Promesas en JS 

// 8. Realizar un código para ejecutar una función callback después 2 segundos. 
function ejecutarC(callback) {
    console.log("Esperando 2 segundos...");   
    setTimeout(() => {
        callback("Callback ejecutado después de 2 segundos");
    }, 2000);
}
function miCallback(mensaje) {
    console.log("Resultado:", mensaje);
}
ejecutarC(miCallback);