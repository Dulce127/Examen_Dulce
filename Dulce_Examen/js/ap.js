let enviar = document.getElementById("enviar");

enviar.addEventListener("click", () => {
    let nombreIM = document.getElementById("nombreIM").value;
    let emailIM = document.getElementById("emailIM").value;
    let edadIM = document.getElementById("edadIM").value;
    let paisIM = document.getElementById("paisIM").value;

    

    if(nombreIM.trim() ==="" && emailIM.trim() ==="" && edadIM.trim() ==="" && paisIM.trim() ===""){
        document.getElementById("resultado").innerHTML = "Imgresa sus datos";
    }else if(nombreIM.trim() ===""){
        document.getElementById("resultado").innerHTML = "Imgresa su nombre";
    }else if(emailIM.trim() ===""){
        document.getElementById("resultado").innerHTML = "Imgresa su email";
    }else if(edadIM.trim() ===""){
        document.getElementById("resultado").innerHTML = "Imgresa su edad";
    }else if(paisIM.trim() ===""){
        document.getElementById("resultado").innerHTML = "Imgrese su pais";
    }else if (nombreIM.trim() !=="" && emailIM.trim() !=="" && edadIM.trim() !=="" && paisIM.trim() !==""){
        document.getElementById("resultado").innerHTML = "Hola " + nombreIM + ", bienvenid@. ";
    }else{
        document.getElementById("resultado").innerHTML = "Error";
    }

    localStorage.setItem("Nombre", nombreIM);
    localStorage.setItem("Email", emailIM);
    localStorage.setItem("Edad", edadIM);
    localStorage.setItem("Pais", paisIM);

    document.getElementById("guardado").innerHTML = "Datos guardados: " + localStorage.getItem("Nombre") + ", " + localStorage.getItem("Email") + ", " + localStorage.getItem("Edad") + ", " + localStorage.getItem("Pais");
})

document.getElementById("guardado").innerHTML = "Datos guardados: " + localStorage.getItem("Nombre") + ", " + localStorage.getItem("Email") + ", " + localStorage.getItem("Edad") + ", " + localStorage.getItem("Pais");


let borrar = document.getElementById("borrar");

borrar.addEventListener("click", () => {
    localStorage.clear();
    document.getElementById("guardado").innerHTML = "Datos borrados";
})

