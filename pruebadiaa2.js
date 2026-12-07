const producto = {
  titulo: "Zapatilla Running",
  precio: 85000,
  vendedor: { direccion: { ciudad: "Jujuy" } }
};

const { titulo, precio } = producto;
const ciudad = producto.vendedor?.direccion?.ciudad ?? "Sin ciudad";
const productoConEnvio = { ...producto, envioGratis: true };

console.log(`${titulo} — $${precio} (${ciudad}) | Envío gratis: ${productoConEnvio.envioGratis}`);


const usuario = { nombre: "Lucas", rol: "dev" };
const tags = ["js", "node", "sql"];

const { nombre, rol } = usuario;
const [primerTag] = tags;

const masTags = [...tags, "git"];
const perfil = { ...usuario, activo: true };

console.log(`Usuario: ${nombre} ${rol} | Primer tag: ${primerTag}`);
console.log("masTags:", masTags);
console.log("perfil:", perfil);

const formatearProducto = (producto) => {
  const { titulo = "Producto sin nombre", precio = 0, vendedor } = producto ?? {};
  const ciudad = vendedor?.direccion?.ciudad ?? "Sin ciudad";
  return `${titulo} — $${precio} (${ciudad})`;
};

console.log(
  formatearProducto({
    titulo: "Zapatilla Nike",
    precio: 120000,
    vendedor: { direccion: { ciudad: "Córdoba" } },
  })
);
console.log(formatearProducto({ titulo: "Remera básica" }));