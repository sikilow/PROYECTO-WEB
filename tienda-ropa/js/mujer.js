
// =========================================
// PAKAMODA - SECCIÓN ROPA DE MUJER
// =========================================

// Productos de prueba
const productosMujer = [
    {
        id: 1,
        nombre: "Top básico rosa",
        categoria: "tops",
        precio: 199,
        tallas: ["XS", "S", "M", "L"],
        nuevo: true
    },
    {
        id: 2,
        nombre: "Pantalón de vestir",
        categoria: "pantalones",
        precio: 449,
        tallas: ["S", "M", "L", "XL"],
        nuevo: false
    },
    {
        id: 3,
        nombre: "Jeans Wide Leg",
        categoria: "jeans",
        precio: 549,
        imagen: "../assets/img/mujer/jeans-wide-leg.png",
        tallas: ["XS", "S", "M", "L"],
        nuevo: true
    },
    {
        id: 4,
        nombre: "Falda plisada",
        categoria: "faldas",
        precio: 379,
        imagen: "../assets/img/mujer/falda-plisada.png",
        tallas: ["S", "M", "L"],
        nuevo: false
    },
    {
        id: 5,
        nombre: "Short de mezclilla",
        categoria: "shorts",
        precio: 299,
        tallas: ["XS", "S", "M"],
        nuevo: true
    },
    {
        id: 6,
        nombre: "Conjunto casual",
        categoria: "conjuntos",
        precio: 649,
        tallas: ["S", "M", "L", "XL"],
        nuevo: true
    },
    {
        id: 7,
        nombre: "Chamarra de mezclilla",
        categoria: "chamarras",
        precio: 699,
        tallas: ["S", "M", "L"],
        nuevo: false
    },
    {
        id: 8,
        nombre: "Suéter tejido",
        categoria: "sueteres",
        precio: 399,
        tallas: ["S", "M", "L", "XL"],
        nuevo: false
    },
    {
        id: 9,
        nombre: "Leggings deportivos",
        categoria: "deportiva",
        precio: 329,
        tallas: ["XS", "S", "M", "L"],
        nuevo: true
    },
    {
        id: 10,
        nombre: "Camiseta blanca",
        categoria: "tops",
        precio: 179,
        tallas: ["XS", "S", "M", "L", "XL"],
        nuevo: false
    },
    {
        id: 11,
        nombre: "Jeans rectos",
        categoria: "jeans",
        precio: 499,
        imagen: "../assets/img/mujer/jeans-rectos.png",
        tallas: ["S", "M", "L"],
        nuevo: false
    },
    {
        id: 12,
        nombre: "Falda de mezclilla",
        categoria: "faldas",
        precio: 349,
        imagen: "../assets/img/mujer/falda-mezclilla.png",
        tallas: ["XS", "S", "M", "L"],
        nuevo: true
    }
];

// Identificar la categoría de la pantalla
const categoriaPagina = document.body.dataset.categoria || "todos";

// Obtener los productos de la categoría
const productosPagina = productosMujer.filter(producto =>
    categoriaPagina === "todos" ||
    producto.categoria === categoriaPagina
);

// Elementos del HTML
const lista = document.getElementById("lista-productos");
const contador = document.getElementById("contador-productos");
const buscador = document.getElementById("buscar-producto");
const categoria = document.getElementById("filtro-categoria");
const talla = document.getElementById("filtro-talla");
const ordenar = document.getElementById("ordenar-productos");
const limpiar = document.getElementById("limpiar-filtros");
const sinResultados = document.getElementById("sin-resultados");

// Favoritos de la pantalla actual
const favoritosMujer = new Set();

// Formato de moneda mexicana
const moneda = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
});

// Mostrar productos
function mostrarProductos(productos) {

    lista.innerHTML = "";

    contador.textContent = `${productos.length} productos`;

    sinResultados.hidden = productos.length !== 0;

    productos.forEach(producto => {

        const tarjeta = document.createElement("article");

        tarjeta.className = "card";

        tarjeta.innerHTML = `
            <div class="card__img">
            ${producto.imagen ? `<img src="${producto.imagen}" alt="${producto.nombre}">` : ""}

                ${producto.nuevo
                    ? '<span class="producto-etiqueta">Nuevo</span>'
                    : ''}

                <button class="fav ${favoritosMujer.has(producto.id) ? 'on' : ''}"
                        data-id="${producto.id}"
                        aria-label="Guardar en favoritos"
                        aria-pressed="${favoritosMujer.has(producto.id)}">

                    <svg viewBox="0 0 24 24">
                        <path d="M12 21s-8-5.4-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.6-8 11-8 11z"/>
                    </svg>

                </button>
            </div>

            <h3>${producto.nombre}</h3>

            <p>${moneda.format(producto.precio)}</p>

            <div class="producto-tallas">
                ${producto.tallas.map(t => `<span>${t}</span>`).join("")}
            </div>
        `;

        lista.appendChild(tarjeta);
    });
}

// Aplicar filtros
function filtrarProductos() {

    const texto = buscador.value.toLowerCase().trim();

    let resultado = productosPagina.filter(producto => {

        const coincideNombre =
            producto.nombre.toLowerCase().includes(texto);

        const coincideCategoria =
            categoria.value === "todos" ||
            producto.categoria === categoria.value;

        const coincideTalla =
            talla.value === "todas" ||
            producto.tallas.includes(talla.value);

        return coincideNombre &&
               coincideCategoria &&
               coincideTalla;
    });

    // Ordenar productos
    switch (ordenar.value) {

        case "menor":
            resultado.sort((a, b) => a.precio - b.precio);
            break;

        case "mayor":
            resultado.sort((a, b) => b.precio - a.precio);
            break;

        case "nombre":
            resultado.sort((a, b) =>
                a.nombre.localeCompare(b.nombre, "es")
            );
            break;
    }

    mostrarProductos(resultado);
}

// Eventos de los filtros
buscador.addEventListener("input", filtrarProductos);
categoria.addEventListener("change", filtrarProductos);
talla.addEventListener("change", filtrarProductos);
ordenar.addEventListener("change", filtrarProductos);

// Limpiar filtros
limpiar.addEventListener("click", () => {

    buscador.value = "";
    categoria.value = categoriaPagina;
    talla.value = "todas";
    ordenar.value = "recomendado";

    filtrarProductos();
});

// Activar o desactivar favoritos
lista.addEventListener("click", evento => {

    const boton = evento.target.closest(".fav");

    if (!boton) return;

    const id = Number(boton.dataset.id);

    if (favoritosMujer.has(id)) {
        favoritosMujer.delete(id);
    } else {
        favoritosMujer.add(id);
    }

    boton.classList.toggle("on", favoritosMujer.has(id));

    boton.setAttribute(
        "aria-pressed",
        favoritosMujer.has(id)
    );
});

// Cargar catálogo al abrir la pantalla
if (categoriaPagina !== "todos") {
    categoria.value = categoriaPagina;
    categoria.disabled = true;
}

filtrarProductos();
