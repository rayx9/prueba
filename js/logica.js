const nombre_usuario = document.getElementById("nombre-usuario");
const descripcion_usuario = document.getElementById("descrpcion-usuario");
const foto_perfil = document.getElementById("foto-perfil");
const tarjeta_perfil = document.getElementById("tarjeta-perfil");


document.getElementById("boton1").onclick = cambiarDatos

function cambiarDatos(){
    nombre_usuario.innerHTML = "Alejandro";
    descripcion_usuario.innerHTML = "1 ASIR";
    console.log("Datos del perfil actualizados.");
}



document.getElementById("boton2").onclick = cambiarImagen

function cambiarImagen(){
    if (foto_perfil.src.includes("images/foto-perfil.jpg")){
        foto_perfil.src = "images/foto-perfil2.jpg";
    } else {
        foto_perfil.src = "images/foto-perfil.jpg";
    }
    console.log("Imagen de perfil actualizada.");
}


document.getElementById("boton3").onclick = cambiarTema

    function cambiarTema(){
        nombre_usuario.style.color = "#c3c4e1";
        tarjeta_perfil.style.backgroundColor = "#546088";

    alert("Tema cambiado a modo oscuro.");

}

document.getElementById("boton4").onclick = cambiarTodo

function cambiarTodo(){
    cambiarDatos();
    cambiarImagen();
    cambiarTema();
    console.log("Todos los cambios aplicados.");
}






