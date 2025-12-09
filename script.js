let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorProductos = document.querySelector("#productos .tarjetas-producto");
const contadorCarrito = document.getElementById("contador-carrito");
const panelCarrito = document.getElementById("panel-carrito");
const listaCarrito = document.getElementById("lista-carrito");

// =======================
//  CARGAR PRODUCTOS DESDE JSON
// =======================
async function cargarProductos() {
    const response = await fetch("productos.json");
    const productos = await response.json();
    mostrarProductos(productos);
}

function mostrarProductos(lista) {
    contenedorProductos.innerHTML = "";

    lista.forEach(prod => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <img src="${prod.imagen}" alt="${prod.nombre}">
            <h4 class="nombre-producto">${prod.nombre}</h4>
            <p class="precio">$${prod.precio}</p>
            <button onclick="agregarAlCarrito(${prod.id}, '${prod.nombre}', ${prod.precio}, '${prod.imagen}')">
                <i class="fas fa-cart-plus"></i> Agregar al carrito
            </button>
        `;

        contenedorProductos.appendChild(tarjeta);
    });
}

// =======================
//  CARRITO
// =======================
function agregarAlCarrito(id, nombre, precio, imagen) {
    const existe = carrito.find(item => item.id === id);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({ id, nombre, precio, imagen, cantidad: 1 });
    }

    guardarCarrito();
    actualizarContador();
    renderCarrito();
}

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function actualizarContador() {
    const total = carrito.reduce((acc, p) => acc + p.cantidad, 0);
    contadorCarrito.textContent = total;
}

function renderCarrito() {
    listaCarrito.innerHTML = "";

    carrito.forEach(prod => {
        const div = document.createElement("div");

        div.innerHTML = `
            <strong>${prod.nombre}</strong><br>
            Cantidad: ${prod.cantidad}<br>
            Precio: $${prod.precio * prod.cantidad}
        `;

        listaCarrito.appendChild(div);
    });
}

// =======================
//  PANEL DEL CARRITO
// =======================
document.querySelector(".carrito-icono").addEventListener("click", () => {
    panelCarrito.classList.add("mostrar");
});

document.getElementById("cerrar-carrito").addEventListener("click", () => {
    panelCarrito.classList.remove("mostrar");
});

document.getElementById("vaciar-carrito").addEventListener("click", () => {
    carrito = [];
    guardarCarrito();
    actualizarContador();
    renderCarrito();
});

// =======================
//  INICIO
// =======================
cargarProductos();
actualizarContador();
renderCarrito();
