/* Cargar la información de los productos */
const productos = [
  {
    nombre: 'Devil May Cry',
    descripcion: 'Juego frenético de acción y demonios.',
    precio: 599.99,
    imagen: 'img1.jpg'
  },
  {
    nombre: 'Black Ops 2',
    descripcion: 'Juego de disparos con modo campaña y multijugador.',
    precio: 899.99,
    imagen: 'img2.jpg'
  },
  {
    nombre: 'NFS Heat',
    descripcion: 'Juego de carreras callejeras en un mundo abierto.',
    precio: 1200.00,
    imagen: 'img3.jpg'
  },
  {
    nombre: 'Overwatch 2',
    descripcion: 'Juego de disparos en equipo, secuela del popular Overwatch.',
    precio: 149.99,
    imagen: 'img4.jpg'
  }
];

/* Crear las tarjetas mediante la función crearTarjetaProducto */
const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
  const card = document.createElement('div');
  card.className = 'producto-card';

  const imagen = document.createElement('img');
  imagen.src = producto.imagen;
  imagen.alt = producto.nombre;

  const titulo = document.createElement('h2');
  titulo.textContent = producto.nombre;

  const descripcion = document.createElement('p');
  descripcion.textContent = producto.descripcion;

  const precio = document.createElement('span');
  precio.className = 'precio';
  precio.textContent = '$' + producto.precio.toFixed(2);

  const boton = document.createElement('button');
  boton.className = 'btn-comprar';
  boton.textContent = 'Comprar';

  card.appendChild(imagen);
  card.appendChild(titulo);
  card.appendChild(descripcion);
  card.appendChild(precio);
  card.appendChild(boton);

  return card;
}

/* Renderizar catálogo */
function renderizarCatalogo() {
  productos.forEach(producto => {
    const tarjeta = crearTarjetaProducto(producto);
    catalogo.appendChild(tarjeta);
  });
}

/* Cargar al iniciar */
window.onload = renderizarCatalogo;
