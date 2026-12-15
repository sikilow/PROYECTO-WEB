// Operaciones de la API de productos. Las usan index.js (en la computadora)
// y api/productos.js (en Vercel); solo cambia dónde se guardan los datos.
const { validar } = require('./_productos-store');

// almacen = { leer(), ultimoId(), guardar(lista) }
// Regresa el código de estado y el cuerpo de la respuesta.
function atender({ metodo, id, datos }, almacen) {
    const responder = (estado, cuerpo) => ({ estado, cuerpo });
    const productos = almacen.leer();

    //READ - Obtener todos los productos
    if (metodo === 'GET' && id === undefined) {
        return responder(200, { mensaje: 'Lista de productos', datos: productos });
    }

    //CREATE - Agregar un producto
    if (metodo === 'POST' && id === undefined) {
        const { producto, error } = validar(datos);
        if (error) return responder(400, { mensaje: error });

        const creado = { id: almacen.ultimoId() + 1, ...producto };
        almacen.guardar([...productos, creado]);
        return responder(201, { mensaje: 'Producto agregado correctamente', datos: creado });
    }

    if (!['GET', 'PUT', 'DELETE'].includes(metodo) || id === undefined) {
        return responder(405, { mensaje: 'Método no permitido' });
    }

    const indice = productos.findIndex(p => p.id === Number(id));
    if (indice === -1) return responder(404, { mensaje: 'Producto no encontrado' });

    //READ - Obtener un producto por ID
    if (metodo === 'GET') return responder(200, productos[indice]);

    //DELETE - Eliminar un producto
    if (metodo === 'DELETE') {
        almacen.guardar(productos.filter((_, i) => i !== indice));
        return responder(200, { mensaje: 'Producto eliminado correctamente' });
    }

    //UPDATE - Modificar un producto
    const { producto, error } = validar(datos);
    if (error) return responder(400, { mensaje: error });

    const actualizado = { id: productos[indice].id, ...producto };
    almacen.guardar(productos.map((p, i) => i === indice ? actualizado : p));
    return responder(200, { mensaje: 'Producto actualizado correctamente', datos: actualizado });
}

// Script que la tienda carga para reemplazar la lista de data/productos.js
// con la lista que tiene la API.
function comoScript(lista) {
    return `productos.splice(0, productos.length, ...${JSON.stringify(lista)});\n`;
}

module.exports = { atender, comoScript };
