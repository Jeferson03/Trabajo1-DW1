document.getElementById("formCliente").addEventListener("submit", function(e){

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let password = document.getElementById("password").value.trim();
    let edad = document.getElementById("edad").value;

    if(nombre.length < 3){
        alert("El nombre debe tener mínimo 3 caracteres");
        e.preventDefault();
        return;
    }

    if(!correo.includes("@")){
        alert("Correo inválido");
        e.preventDefault();
        return;
    }

    if(password.length < 6){
        alert("La contraseña debe tener mínimo 6 caracteres");
        e.preventDefault();
        return;
    }

    if(edad < 14 || edad > 100){
        alert("Edad fuera de rango");
        e.preventDefault();
        return;
    }

    if(!document.getElementById("terminos").checked){
        alert("Debe aceptar los términos");
        e.preventDefault();
        return;
    }

    alert("Formulario validado correctamente");
});
