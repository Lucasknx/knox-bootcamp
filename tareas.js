import { readFile, writeFile } from "node:fs/promises";

const RUTA = "./tareas.json";

async function leerTareas() {
  try {
    const contenido = await readFile(RUTA, "utf8");
    return JSON.parse(contenido);
  } catch {
    return [];
  }
}

async function guardarTareas(tareas) {
  await writeFile(RUTA, JSON.stringify(tareas, null, 2));
}

async function agregarTarea(texto) {
  const tareas = await leerTareas();
  const nueva = {
    id: Date.now(),
    texto: texto,
    hecha: false,
  };
  const actualizadas = [...tareas, nueva];
  await guardarTareas(actualizadas);
  console.log("Tarea agregada:", nueva);
}

async function listarTareas() {
  const tareas = await leerTareas();
  if (tareas.length === 0) {
    console.log("No hay tareas");
    return;
  }
  tareas.forEach((tarea) => {
    const estado = tarea.hecha ? "[x]" : "[ ]";
    console.log(estado + " (" + tarea.id + ") " + tarea.texto);
  });
}

async function completarTarea(id) {
  const tareas = await leerTareas();
  const actualizadas = tareas.map((tarea) => {
    if (tarea.id === Number(id)) {
      return { ...tarea, hecha: true };
    }
    return tarea;
  });
  await guardarTareas(actualizadas);
  console.log("Tarea completada:", Number(id));
}


async function eliminarTarea(id){
 const tareas =await leerTareas();
  const actualizadas = tareas.filter((tarea) => tarea.id !== Number(id));
 await guardarTareas(actualizadas);

}
const [, , comando, argumento] = process.argv;

if (comando === "listar") {
  await listarTareas();
} if (comando === "agregar") {
  await agregarTarea(argumento);
}  if (comando === "completar") {
  await completarTarea(argumento);
} if (comando === "borrar") {
  await eliminarTarea(argumento);
}