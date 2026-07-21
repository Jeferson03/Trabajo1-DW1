const formulario = document.getElementById("formCliente");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value;
    const edad = Number(document.getElementById("edad").value);

    const terminos = document.getElementById("terminos").checked;

    const sexo = document.querySelector('input[name="sexo"]:checked');

    const nombreRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{3,50}$/;

    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

    if (!nombreRegex.test(nombre)) {

        alert("Ingrese un nombre válido.");

        return;

    }

    if (!correoRegex.test(correo)) {

        alert("Ingrese un correo válido.");

        return;

    }

    if (!passwordRegex.test(password)) {

        alert("La contraseña debe tener mínimo 6 caracteres, una letra y un número.");

        return;

    }

    if (isNaN(edad) || edad < 14 || edad > 100) {

        alert("La edad debe estar entre 14 y 100 años.");

        return;

    }

    if (!sexo) {

        alert("Seleccione un sexo.");

        return;

    }

    if (!terminos) {

        alert("Debe aceptar los términos y condiciones.");

        return;

    }

    alert("Cliente registrado correctamente.");

    formulario.reset();

});