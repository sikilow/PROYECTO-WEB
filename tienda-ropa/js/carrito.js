// =========================================
// PAKAMODA - CARRITO DE COMPRAS
// =========================================

// Elementos del HTML

const lista = document.getElementById("lista-carrito");
const contador = document.getElementById("contador-carrito");
const contenido = document.getElementById("contenido-carrito");
const vacio = document.getElementById("carrito-vacio");
const vaciar = document.getElementById("vaciar-carrito");
const finalizar = document.getElementById("finalizar-compra");
const mensaje = document.getElementById("mensaje-carrito");

// Formato de moneda mexicana

const moneda = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
});

// Recuperar productos guardados

function leerCarrito() {

    try {

        const datos = JSON.parse(
            localStorage.getItem("carrito") || "[]"
        );

        if (!Array.isArray(datos)) return [];

        return datos.filter(item =>
            item &&
            productos.some(p => p.id === item.id) &&
            Number.isInteger(item.cantidad) &&
            item.cantidad >= 1 &&
            item.cantidad <= 10
        );

    } catch {

        return [];

    }

}

let carrito = leerCarrito();

// Guardar carrito

function guardarCarrito(datos) {

    try {

        localStorage.setItem(
            "carrito",
            JSON.stringify(datos)
        );

        carrito = datos;

        return true;

    } catch {

        mostrarMensaje(
            "No fue posible guardar los cambios.",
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

// Mostrar productos del carrito

function mostrarCarrito() {

    lista.innerHTML = "";

    let total = 0;
    let unidades = 0;

    carrito.forEach((item, indice) => {

        const producto = productos.find(
            p => p.id === item.id
        );

        if (!producto) return;

        const subtotal =
            producto.precio * item.cantidad;

        total += subtotal;
        unidades += item.cantidad;

        const tarjeta = document.createElement("article");

        tarjeta.className = "carrito-item";

        tarjeta.innerHTML = `

            <div class="carrito-imagen">

                ${producto.imagen
                    ? `<img src="${producto.imagen}"
                            alt="${producto.nombre}">`
                    : '<div class="sin-imagen">Imagen próximamente</div>'
                }

            </div>

            <div class="carrito-info">

                <h3>
                    <a href="producto.html?id=${producto.id}">
                        ${producto.nombre}
                    </a>
                </h3>

                <p class="carrito-talla">
                    Talla: ${item.talla}
                </p>

                <p class="carrito-precio">
                    ${moneda.format(producto.precio)}
                </p>

                <div class="carrito-cantidad">

                    <button
                        type="button"
                        data-accion="disminuir"
                        data-indice="${indice}"
                        aria-label="Disminuir cantidad"
                        ${item.cantidad <= 1 ? "disabled" : ""}>
                        −
                    </button>

                    <span>${item.cantidad}</span>

                    <button
                        type="button"
                        data-accion="aumentar"
                        data-indice="${indice}"
                        aria-label="Aumentar cantidad"
                        ${item.cantidad >= 10 ? "disabled" : ""}>
                        +
                    </button>

                </div>

            </div>

            <div class="carrito-acciones">

                <button
                    type="button"
                    class="btn-eliminar"
                    data-accion="eliminar"
                    data-indice="${indice}"
                    aria-label="Eliminar producto">

                    <svg viewBox="0 0 24 24">
                        <path d="M3 6h18"/>
                        <path d="M8 6V3h8v3"/>
                        <path d="M5 6l1 15h12l1-15"/>
                        <path d="M10 10v7"/>
                        <path d="M14 10v7"/>
                    </svg>

                </button>

                <strong class="carrito-subtotal">
                    ${moneda.format(subtotal)}
                </strong>

            </div>

        `;

        lista.appendChild(tarjeta);

    });

    // Actualizar contador

    contador.textContent =
        `${unidades} ${unidades === 1 ? "producto" : "productos"}`;

    // Actualizar resumen de compra

    document.getElementById("total-unidades").textContent =
        unidades;

    document.getElementById("subtotal-carrito").textContent =
        moneda.format(total);

    document.getElementById("total-carrito").textContent =
        moneda.format(total);

    // Mostrar u ocultar elementos

    const estaVacio = carrito.length === 0;

    contenido.hidden = estaVacio;
    vacio.hidden = !estaVacio;
    vaciar.hidden = estaVacio;
    finalizar.disabled = estaVacio;

}

// Aumentar, disminuir y eliminar productos

lista.addEventListener("click", evento => {

    const boton = evento.target.closest("[data-accion]");

    if (!boton) return;

    const indice = Number(boton.dataset.indice);
    const accion = boton.dataset.accion;

    const nuevoCarrito = carrito.map(item => ({
        ...item
    }));

    const item = nuevoCarrito[indice];

    if (!item) return;

    let texto = "";

    switch (accion) {

        case "aumentar":

            if (item.cantidad >= 10) return;

            item.cantidad++;

            texto = "Cantidad actualizada.";

            break;

        case "disminuir":

            if (item.cantidad <= 1) return;

            item.cantidad--;

            texto = "Cantidad actualizada.";

            break;

        case "eliminar":

            nuevoCarrito.splice(indice, 1);

            texto = "Producto eliminado del carrito.";

            break;

        default:

            return;

    }

    if (guardarCarrito(nuevoCarrito)) {

        mostrarCarrito();

        mostrarMensaje(texto);

    }

});

// Vaciar todo el carrito

vaciar.addEventListener("click", () => {

    const confirmar = window.confirm(
        "¿Estás seguro de vaciar tu carrito?"
    );

    if (!confirmar) return;

    if (guardarCarrito([])) {

        mostrarCarrito();

        mostrarMensaje(
            "Tu carrito se ha vaciado correctamente."
        );

    }

});

// Finalizar compra

finalizar.addEventListener("click", () => {

    if (carrito.length === 0) return;

    window.location.href = "compra.html";

});

// Actualizar al regresar a la pantalla

window.addEventListener("pageshow", () => {

    carrito = leerCarrito();

    mostrarCarrito();

});

// Actualizar si cambia el almacenamiento

window.addEventListener("storage", evento => {

    if (evento.key === "carrito" || evento.key === null) {

        carrito = leerCarrito();

        mostrarCarrito();

    }

});

// Cargar carrito al abrir la pantalla

mostrarCarrito();