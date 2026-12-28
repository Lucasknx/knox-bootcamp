export function formatearPrecio(monto) {
  return "$" + (monto ?? 0);
}
export function multi(cantidad){
    const precio = 20;
    return "$" + (precio )* (cantidad ?? 0);
    let montoFinal = precio - 10;
    return "este es " +  montoFinal
}

export function por(precio){
    let montoFinal = (precio ?? 0)- 10;
    return "este es " +  montoFinal
}