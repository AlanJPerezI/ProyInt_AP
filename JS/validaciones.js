// Validación del formulario de registro
document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("registroForm");

    if (formulario) {

        formulario.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const contrasena = document.getElementById("contrasena").value;
            const confirmar = document.getElementById("confirmarContrasena").value;

            if (contrasena !== confirmar) {
                alert("Las contraseñas no coinciden. Verifica los datos.");
                return;
            }

            alert("Registro validado correctamente.");

            formulario.reset();
        });

    }

});