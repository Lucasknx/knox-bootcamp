import { formatearPrecio, por } from "./formato.js" ;
 import { multi } from "./formato.js";
console.log(formatearPrecio(15000));
console.log(formatearPrecio(undefined));
console.log(formatearPrecio(0));
 console.log(multi(2));
 console.log(multi(undefined));
 console.log(multi(0));
 console.log(por(0))