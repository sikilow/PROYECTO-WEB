// =========================================
// PAKAMODA - FINALIZAR COMPRA
// =========================================

// Elementos del HTML

const formulario = document.getElementById("formulario-compra");
const lista = document.getElementById("lista-compra");
const confirmar = document.getElementById("confirmar-pedido");
const compraVacia = document.getElementById("compra-vacia");
const compraExitosa = document.getElementById("compra-exitosa");
const mensaje = document.getElementById("mensaje-compra");

// Formato de moneda mexicana

const moneda = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
});

// Recuperar productos del carrito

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
let total = 0;
let pedidoConfirmado = false;

// Mostrar resumen del pedido

function mostrarResumen() {

    lista.innerHTML = "";

    total = 0;

    let unidades = 0;

    carrito.forEach(item => {

        const producto = productos.find(
            p => p.id === item.id
        );

        if (!producto) return;

        const subtotal =
            producto.precio * item.cantidad;

        total += subtotal;
        unidades += item.cantidad;

        const tarjeta = document.createElement("article");

        tarjeta.className = "compra-item";

        tarjeta.innerHTML = `

            <div class="compra-imagen">

                ${producto.imagen
                    ? `<img src="${producto.imagen}"
                            alt="${producto.nombre}">`
                    : '<div class="sin-imagen">Sin imagen</div>'
                }

            </div>

            <div class="compra-item-info">

                <h3>${producto.nombre}</h3>

                <p>Talla: ${item.talla || "Única"}</p>

                <p>Cantidad: ${item.cantidad}</p>

                <strong>
                    ${moneda.format(subtotal)}
                </strong>

            </div>

        `;

        lista.appendChild(tarjeta);

    });

    // Actualizar cantidades y precios

    document.getElementById("unidades-compra").textContent =
        unidades;

    document.getElementById("subtotal-compra").textContent =
        moneda.format(total);

    document.getElementById("total-compra").textContent =
        moneda.format(total);

    // Verificar si el carrito está vacío

    const estaVacio = carrito.length === 0;

    formulario.hidden = estaVacio;
    compraVacia.hidden = !estaVacio;
    compraExitosa.hidden = true;

    confirmar.disabled = estaVacio;

}

// Mostrar mensajes de error

function mostrarMensaje(texto) {

    mensaje.textContent = texto;
    mensaje.hidden = false;

}

// Permitir únicamente números en el teléfono

document.getElementById("telefono")
    .addEventListener("input", evento => {

        evento.target.value = evento.target.value
            .replace(/\D/g, "")
            .slice(0, 10);

    });

// Permitir únicamente números en el código postal

document.getElementById("codigo-postal")
    .addEventListener("input", evento => {

        evento.target.value = evento.target.value
            .replace(/\D/g, "")
            .slice(0, 5);

    });

// Generar número de pedido

function generarNumeroPedido() {

    return "PK-" + Date.now().toString();

}

// Confirmar pedido

formulario.addEventListener("submit", evento => {

    evento.preventDefault();

    if (pedidoConfirmado) return;

    mensaje.hidden = true;

    // Validar formulario

    if (!formulario.checkValidity()) {

        formulario.reportValidity();

        return;

    }

    // Obtener datos del cliente

    const datos = new FormData(formulario);

    const nombre = datos.get("nombre").trim();
    const correo = datos.get("correo").trim();
    const telefono = datos.get("telefono").trim();
    const calle = datos.get("calle").trim();
    const colonia = datos.get("colonia").trim();
    const ciudad = datos.get("ciudad").trim();
    const estado = datos.get("estado").trim();
    const codigoPostal = datos.get("codigo-postal").trim();
    const pago = datos.get("pago");

    // Validaciones adicionales

    if (
        nombre.length < 3 ||
        !correo ||
        !calle ||
        !colonia ||
        !ciudad ||
        !estado
    ) {

        mostrarMensaje(
            "Completa correctamente todos los campos obligatorios."
        );

        return;

    }

    if (!/^[0-9]{10}$/.test(telefono)) {

        mostrarMensaje(
            "El teléfono debe contener 10 dígitos."
        );

        return;

    }

    if (!/^[0-9]{5}$/.test(codigoPostal)) {

        mostrarMensaje(
            "El código postal debe contener 5 dígitos."
        );

        return;

    }

    if (!["tarjeta", "efectivo"].includes(pago)) {

        mostrarMensaje(
            "Selecciona un método de pago."
        );

        return;

    }

    // Verificar que el carrito no haya cambiado

    const carritoActual = leerCarrito();

    if (
        JSON.stringify(carritoActual) !==
        JSON.stringify(carrito)
    ) {

        carrito = carritoActual;

        mostrarResumen();

        mostrarMensaje(
            "Tu carrito cambió. Revisa nuevamente tu pedido."
        );

        return;

    }

    if (carrito.length === 0) return;

    // Crear pedido simulado

    const pedido = {

        numero: generarNumeroPedido(),

        fecha: new Date().toISOString(),

        productos: carrito.map(item => {

            const producto = productos.find(
                p => p.id === item.id
            );

            return {
                id: producto.id,
                nombre: producto.nombre,
                talla: item.talla,
                cantidad: item.cantidad,
                precio: producto.precio
            };

        }),

        total: total,

        metodoPago: pago,

        estado: "Confirmado",

        simulado: true

    };

    // Guardar pedido y vaciar carrito

    try {

        let pedidos = JSON.parse(
            localStorage.getItem("pedidos") || "[]"
        );

        if (!Array.isArray(pedidos)) {

            pedidos = [];

        }

        pedidos.push(pedido);

        localStorage.setItem(
            "pedidos",
            JSON.stringify(pedidos)
        );

        localStorage.removeItem("carrito");

    } catch {

        mostrarMensaje(
            "No fue posible completar el pedido simulado."
        );

        return;

    }

    pedidoConfirmado = true;

    confirmar.disabled = true;

    // Mostrar confirmación de compra

    document.getElementById("numero-pedido").textContent =
        pedido.numero;

    document.getElementById("cliente-pedido").textContent =
        "Cliente: " + nombre;

    document.getElementById("total-pedido").textContent =
        "Total: " + moneda.format(pedido.total);

    document.getElementById("pago-pedido").textContent =
        pago === "tarjeta"
            ? "Método de pago: Tarjeta (simulación)"
            : "Método de pago: Efectivo (simulación)";

    // Ocultar formulario y mostrar confirmación

    formulario.reset();

    formulario.hidden = true;
    compraVacia.hidden = true;
    compraExitosa.hidden = false;

    carrito = [];

    compraExitosa.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

// Cargar resumen al abrir la pantalla

mostrarResumen();