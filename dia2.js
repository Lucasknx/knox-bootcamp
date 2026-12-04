// 1) Conversión: de "var + function + concatenación con +" a moderno
// Estilo viejo:
// var mensajeViejo = function(nombre) { return "Hola " + nombre + "!"; };
const mensajemoderno = (nombre) => `Hola ${nombre}!`;
console.log( "1:",mensajemoderno("Lucas"));

