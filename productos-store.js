// Lee, valida y guarda los productos en tienda-ropa/data/productos.js
const fs = require('fs');

// Las mismas categorías y subcategorías que usa js/catalogo.js
const categorias = {
    mujer: ['blusas-tops', 'pantalones-jeans', 'vestidos-faldas', 'chamarras-conjuntos'],
    zapatos: ['tenis', 'tacones', 'sandalias'],
    accesorios: ['bolsas', 'joyeria', 'lentes']
};

// Metodo para abrir productos.js y ejecutarlo como código JavaScript.
// Regresa la lista de productos y la marca (el último id guardado);
// si el archivo todavía no tiene marca, regresa 0.
function evaluar(ruta) {
    const codigo = fs.readFileSync(ruta, 'utf8');
    return new Function(`${codigo}
        return {
            productos,
            marca: typeof ultimoIdProducto === 'number' ? ultimoIdProducto : 0
        };`)();
}

// Metodo para obtener la lista de productos.
// Lee el archivo cada vez, así siempre muestra los datos actuales.
function leer(ruta) {
    return evaluar(ruta).productos;
}

// Metodo para saber el id más alto usado hasta ahora, aunque ese producto
// ya se haya eliminado. Sirve para no repetir ids.
function ultimoId(ruta) {
    const { productos, marca } = evaluar(ruta);
    return Math.max(marca, ...productos.map(p => p.id));
}

// Metodo para guardar los cambios: vuelve a escribir productos.js completo
// con la lista nueva y la marca del último id.
function guardar(ruta, lista) {
    const marca = Math.max(ultimoId(ruta), ...lista.map(p => p.id));
    const contenido =
        '// PAKAMODA - Catálogo general de productos\n' +
        '// Este archivo se reescribe desde el panel de administración\n\n' +
        `const productos = ${JSON.stringify(lista, null, 4)};\n\n` +
        `const ultimoIdProducto = ${marca};\n\n` +
        'if (typeof module !== "undefined") module.exports = productos;\n';

    // Se escribe aparte y se renombra para no dejar el archivo a medias
    fs.writeFileSync(`${ruta}.tmp`, contenido);
    fs.renameSync(`${ruta}.tmp`, ruta);
}

// Metodo para revisar los datos que llegan del panel antes de guardarlos.
// Si algo está mal regresa { error }; si todo está bien regresa { producto }
// con los textos sin espacios sobrantes.
function validar(datos = {}) {
    // Convierte un valor en texto sin espacios; si no es texto, deja ""
    const texto = valor => typeof valor === 'string' ? valor.trim() : '';
    const { categoria, subcategoria, precio, tallas = [] } = datos;
    const nombre = texto(datos.nombre);

    if (!nombre) return { error: 'Escribe el nombre del producto' };

    if (!Object.hasOwn(categorias, categoria)) {
        return { error: 'Elige una categoría válida' };
    }

    if (!categorias[categoria].includes(subcategoria)) {
        return { error: 'La subcategoría no pertenece a esa categoría' };
    }

    if (!Number.isFinite(precio) || precio <= 0) {
        return { error: 'El precio debe ser un número mayor que 0' };
    }

    if (!Array.isArray(tallas) || !tallas.every(talla => texto(talla))) {
        return { error: 'Las tallas deben ser una lista de textos' };
    }

    // La tienda muestra estos campos con innerHTML
    if ([nombre, texto(datos.imagen), ...tallas].some(valor => /[<>"]/.test(valor))) {
        return { error: 'El nombre, la imagen y las tallas no pueden llevar < > ni comillas dobles' };
    }

    return {
        producto: {
            nombre,
            categoria,
            subcategoria,
            precio,
            descripcion: texto(datos.descripcion),
            imagen: texto(datos.imagen),
            tallas: tallas.map(texto),
            nuevo: datos.nuevo === true
        }
    };
}

module.exports = { leer, ultimoId, guardar, validar };
