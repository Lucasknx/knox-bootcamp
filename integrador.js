const zapatillas = [
  { id: 1, modelo: "Runner X", precio: 90000, stock: 5 },
  { id: 2, modelo: "Classic Court", precio: 65000, stock: 0 },
  { id: 3, modelo: "Skate Pro", precio: 110000, stock: 2 },
  { id: 4, modelo: "Urban Low", precio: 48000, stock: 8 },
];

const conStock = zapatillas.filter((zapatilla) => zapatilla.stock > 0);
const etiquetas = conStock.map((zapatilla)=>({
   modelo :zapatilla.modelo ,
   precioConRecargo : Math.round(zapatilla.precio * 1.15) ,
}));
const totalStock = zapatillas.reduce((acum , zapatilla) => acum + zapatilla.stock , 0);
 const cero = zapatillas.find((zapatilla) => zapatilla.stock === 0);
console.log ("con stock ",conStock)
console.log ("etiquetas ",etiquetas)
console.log ("total stock" ,totalStock)
console.log ("zapatillas sin stock ",cero)