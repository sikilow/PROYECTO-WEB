// API de productos en Vercel.
// Vercel no deja escribir archivos, así que los cambios se quedan en memoria:
// son temporales y se pierden cuando Vercel reinicia la función.
const path = require('path');
const { leer, ultimoId } = require('./_productos-store');
const { atender, comoScript } = require('./_operaciones');

const rutaDatos = path.join(__dirname, '..', 'data', 'productos.js');
let lista = leer(rutaDatos);
let marca = ultimoId(rutaDatos);

const almacen = {
    leer: () => lista,
    ultimoId: () => marca,
    guardar(nueva) {
        lista = nueva;
        marca = Math.max(marca, ...nueva.map(p => p.id));
    }
};

module.exports = (req, res) => {
    res.setHeader('Cache-Control', 'no-store');

    if (req.method === 'GET' && req.query.formato === 'js') {
        res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
        return res.status(200).send(comoScript(lista));
    }

    // Para agregar, editar o eliminar se pide la contraseña del panel
    if (req.method !== 'GET') {
        const clave = process.env.CLAVE_PANEL;
        if (!clave) {
            return res.status(503).json({ mensaje: 'Falta configurar CLAVE_PANEL en Vercel' });
        }
        if (req.headers['x-clave'] !== encodeURIComponent(clave)) {
            return res.status(401).json({ mensaje: 'Contraseña incorrecta' });
        }
    }

    let datos;
    try {
        datos = req.body;
    } catch {
        return res.status(400).json({ mensaje: 'No se pudo completar la operación' });
    }

    const { estado, cuerpo } = atender({ metodo: req.method, id: req.query.id, datos }, almacen);
    res.status(estado).json(cuerpo);
};
