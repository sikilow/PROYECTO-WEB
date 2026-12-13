// API de productos de PakaModa
const express = require('express');
const path = require('path');
const { leer, ultimoId, guardar, validar } = require('./productos-store');

function crearApp(rutaDatos) {
    const app = express();

    //Middleware para recibir JSON
    app.use(express.json());
    app.use(express.static(path.join(__dirname, 'tienda-ropa')));

    const noEncontrado = res =>
        res.status(404).json({ mensaje: 'Producto no encontrado' });

    //READ - Obtener todos los productos
    app.get('/productos', (req, res) => {
        res.json({ mensaje: 'Lista de productos', datos: leer(rutaDatos) });
    });

    //READ - Obtener un producto por ID
    app.get('/productos/:id', (req, res) => {
        const producto = leer(rutaDatos).find(p => p.id === Number(req.params.id));
        if (!producto) return noEncontrado(res);
        res.json(producto);
    });

    //CREATE - Agregar un producto
    app.post('/productos', (req, res) => {
        const { producto, error } = validar(req.body);
        if (error) return res.status(400).json({ mensaje: error });

        const productos = leer(rutaDatos);
        const id = ultimoId(rutaDatos) + 1;
        const creado = { id, ...producto };

        productos.push(creado);
        guardar(rutaDatos, productos);

        res.status(201).json({ mensaje: 'Producto agregado correctamente', datos: creado });
    });

    //UPDATE - Modificar un producto
    app.put('/productos/:id', (req, res) => {
        const productos = leer(rutaDatos);
        const indice = productos.findIndex(p => p.id === Number(req.params.id));
        if (indice === -1) return noEncontrado(res);

        const { producto, error } = validar(req.body);
        if (error) return res.status(400).json({ mensaje: error });

        productos[indice] = { id: productos[indice].id, ...producto };
        guardar(rutaDatos, productos);

        res.json({ mensaje: 'Producto actualizado correctamente', datos: productos[indice] });
    });

    //DELETE - Eliminar un producto
    app.delete('/productos/:id', (req, res) => {
        const productos = leer(rutaDatos);
        const indice = productos.findIndex(p => p.id === Number(req.params.id));
        if (indice === -1) return noEncontrado(res);

        productos.splice(indice, 1);
        guardar(rutaDatos, productos);

        res.json({ mensaje: 'Producto eliminado correctamente' });
    });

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
