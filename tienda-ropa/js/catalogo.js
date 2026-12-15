// =========================================
// PAKAMODA - CATÁLOGO GENERAL
// =========================================

// Categorías y subcategorías

const categorias = {
    todos: "Todos los productos",
    mujer: "Ropa de mujer",
    zapatos: "Zapatos",
    accesorios: "Accesorios"
};

const subcategorias = {
    mujer: [
        ["todos", "Ver todo"],
        ["blusas-tops", "Blusas y tops"],
        ["pantalones-jeans", "Pantalones y jeans"],
        ["vestidos-faldas", "Vestidos y faldas"],
        ["chamarras-conjuntos", "Chamarras y conjuntos"]
    ],
    zapatos: [
        ["todos", "Ver todo"],
        ["tenis", "Tenis"],
        ["tacones", "Tacones"],
        ["sandalias", "Sandalias"]
    ],
    accesorios: [
        ["todos", "Ver todo"],
        ["bolsas", "Bolsas"],
        ["joyeria", "Joyería"],
        ["lentes", "Lentes"]
    ]
};

// Obtener categoría desde la URL

const parametros = new URLSearchParams(window.location.search);

let categoriaActual = parametros.get("categoria") || "todos";

if (!Object.hasOwn(categorias, categoriaActual)) {
    categoriaActual = "todos";
}

let subcategoriaActual = "todos";

// Elementos del HTML

const lista = document.getElementById("lista-productos");
const contador = document.getElementById("contador-productos");
const buscador = document.getElementById("buscar-producto");
const talla = document.getElementById("filtro-talla");
const ordenar = document.getElementById("ordenar-productos");
const novedades = document.getElementById("filtro-novedades");
const limpiar = document.getElementById("limpiar-filtros");
const sinResultados = document.getElementById("sin-resultados");
const contenedorSubcategorias = document.getElementById("subcategorias");

const botonesCategoria = document.querySelectorAll(".categoria-btn");

// Favoritos guardados

let favoritos = [];

try {
    favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");

    if (!Array.isArray(favoritos)) {
        favoritos = [];
    }
} catch {
    favoritos = [];
}

// Formato de moneda mexicana

const moneda = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
});

// Mostrar subcategorías

function mostrarSubcategorias() {

    contenedorSubcategorias.innerHTML = "";

    if (categoriaActual === "todos") {
        return;
    }

    subcategorias[categoriaActual].forEach(([valor, nombre]) => {

        const boton = document.createElement("button");

        boton.className = "subcategoria-btn";
        boton.textContent = nombre;

        if (valor === subcategoriaActual) {
            boton.classList.add("on");
        }

        boton.addEventListener("click", () => {

            subcategoriaActual = valor;

            mostrarSubcategorias();
            actualizarTallas();
            filtrarProductos();

        });

        contenedorSubcategorias.appendChild(boton);

    });
}

// Actualizar tallas disponibles

function actualizarTallas() {

    talla.innerHTML = '<option value="todas">Todas las tallas</option>';

    const productosCategoria = productos.filter(producto =>

        (categoriaActual === "todos" ||
        producto.categoria === categoriaActual) &&

        (subcategoriaActual === "todos" ||
        producto.subcategoria === subcategoriaActual)

    );

    const tallasDisponibles = [
        ...new Set(productosCategoria.flatMap(p => p.tallas))
    ];

    tallasDisponibles.forEach(valor => {

        const opcion = document.createElement("option");

        opcion.value = valor;
        opcion.textContent = valor;

        talla.appendChild(opcion);

    });

    talla.disabled = tallasDisponibles.length === 0;
}

// Actualizar títulos y categorías

function actualizarCategoria() {

    document.getElementById("titulo-catalogo").textContent =
        categorias[categoriaActual];

    document.getElementById("ruta-categoria").textContent =
        categoriaActual === "todos"
            ? "Catálogo"
            : categorias[categoriaActual];

    document.getElementById("titulo-banner").textContent =
        categoriaActual === "todos"
            ? "Encuentra tu estilo"
            : categorias[categoriaActual];

    botonesCategoria.forEach(boton => {

        boton.classList.toggle(
            "on",
            boton.dataset.categoria === categoriaActual
        );

    });

    mostrarSubcategorias();
    actualizarTallas();
    filtrarProductos();
}

// Mostrar tarjetas de productos

function mostrarProductos(resultado) {

    lista.innerHTML = "";

    contador.textContent =
        `${resultado.length} ${resultado.length === 1 ? "producto" : "productos"}`;

    sinResultados.hidden = resultado.length !== 0;

    resultado.forEach(producto => {

        const tarjeta = document.createElement("article");

        tarjeta.className = "card";

        tarjeta.innerHTML = `

            <div class="card__img">

                ${producto.imagen
                    ? `<img src="${producto.imagen}" alt="${producto.nombre}">`
                    : '<div class="sin-imagen">Imagen próximamente</div>'
                }

                ${producto.nuevo
                    ? '<span class="producto-etiqueta">Nuevo</span>'
                    : ''
                }

                <button
                    class="fav ${favoritos.includes(producto.id) ? "on" : ""}"
                    data-id="${producto.id}"
                    aria-label="Guardar en favoritos"
                    aria-pressed="${favoritos.includes(producto.id)}">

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

            <a class="btn-detalle"
               href="producto.html?id=${producto.id}">
                Ver producto
            </a>

        `;

        lista.appendChild(tarjeta);

    });
}

// Normalizar texto para el buscador

function normalizar(texto) {

    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

}

// Aplicar filtros

function filtrarProductos() {

    const texto = normalizar(buscador.value);

    let resultado = productos.filter(producto => {

        const coincideNombre =
            normalizar(producto.nombre).includes(texto);

        const coincideCategoria =
            categoriaActual === "todos" ||
            producto.categoria === categoriaActual;

        const coincideSubcategoria =
            subcategoriaActual === "todos" ||
            producto.subcategoria === subcategoriaActual;

        const coincideTalla =
            talla.value === "todas" ||
            producto.tallas.includes(talla.value);

        const coincideNovedad =
            !novedades.checked || producto.nuevo;

        return coincideNombre &&
               coincideCategoria &&
               coincideSubcategoria &&
               coincideTalla &&
               coincideNovedad;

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

// Cambiar categoría

botonesCategoria.forEach(boton => {

    boton.addEventListener("click", () => {

        categoriaActual = boton.dataset.categoria;
        subcategoriaActual = "todos";

        actualizarCategoria();

    });

});

// Eventos de filtros

buscador.addEventListener("input", filtrarProductos);

talla.addEventListener("change", filtrarProductos);

ordenar.addEventListener("change", filtrarProductos);

novedades.addEventListener("change", filtrarProductos);

// Limpiar filtros

limpiar.addEventListener("click", () => {

    buscador.value = "";
    talla.value = "todas";
    ordenar.value = "recomendado";
    novedades.checked = false;

    subcategoriaActual = "todos";

    actualizarCategoria();

});

// Botón de búsqueda del encabezado

document.getElementById("boton-buscar")
    .addEventListener("click", () => {

        buscador.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        buscador.focus();

    });

// Agregar o eliminar favoritos

lista.addEventListener("click", evento => {

    const boton = evento.target.closest(".fav");

    if (!boton) return;

    const id = Number(boton.dataset.id);

    if (favoritos.includes(id)) {

        favoritos = favoritos.filter(valor => valor !== id);

    } else {

        favoritos.push(id);

    }

    try {
        localStorage.setItem(
            "favoritos",
            JSON.stringify(favoritos)
        );
    } catch {
        console.warn("No se pudieron guardar los favoritos.");
    }

    boton.classList.toggle("on", favoritos.includes(id));

    boton.setAttribute(
        "aria-pressed",
        favoritos.includes(id)
    );

});

// Cargar catálogo al abrir la página

actualizarCategoria();