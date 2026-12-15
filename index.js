// API de productos de PakaModa (en tu computadora)
const express = require('express');
const path = require('path');
const { leer, ultimoId, guardar } = require('./tienda-ropa/api/_productos-store');
const { atender, comoScript } = require('./tienda-ropa/api/_operaciones');

function crearApp(rutaDatos) {
    const app = express();

    // Aquí los cambios sí se guardan en el archivo
    const almacen = {
        leer: () => leer(rutaDatos),
        ultimoId: () => ultimoId(rutaDatos),
        guardar: lista => guardar(rutaDatos, lista)
    };

    const responder = (req, res) => {
        const { estado, cuerpo } = atender(
            { metodo: req.method, id: req.params.id, datos: req.body }, almacen);
        res.status(estado).json(cuerpo);
    };

    //Middleware para recibir JSON
    app.use(express.json());
    app.use(express.static(path.join(__dirname, 'tienda-ropa')));

    app.get('/productos-actuales.js', (req, res) => {
        res.type('js').send(comoScript(leer(rutaDatos)));
    });

    app.route('/productos').get(responder).post(responder);
    app.route('/productos/:id').get(responder).put(responder).delete(responder);

    //Errores (JSON mal formado o fallo al leer o guardar)
    app.use((error, req, res, next) => {
        console.error(error);
        res.status(error.status || 500).json({ mensaje: 'No se pudo completar la operación' });
    });

    return app;
}

//Iniciar servidor (solo accesible desde esta computadora)
if (require.main === module) {
    const rutaDatos = path.join(__dirname, 'tienda-ropa/data/productos.js');
    crearApp(rutaDatos).listen(3000, '127.0.0.1', error => {
        if (error) throw error;
        console.log('Panel en http://localhost:3000/panel.html');
    });
}

module.exports = { crearApp };
