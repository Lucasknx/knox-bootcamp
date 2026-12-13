a="hola mundo";
console.log(a)
//const precios = [4000, 15000, 9000, 32000];
//const mayoresADiezMil = precios.filter((precio) => precio > 10000);
//console.log(mayoresADiezMil); // [15000, 32000]

const precioszapas =[2000, 110000 , 20 ,4000];
const mayoresdosmil = precioszapas.filter((preciozapas) => preciozapas > 2000);
//console.log('Las mayores a dos mil son :' +  mayoresdosmil)


const preciosBase = [1000, 2500, 5000];
const conRecargo = preciosBase.map((precio) => precio + 500);
//console.log(conRecargo); // [1500, 3000, 5500]
  
const suma = precioszapas.map((zapas) => zapas + 1500);
//console.log(suma);
//const precios = [1000, 2000, 3000];
//const total = precios.reduce((acumulador, precio) => acumulador + precio, 0);
//console.log(`Total: $${total}`); // Total: $6000

const totalzapas = precioszapas.reduce((acum,prec) => acum  + prec , 0)
console.log('Total zaps :' + totalzapas);

const precios = [1500, 25000, 40000, 1200];
const primerCaro = precios.find((precio) => precio > 20000);
console.log(`Primer precio mayor a 20000: $${primerCaro}`); // 25000

const caro = precioszapas.find( (precioss)=> precioss > 5000);
console.log ('caras : ' + caro);




const publicaciones = [
  { id: 1, modelo: "Air Runner", precio: 95000, stock: 4 },
  { id: 2, modelo: "Court Classic", precio: 68000, stock: 0 },
  { id: 3, modelo: "Trail Pro", precio: 125000, stock: 2 },
  { id: 4, modelo: "Slip Basic", precio: 42000, stock: 7 },
];

// 1. Filtrar solo las que tienen stock disponible
const disponibles = publicaciones.filter((item) => item.stock > 0);

// 2. Mapear las disponibles agregando un 10% de recargo en cuotas (redondeado)
const conCuotas = disponibles.map((item) => ({
  modelo: item.modelo,
  precioLista: item.precio,
  precioCuotas: Math.round(item.precio * 1.1),
}));

// 3. Reducir las disponibles para saber el valor total de inventario disponible
const valorInventario = disponibles.reduce(
  (acum, item) => acum + item.precio * item.stock,
  0
);

// 4. Encontrar la primera publicación sin stock
const sinStock = publicaciones.find((item) => item.stock === 0);

console.log("Disponibles:", disponibles);
console.log("Con cuotas:", conCuotas);
console.log("Valor inventario disponible: " + valorInventario);
console.log("Primera sin stock:", sinStock);