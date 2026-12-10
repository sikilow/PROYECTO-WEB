// =========================================
// PAKAMODA - MIS FAVORITOS
// =========================================

// Elementos del HTML

const lista = document.getElementById("lista-favoritos");
const contador = document.getElementById("contador-favoritos");
const vacios = document.getElementById("favoritos-vacios");
const eliminarTodos = document.getElementById("eliminar-todos");
const mensaje = document.getElementById("mensaje-favoritos");

// Formato de moneda mexicana

const moneda = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
});

// Recuperar favoritos guardados

function leerFavoritos() {

    try {

        const datos = JSON.parse(
            localStorage.getItem("favoritos") || "[]"
        );

        return Array.isArray(datos) ? datos : [];

    } catch {

        return [];

    }
}

let favoritos = leerFavoritos();

// Guardar favoritos

function guardarFavoritos(datos) {

    try {

        localStorage.setItem(
            "favoritos",
            JSON.stringify(datos)
        );

        favoritos = datos;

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

// Mostrar productos favoritos

function mostrarFavoritos() {

    lista.innerHTML = "";

    const productosGuardados = productos.filter(
        producto => favoritos.includes(producto.id)
    );

    const cantidad = productosGuardados.length;

    contador.textContent =
        `${cantidad} ${cantidad === 1 ? "producto" : "productos"}`;

    vacios.hidden = cantidad !== 0;

    eliminarTodos.hidden = cantidad === 0;

    productosGuardados.forEach(producto => {

        const tarjeta = document.createElement("article");

        tarjeta.className = "card";

        tarjeta.innerHTML = `

            <div class="card__img">

                ${producto.imagen
                    ? `<img src="${producto.imagen}"
                            alt="${producto.nombre}">`
                    : '<div class="sin-imagen">Imagen próximamente</div>'
                }

                ${producto.nuevo
                    ? '<span class="producto-etiqueta">Nuevo</span>'
                    : ''
                }

                <button
                    type="button"
                    class="fav on"
                    data-id="${producto.id}"
                    aria-label="Eliminar de favoritos">

                    <svg viewBox="0 0 24 24">
                        <path d="M12 21s-8-5.4-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.6-8 11-8 11z"/>
                    </svg>

                </button>

            </div>

            <h3>${producto.nombre}</h3>

            <p>${moneda.format(producto.precio)}</p>

            <div class="producto-tallas">

                ${producto.tallas.map(
                    talla => `<span>${talla}</span>`
                ).join("")}

            </div>

            <a class="btn-detalle"
               href="producto.html?id=${producto.id}">

                Ver producto

            </a>

        `;

        lista.appendChild(tarjeta);

    });

}

// Eliminar un producto de favoritos

lista.addEventListener("click", evento => {

    const boton = evento.target.closest(".fav");

    if (!boton) return;

    const id = Number(boton.dataset.id);

    const nuevosFavoritos = favoritos.filter(
        favorito => favorito !== id
    );

    if (guardarFavoritos(nuevosFavoritos)) {

        mostrarFavoritos();

        mostrarMensaje(
            "Producto eliminado de favoritos."
        );

    }

});

// Eliminar todos los favoritos

eliminarTodos.addEventListener("click", () => {

    const confirmar = window.confirm(
        "¿Estás seguro de eliminar todos tus favoritos?"
    );

    if (!confirmar) return;

    if (guardarFavoritos([])) {

        mostrarFavoritos();

        mostrarMensaje(
            "Todos los favoritos fueron eliminados."
        );

    }

});

// Actualizar favoritos al regresar a la pantalla

window.addEventListener("pageshow", () => {

    favoritos = leerFavoritos();

    mostrarFavoritos();

});

// Actualizar si cambia el almacenamiento

window.addEventListener("storage", evento => {

    if (evento.key === "favoritos" || evento.key === null) {

        favoritos = leerFavoritos();

        mostrarFavoritos();

    }

});

// Cargar favoritos al abrir la pantalla

mostrarFavoritos();