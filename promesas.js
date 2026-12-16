import { TIMEOUT } from "node:dns"

function prueba(saludo,debeFallar){
    return new Promise ((resolve, reject) => { 
        setTimeout(()=>{
            if (debeFallar){
                reject("Error");
            } else{
                resolve (saludo);
            }

        },2000);
     });
}prueba("Hola Lucas", false)
  .then((resultado) => {
    console.log("Resolvio:", resultado);
  })
  .catch((error) => {
    console.log("Rechazo:", error);
  });

prueba("Hola Lucas", true)
  .then((resultado) => {
    console.log("Resolvio:", resultado);
  })
  .catch((error) => {
    console.log("Rechazo:", error);
  });



  async function probar(){
    try{
        const llamada = await prueba("Hola todo ok",false );
    console.log("exito", llamada);
    const fallo = await prueba("hola todo no esta ok", true);
    console.log("falloss",fallo);
  }
catch (error) {
    console.log("Error atrapado en catch:", error);
  }
  }
  probar();
  async function  miflujoencadenado(){
    try{
      const paso1 =await prueba("paso uno listo", false);
      console.log(paso1);
      const paso2 = await prueba(paso1+" acabo de encadenar esto", false);
      console.log(paso2);
    }
    catch (error) {
    console.log("Fallo en cadena:", error);
  }
  }

miflujoencadenado();