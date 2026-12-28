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
app.listen( PORT , ()=>{
    console.log("servido escuchando en puerto : " + PORT)
});
