
// =========================================
// PAKAMODA - PÁGINA PRINCIPAL
// =========================================

const contenedorProductos = document.getElementById(
    "productos-destacados"
);

const contadorCarrito = document.getElementById(
    "contador-carrito"
);

// Formato de moneda mexicana

const moneda = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
});

// =========================================
// MOSTRAR PRODUCTOS DESTACADOS
// =========================================

function mostrarProductosDestacados() {

    contenedorProductos.innerHTML = "";

    // Seleccionar hasta cuatro productos nuevos

    const destacados = productos
        .filter(producto => producto.nuevo)
        .slice(0, 4);

    if (destacados.length === 0) {

        contenedorProductos.textContent =
            "Próximamente tendremos nuevas colecciones.";

        return;
    }

    destacados.forEach(producto => {

        const tarjeta = document.createElement("article");

        tarjeta.className = "producto";

        // Adaptar la ruta de la imagen al index.html

        const imagen = producto.imagen
            ? producto.imagen.replace(/^\.\.\//, "")
            : "";

        tarjeta.innerHTML = `

            <a href="pages/producto.html?id=${producto.id}">

                <div class="producto-imagen">

                    ${imagen
                        ? `<img src="${imagen}"
                                alt="${producto.nombre}">`
                        : `<div class="sin-imagen">
                                Imagen próximamente
                           </div>`
                    }

                    <span class="producto-etiqueta">
                        Nuevo
                    </span>

                </div>

            </a>

            <h3>${producto.nombre}</h3>

            <p>${moneda.format(producto.precio)}</p>

            <a href="pages/producto.html?id=${producto.id}"
               class="btn-detalle">

                Ver producto

            </a>

        `;

        contenedorProductos.appendChild(tarjeta);

    });
}

// =========================================
// ACTUALIZAR CONTADOR DEL CARRITO
// =========================================

function actualizarContadorCarrito() {

    let carrito = [];

    try {

        carrito = JSON.parse(
            localStorage.getItem("carrito") || "[]"
        );

        if (!Array.isArray(carrito)) {
            carrito = [];
        }

    } catch {

        carrito = [];

    }

    const totalProductos = carrito.reduce(
        (total, producto) => {

            const cantidad = Number(producto?.cantidad);

            return total + (
                Number.isInteger(cantidad) && cantidad > 0
                    ? cantidad
                    : 0
            );

        }, 0
    );

    contadorCarrito.textContent = totalProductos;
}

// =========================================
// INICIAR PÁGINA
// =========================================

mostrarProductosDestacados();

actualizarContadorCarrito();

// Actualizar al regresar a la página

window.addEventListener(
    "pageshow",
    actualizarContadorCarrito
);

// Actualizar si cambia el almacenamiento

window.addEventListener(
    "storage",
    actualizarContadorCarrito
);
