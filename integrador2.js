function buscarProductos(conError){
    return new Promise((resolve, reject) => {
        setTimeout( () =>{
            if(conError){
              reject("Hubo un error");
            }else{
                resolve([
          { id: 1, pagado: true, monto: 15000 , stock: 5000 },
          { id: 2, pagado: false, monto: 8000 , stock:2000},
          { id: 3, pagado: true, envios: { costo: 2500 }, monto: 12000, stock: 0 },
        ]);
            }
        }    
            , 1000)
    })
};
async function procesarCatalogo(){
    try {
        const esperado = await buscarProductos(false);
        const filtro = esperado.filter((p) => (p.stock ?? 0) > 0);
       const nuevoArray = filtro.map((m) => "Producto " + m.id + ": $" + (m.monto ?? 0));
     const total = filtro.reduce((acc, p) => acc + (p.monto ?? 0) * (p.stock ?? 0), 0);
     console.log("Disponibles:", filtro);
    console.log("Formateados:", nuevoArray);
    console.log("Total stock:", total);
    }catch (error) {
    console.log("Error atrapado:", error);
  }
}
procesarCatalogo();