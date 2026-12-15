// URL de la API de Productos
const apiURL = '/productos';

// Las mismas categorías y subcategorías que usa catalogo.js
const categorias = {
  mujer: ['blusas-tops', 'pantalones-jeans', 'vestidos-faldas', 'chamarras-conjuntos'],
  zapatos: ['tenis', 'tacones', 'sandalias'],
  accesorios: ['bolsas', 'joyeria', 'lentes']
};

let productos = [];


// Metodo GET para obtener productos de la API
async function obtenerProductos() {
  try {
    const data = await solicitar(apiURL);
    productos = data.datos;
    mostrarProductos();

  } catch (error) {
    mostrarError(error);
  }
}


// Metodo POST/PUT para crear o actualizar productos de la API
async function guardarProducto(evento) {

  evento.preventDefault();
  mostrarError();

  const id = document.getElementById('productoId').value;

  const nombre = document.getElementById('nombre').value.trim();
  const categoria = document.getElementById('categoria').value;
  const subcategoria = document.getElementById('subcategoria').value;
  const precio = parseFloat(document.getElementById('precio').value);
  const tallas = document.getElementById('tallas').value.split(',').map(t => t.trim()).filter(Boolean);
  const imagen = document.getElementById('imagen').value.trim();
  const descripcion = document.getElementById('descripcion').value.trim();
  const nuevo = document.getElementById('nuevo').checked;

  const btnGuardar = document.getElementById('btnGuardar');
  btnGuardar.disabled = true;

  try {
    await solicitar(id ? `${apiURL}/${id}` : apiURL, {
      method: id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre, categoria, subcategoria, precio, tallas, imagen, descripcion, nuevo
      })
    });

    limpiarCampos();
    await obtenerProductos();

  } catch (error) {
    mostrarError(error);
  } finally {
    btnGuardar.disabled = false;
  }
}


// Metodo para eliminar productos de la API
async function eliminarProducto(id) {

  const producto = productos.find(p => p.id === id);
  if (!confirm(`¿Estás seguro de eliminar «${producto.nombre}»?`)) return;

  mostrarError();

  try {
    await solicitar(`${apiURL}/${id}`, {
      method: 'DELETE'
    });

    if (document.getElementById('productoId').value === String(id)) limpiarCampos();
    await obtenerProductos();

  } catch (error) {
    mostrarError(error);
  }
}


// Metodo para consultar productos por ID para la actualizacion
async function actualizarProducto(id) {
  try {
    const producto = await solicitar(`${apiURL}/${id}`);

    document.getElementById('productoId').value = producto.id;
    document.getElementById('nombre').value = producto.nombre;
    document.getElementById('categoria').value = producto.categoria;
    llenarSubcategorias();
    document.getElementById('subcategoria').value = producto.subcategoria;
    document.getElementById('precio').value = producto.precio;
    document.getElementById('tallas').value = producto.tallas.join(', ');
    document.getElementById('imagen').value = producto.imagen;
    document.getElementById('descripcion').value = producto.descripcion;
    document.getElementById('nuevo').checked = producto.nuevo;

    document.getElementById('titulo-formulario').textContent = 'Editar producto';
    document.getElementById('btnGuardar').textContent = 'Guardar cambios';
    document.getElementById('btnCancelar').style.display = 'inline-block';

    window.scrollTo(0, 0);

  } catch (error) {
    mostrarError(error);
  }
}


// Metodo para limpiar el formulario
function limpiarCampos() {

  document.getElementById('formulario').reset();
  document.getElementById('productoId').value = '';
  llenarSubcategorias();

  document.getElementById('titulo-formulario').textContent = 'Agregar producto';
  document.getElementById('btnGuardar').textContent = 'Crear Producto';
  document.getElementById('btnCancelar').style.display = 'none';
}


// Metodo para mostrar las tarjetas de productos (con el filtro del buscador)
function mostrarProductos() {

  const texto = document.getElementById('buscar').value.trim().toLowerCase();
  const visibles = productos.filter(p => p.nombre.toLowerCase().includes(texto));

  const productosDiv = document.getElementById('productos');
  productosDiv.replaceChildren();

  if (visibles.length === 0) {
    productosDiv.textContent = 'No hay productos para mostrar.';
    return;
  }

  visibles.forEach(producto => {
    const div = document.createElement('div');
    div.className = 'producto';

    div.innerHTML = `
                <img alt="">
                <h3></h3>
                <p><strong>Categoría:</strong> <span></span></p>
                <p><strong>Precio:</strong> <span></span></p>
                <p><strong>Tallas:</strong> <span></span></p>

                <div class="card-buttons">
                    <button onclick="actualizarProducto(${producto.id})">
                        Actualizar
                    </button>

                    <button class="delete" onclick="eliminarProducto(${producto.id})">
                        Eliminar
                    </button>
                </div>
            `;

    // Los datos se ponen como texto para que no se interpreten como HTML
    div.querySelector('h3').textContent = producto.nombre;
    const [categoria, precio, tallas] = div.querySelectorAll('span');
    categoria.textContent = `${producto.categoria} / ${producto.subcategoria}`;
    precio.textContent = `$${producto.precio}`;
    tallas.textContent = producto.tallas.join(', ') || 'No aplica';

    const imagen = div.querySelector('img');
    if (producto.imagen) {
      // Las rutas se guardan relativas a la carpeta pages/
      imagen.src = producto.imagen.replace(/^\.\.\//, '');
    } else {
      imagen.replaceWith(Object.assign(document.createElement('div'), {
        className: 'sin-imagen',
        textContent: 'Sin imagen'
      }));
    }

    productosDiv.appendChild(div);
  });
}


// Metodo para hacer las peticiones y avisar si fallan
async function solicitar(url, opciones = {}) {
  let res;
  try {
    const clave = encodeURIComponent(sessionStorage.getItem('clavePanel') || '');
    res = await fetch(url, { ...opciones, headers: { ...opciones.headers, 'x-clave': clave } });
  } catch {
    throw new Error('No hay conexión con el servidor. Ejecuta "npm start" y abre http://localhost:3000/panel.html');
  }

  const data = await res.json().catch(() => ({}));

  // En Vercel se pide una contraseña para modificar productos
  if (res.status === 401) {
    const nueva = prompt(`${data.mensaje}. Escribe la contraseña del panel:`);
    if (nueva) {
      sessionStorage.setItem('clavePanel', nueva);
      return solicitar(url, opciones);
    }
  }
  if (!res.ok) throw new Error(data.mensaje || 'No se pudo completar la operación.');

  return data;
}


// Metodo para mostrar (o limpiar) el mensaje de error
function mostrarError(error) {
  document.getElementById('mensaje').textContent = error ? error.message : '';
}


// Metodo para llenar las subcategorias segun la categoria
function llenarSubcategorias() {
  const categoria = document.getElementById('categoria').value;
  document.getElementById('subcategoria').replaceChildren(
    ...categorias[categoria].map(nombre => new Option(nombre))
  );
}


// Metodo para obtener productos al iniciar la aplicacion
document.getElementById('categoria').append(
  ...Object.keys(categorias).map(nombre => new Option(nombre))
);
llenarSubcategorias();
obtenerProductos();
