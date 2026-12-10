// =========================================
// PAKAMODA - INICIO DE SESIÓN Y REGISTRO
// =========================================

// Elementos del HTML

const seccionLogin = document.getElementById("seccion-login");
const seccionRegistro = document.getElementById("seccion-registro");
const seccionCuenta = document.getElementById("seccion-cuenta");

const formularioLogin = document.getElementById("formulario-login");
const formularioRegistro = document.getElementById("formulario-registro");

const mensaje = document.getElementById("mensaje-login");

// Recuperar datos almacenados

function leerDatos(clave, valorInicial) {
    try {
        return JSON.parse(localStorage.getItem(clave)) ?? valorInicial;
    } catch {
        return valorInicial;
    }
}

// Mostrar mensajes

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = "mensaje-login " + tipo;
    mensaje.hidden = false;
}

// Ocultar mensajes

function ocultarMensaje() {
    mensaje.hidden = true;
}

// Cambiar entre secciones

function mostrarSeccion(seccion) {

    seccionLogin.hidden = seccion !== "login";
    seccionRegistro.hidden = seccion !== "registro";
    seccionCuenta.hidden = seccion !== "cuenta";

    ocultarMensaje();
}

// Abrir formulario de registro

document.getElementById("mostrar-registro")
    .addEventListener("click", evento => {

        evento.preventDefault();

        formularioLogin.reset();

        mostrarSeccion("registro");
    });

// Regresar al inicio de sesión

document.getElementById("mostrar-login")
    .addEventListener("click", evento => {

        evento.preventDefault();

        formularioRegistro.reset();

        mostrarSeccion("login");
    });

// Mostrar perfil del cliente

function mostrarCuenta(usuario) {

    document.getElementById("nombre-usuario").textContent =
        usuario.nombre;

    document.getElementById("correo-usuario").textContent =
        usuario.correo;

    mostrarSeccion("cuenta");
}

// Registrar usuario de demostración

formularioRegistro.addEventListener("submit", evento => {

    evento.preventDefault();

    ocultarMensaje();

    const nombre = document
        .getElementById("nombre-registro")
        .value.trim();

    const correo = document
        .getElementById("correo-registro")
        .value.trim().toLowerCase();

    const contrasena = document
        .getElementById("contrasena-registro")
        .value;

    const confirmar = document
        .getElementById("confirmar-contrasena")
        .value;

    // Validar nombre

    if (nombre.length < 3) {

        mostrarMensaje(
            "Ingresa un nombre válido.",
            "error"
        );

        return;
    }

    // Validar contraseña

    if (contrasena.length < 6) {

        mostrarMensaje(
            "La contraseña debe tener al menos 6 caracteres.",
            "error"
        );

        return;
    }

    // Verificar que las contraseñas coincidan

    if (contrasena !== confirmar) {

        mostrarMensaje(
            "Las contraseñas no coinciden.",
            "error"
        );

        return;
    }

    // Recuperar usuarios registrados

    const usuarios = leerDatos("usuariosDemo", []);

    // Verificar correo duplicado

    const existe = usuarios.some(
        usuario => usuario.correo === correo
    );

    if (existe) {

        mostrarMensaje(
            "Este correo electrónico ya está registrado.",
            "error"
        );

        return;
    }

    // Crear usuario de demostración
    // No se almacena la contraseña

    const nuevoUsuario = {
        id: Date.now(),
        nombre: nombre,
        correo: correo
    };

    usuarios.push(nuevoUsuario);

    try {

        localStorage.setItem(
            "usuariosDemo",
            JSON.stringify(usuarios)
        );

    } catch {

        mostrarMensaje(
            "No fue posible guardar la cuenta.",
            "error"
        );

        return;
    }

    formularioRegistro.reset();

    mostrarSeccion("login");

    document.getElementById("correo").value = correo;

    mostrarMensaje(
        "¡Cuenta creada correctamente! Ya puedes iniciar sesión de demostración.",
        "exito"
    );

});

// Inicio de sesión simulado

formularioLogin.addEventListener("submit", evento => {

    evento.preventDefault();

    ocultarMensaje();

    const correo = document
        .getElementById("correo")
        .value.trim().toLowerCase();

    const contrasena = document
        .getElementById("contrasena")
        .value;

    const usuarios = leerDatos("usuariosDemo", []);

    const usuario = usuarios.find(
        usuario => usuario.correo === correo
    );

    if (!usuario) {

        mostrarMensaje(
            "No existe una cuenta registrada con este correo.",
            "error"
        );

        return;
    }

    if (contrasena.length < 6) {

        mostrarMensaje(
            "Ingresa al menos 6 caracteres.",
            "error"
        );

        return;
    }

    // Sesión simulada, sin autenticación real

    try {

        localStorage.setItem(
            "sesionDemo",
            JSON.stringify(usuario)
        );

    } catch {

        mostrarMensaje(
            "No fue posible iniciar la sesión.",
            "error"
        );

        return;
    }

    formularioLogin.reset();

    mostrarCuenta(usuario);

    mostrarMensaje(
        "¡Sesión de demostración iniciada correctamente!",
        "exito"
    );

});

// Cerrar sesión

document.getElementById("cerrar-sesion")
    .addEventListener("click", () => {

        localStorage.removeItem("sesionDemo");

        formularioLogin.reset();

        mostrarSeccion("login");

        mostrarMensaje(
            "Has cerrado sesión correctamente.",
            "exito"
        );

    });

// Verificar si existe una sesión iniciada

const sesion = leerDatos("sesionDemo", null);

if (sesion && sesion.nombre && sesion.correo) {

    mostrarCuenta(sesion);

} else {

    mostrarSeccion("login");

}