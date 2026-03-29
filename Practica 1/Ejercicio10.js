// 10.  ¿Cuando es conveniente utilizar un callback, y cuando es necesario utilizar una 
//promesa?

function explicacion() {
    console.log("Usar CALLBACK cuando:");
    console.log("-Operaciones simples y únicas");
    console.log("-Eventos del DOM (clicks, mouseover)");
    console.log("-Funciones de orden superior (map, filter, forEach)");
    console.log("-Cuando no necesitas manejar errores complejos");
    console.log("");
    console.log("Usar PROMESA cuando:");
    console.log("-Operaciones asíncronas (peticiones HTTP, temporizadores)");
    console.log("-Necesitas encadenar múltiples operaciones");
    console.log("-Requieres manejo estructurado de errores");
    console.log("-Quieres evitar el 'callback hell'");
    console.log("-Necesitas ejecutar operaciones en paralelo.");
}

explicacion();