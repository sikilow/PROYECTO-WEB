// =========================================
// PAKAMODA - DETALLE DEL PRODUCTO
// =========================================

// Obtener el ID del producto desde la URL

const parametros = new URLSearchParams(window.location.search);
const idProducto = Number(parametros.get("id"));

// Buscar el producto en productos.js

const producto = productos.find(p => p.id === idProducto);

// Variables de selección

let tallaSeleccionada = "";
let cantidad = 1;

// Formato de moneda mexicana

const moneda = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
});

// Nombres de categorías

const categorias = {
    mujer: "Ropa de mujer",
    zapatos: "Zapatos",
    accesorios: "Accesorios"
};

// Elementos del HTML

const detalle = document.getElementById("detalle-producto");
const noEncontrado = document.getElementById("producto-no-encontrado");
const imagen = document.getElementById("imagen-producto");
const sinImagen = document.getElementById("sin-imagen");
const listaTallas = document.getElementById("lista-tallas");
const mensajeTalla = document.getElementById("mensaje-talla");
const cantidadInput = document.getElementById("cantidad-producto");
const mensaje = document.getElementById("mensaje-confirmacion");
const botonFavoritos = document.getElementById("agregar-favoritos");

// Leer datos almacenados

function leerDatos(clave) {

    try {

        const datos = JSON.parse(
            localStorage.getItem(clave) || "[]"
        );

        return Array.isArray(datos) ? datos : [];

    } catch {

        return [];

    }
}

// Guardar datos

function guardarDatos(clave, datos) {

    try {

        localStorage.setItem(clave, JSON.stringify(datos));

        return true;

    } catch {

        mostrarMensaje(
            "No fue posible guardar los datos.",
            true
        );

        return false;

    }
}

// Mostrar mensajes

function mostrarMensaje(texto, error = false) {

    mensaje.textContent = texto;
    mensaje.hidden = false;
    mensaje.classList.toggle("error", error);

}

// Cargar información del producto

function cargarProducto() {

    if (!producto) {

        detalle.hidden = true;
        noEncontrado.hidden = false;

        return;

    }

    document.title = `${producto.nombre} | PakaModa`;

    document.getElementById("ruta-producto").textContent =
        producto.nombre;

    document.getElementById("nombre-producto").textContent =
        producto.nombre;

    document.getElementById("categoria-producto").textContent =
        categorias[producto.categoria];

    document.getElementById("precio-producto").textContent =
        moneda.format(producto.precio);

    document.getElementById("descripcion-producto").textContent =
        producto.descripcion;

    document.getElementById("etiqueta-nuevo").hidden =
        !producto.nuevo;

    document.getElementById("regresar-catalogo").href =
        `catalogo.html?categoria=${producto.categoria}`;

    // Cargar fotografía

    if (producto.imagen) {

        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;

        imagen.hidden = false;
        sinImagen.hidden = true;

        imagen.addEventListener("error", () => {

            imagen.hidden = true;
            sinImagen.hidden = false;

        });

    } else {

        imagen.hidden = true;
        sinImagen.hidden = false;

    }

    mostrarTallas();
    actualizarFavoritos();

}

// Mostrar tallas disponibles

function mostrarTallas() {

    listaTallas.innerHTML = "";

    // Los accesorios no necesitan talla

    if (producto.tallas.length === 0) {

        document.getElementById("seccion-tallas").hidden = true;

        tallaSeleccionada = "Única";

        return;

    }

    producto.tallas.forEach(talla => {

        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "talla-btn";
        boton.textContent = talla;

        boton.setAttribute("aria-pressed", "false");

        boton.addEventListener("click", () => {

            tallaSeleccionada = talla;

            document.querySelectorAll(".talla-btn")
                .forEach(b => {

                    b.classList.remove("on");
                    b.setAttribute("aria-pressed", "false");

                });

            boton.classList.add("on");
            boton.setAttribute("aria-pressed", "true");

            mensajeTalla.hidden = true;
            mensaje.hidden = true;

        });

        listaTallas.appendChild(boton);

    });

}

// Actualizar cantidad

function actualizarCantidad() {

    cantidadInput.value = cantidad;

    document.getElementById("disminuir-cantidad").disabled =
        cantidad <= 1;

    document.getElementById("aumentar-cantidad").disabled =
        cantidad >= 10;

    mensaje.hidden = true;

}

// Disminuir cantidad

document.getElementById("disminuir-cantidad")
    .addEventListener("click", () => {

        if (cantidad > 1) {

            cantidad--;
            actualizarCantidad();

        }

    });

// Aumentar cantidad

document.getElementById("aumentar-cantidad")
    .addEventListener("click", () => {

        if (cantidad < 10) {

            cantidad++;
            actualizarCantidad();

        }

    });

// Agregar producto al carrito

document.getElementById("agregar-carrito")
    .addEventListener("click", () => {

        if (!producto) return;

        // Validar talla

        if (producto.tallas.length > 0 &&
            tallaSeleccionada === "") {

            mensajeTalla.hidden = false;

            return;

        }

        const carrito = leerDatos("carrito");

        // Buscar si el producto y la talla ya existen

        const existente = carrito.find(item =>

            item.id === producto.id &&
            item.talla === tallaSeleccionada

        );

        if (existente) {

            if (existente.cantidad + cantidad > 10) {

                mostrarMensaje(
                    "Puedes agregar hasta 10 unidades por producto y talla.",
                    true
                );

                return;

            }

            existente.cantidad += cantidad;

        } else {

            carrito.push({

                id: producto.id,
                talla: tallaSeleccionada,
                cantidad: cantidad

            });

        }

        if (guardarDatos("carrito", carrito)) {

            mostrarMensaje(
                "¡Producto agregado correctamente al carrito!"
            );

        }

    });

// Actualizar botón de favoritos

function actualizarFavoritos() {

    const favoritos = leerDatos("favoritos");

    const guardado = favoritos.includes(producto.id);

    botonFavoritos.classList.toggle("on", guardado);

    botonFavoritos.setAttribute("aria-pressed", guardado);

    document.getElementById("texto-favoritos").textContent =
        guardado
            ? "Guardado en favoritos"
            : "Guardar en favoritos";

}

// Agregar o eliminar de favoritos

botonFavoritos.addEventListener("click", () => {

    if (!producto) return;

    let favoritos = leerDatos("favoritos");

    const guardado = favoritos.includes(producto.id);

    if (guardado) {

        favoritos = favoritos.filter(id => id !== producto.id);

    } else {

        favoritos.push(producto.id);

    }

    if (guardarDatos("favoritos", favoritos)) {

        actualizarFavoritos();

        mostrarMensaje(
            guardado
                ? "Producto eliminado de favoritos."
                : "¡Producto guardado en favoritos!"
        );

    }

});

// Cargar pantalla

cargarProducto();

actualizarCantidad();