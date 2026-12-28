import express from "express";
const app = express();
const PORT = 3000;
app.use(express.json());

let productos = [
    {
        id:1,nombre:"mouse",precio:1500
    },{
        id:2,nombre:"teclado",precio:2800
    }
];
app.get("/", (req, res) => {
  res.json({ ok: true, servicio: "api-productos" });
});
app.get("/productos", (req,res)=>
    {res.json(productos);}
)
app.post("/productos", (req, res) => {
  const { nombre, precio } = req.body ?? {};
  if (!nombre || typeof precio !== "number") {
    return res.status(400).json({
      error: "Debes enviar nombre (texto) y precio (numero)",
    });
  }
  const nuevoProducto = {
    id: Date.now(),
    nombre: String(nombre).trim(),
    precio,
  };
  productos.push(nuevoProducto);
  res.status(201).json(nuevoProducto);
});
app.get("/productos/:id",(req,res)=>{
    const id = Number(req.params.id);
    if (Number.isNaN(id)){
        return res.status(400).json({error:"debe ser un numero"});
    }
    const producto = productos.find((p)=> p.id === id);
     if (!producto) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }
    res.json(producto);
});


app.delete("/productos/:id",(req,res)=>{
     const id = Number(req.params.id);
    if (Number.isNaN(id)){
        return res.status(400).json({error:"debe ser un numero"});
    }
    const indice = productos.findIndex((p)=> p.id === id);
    if (indice == -1){
         return res.status(404).json({ error: "Producto  no encontrado " })
    }
    const [ProductoEliminado] = productos.splice(indice , 1);

  res.status(200).json({
    mensaje: "Producto eliminado correctamente",
    Producto: ProductoEliminado,
  });
});
app.put("/productos/:id", (req,res)=>{
    const id = Number(req.params.id);
    if (Number.isNaN(id)){
        return res.status(400).json({error:"debe ser un numero"});
    }
    const indice = productos.findIndex((p)=> p.id === id);
    if (indice == -1){
         return res.status(404).json({ error: "Producto  no encontrado " })
    }
const { nombre ,  precio } = req.body;

  if (!nombre|| typeof nombre !== "string" || nombre.trim() === "") {
    return res.status(400).json({ error: "El nombre es obligatorio" });
  }
  
  if (typeof precio !== "number" || Number.isNaN(precio) || precio <= 0) {
    return res.status(400).json({ error: "Los precios deben ser mayor a 0" });
  }
 productos[indice].nombre = nombre.trim();
  productos[indice].precio = precio;

  res.status(200).json({
    mensaje: "Actualizacion correcta",
    producto: productos[indice],
  });
});












app.listen( PORT , ()=>{
    console.log("servido escuchando en puerto : " + PORT)
});

