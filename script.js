document.addEventListener('DOMContentLoaded', () => {
    // --- Elementos del DOM ---
    const carritoItemsContainer = document.getElementById('carrito-items');
    const totalElement = document.getElementById('total');
    const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
    const productosGrid = document.querySelector('.productos-grid');
    const serviciosGrid = document.querySelector('.servicios-grid');

    const metodoPagoSelect = document.getElementById('metodoPago');
    const mostrarEnvioBtn = document.getElementById('mostrar-envio');
    const mensajePagoElement = document.getElementById('mensajePago');
    const pagoContainer = document.querySelector('.pago-container');

    const datosEnvioSection = document.getElementById('datos-envio');
    const formEnvio = document.getElementById('form-envio');
    const finalizarCompraBtn = document.getElementById('finalizar-compra');

    // --- Carrito de Compras (Array) ---
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    // --- Funciones del Carrito ---

    function guardarCarritoEnLocalStorage() {
        localStorage.setItem('carrito', JSON.stringify(carrito));
    }

    function mostrarCarrito() {
        carritoItemsContainer.innerHTML = '';
        let total = 0;

        if (carrito.length === 0) {
            carritoItemsContainer.innerHTML = '<p>El carrito está vacío.</p>';
        } else {
            carrito.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.classList.add('carrito-item');
                itemElement.innerHTML = `
                    <img src="${item.imagen || 'https://via.placeholder.com/60'}" alt="${item.nombre}">
                    <div class="info">
                        <h4>${item.nombre}</h4>
                        <p>${item.cantidad} x $${item.precio.toLocaleString('es-CO')}</p>
                    </div>
                    <button class="btn-eliminar" data-id="${item.id}">X</button>
                `;
                carritoItemsContainer.appendChild(itemElement);
                total += item.precio * item.cantidad;
            });
        }
        totalElement.textContent = `Total: $${total.toLocaleString('es-CO')}`;

        // Mostrar u ocultar secciones de pago/envío si el carrito está vacío o tiene ítems
        if (carrito.length > 0) {
            pagoContainer.classList.remove('oculto');
            pagoContainer.classList.add('visible');
        } else {
            pagoContainer.classList.remove('visible');
            pagoContainer.classList.add('oculto');
            datosEnvioSection.classList.remove('visible');
            datosEnvioSection.classList.add('oculto');
        }
    }

    function agregarAlCarrito(e) {
        if (e.target.classList.contains('btn-comprar')) {
            const productoElement = e.target.closest('.producto');
            const id = e.target.dataset.id;
            const nombre = e.target.dataset.nombre;
            const precio = parseFloat(e.target.dataset.precio);
            const imagen = productoElement.querySelector('img') ? productoElement.querySelector('img').src : 'https://via.placeholder.com/60';

            const itemExistente = carrito.find(item => item.id === id);

            if (itemExistente) {
                itemExistente.cantidad++;
            } else {
                carrito.push({ id, nombre, precio, imagen, cantidad: 1 });
            }
            guardarCarritoEnLocalStorage();
            mostrarCarrito();
            alert(`"${nombre}" añadido al carrito.`);
        }
    }

    function eliminarDelCarrito(e) {
        if (e.target.classList.contains('btn-eliminar')) {
            const idEliminar = e.target.dataset.id;
            carrito = carrito.filter(item => item.id !== idEliminar);
            guardarCarritoEnLocalStorage();
            mostrarCarrito();
        }
    }

    function vaciarCarrito() {
        carrito = [];
        guardarCarritoEnLocalStorage();
        mostrarCarrito();
        alert('El carrito ha sido vaciado.');
    }

    // --- Funciones de Flujo de Compra ---

    function seleccionarMetodoPago() {
        const metodo = metodoPagoSelect.value;
        if (metodo === "") {
            mensajePagoElement.textContent = 'Por favor, selecciona un método de pago.';
            mensajePagoElement.style.color = '#e74c3c';
            datosEnvioSection.classList.remove('visible');
            datosEnvioSection.classList.add('oculto');
            return false;
        } else {
            mensajePagoElement.textContent = `Has seleccionado ${metodo}.`;
            mensajePagoElement.style.color = '#2ecc71';
            return true;
        }
    }

    function mostrarSeccionEnvio() {
        if (seleccionarMetodoPago()) {
            datosEnvioSection.classList.remove('oculto');
            datosEnvioSection.classList.add('visible');
        }
    }

    function finalizarCompra(e) {
        e.preventDefault();

        if (!seleccionarMetodoPago()) {
            alert('Por favor, selecciona un método de pago antes de finalizar la compra.');
            return;
        }

        const nombre = document.getElementById('nombre').value;
        const direccion = document.getElementById('direccion').value;
        const ciudad = document.getElementById('ciudad').value;
        const telefono = document.getElementById('telefono').value;
        const correo = document.getElementById('correo').value;

        if (!nombre || !direccion || !ciudad || !telefono || !correo) {
            alert('Por favor, rellena todos los datos de envío.');
            return;
        }

        const metodoSeleccionado = metodoPagoSelect.value;
        const totalPagar = totalElement.textContent; // Por ejemplo, "Total: $150.000"

        // --- SIMULACIÓN DE REDIRECCIÓN A PÁGINA DE PAGO ---
        let urlSimulada = '';
        let mensajeRedireccion = '';

        switch (metodoSeleccionado) {
            case 'nu':
                // URL simulada o mensaje. En un caso real, sería la URL de la API de Nu.
                urlSimulada = 'https://www.nu.com.co/app/'; // Una URL de ejemplo
                mensajeRedireccion = `Redirigiendo a la plataforma de Nu para procesar el pago de ${totalPagar}...`;
                break;
            case 'bancolombia':
                // URL simulada. En un caso real, sería la URL de la pasarela de Bancolombia.
                urlSimulada = 'https://www.bancolombia.com/personas'; // Una URL de ejemplo
                mensajeRedireccion = `Redirigiendo a la pasarela de Bancolombia para procesar el pago de ${totalPagar}...`;
                break;
            case 'nequi':
                // URL simulada. En un caso real, sería la URL de la pasarela de Nequi.
                urlSimulada = 'https://www.nequi.com.co/'; // Una URL de ejemplo
                mensajeRedireccion = `Redirigiendo a Nequi para procesar el pago de ${totalPagar}...`;
                break;
            default:
                urlSimulada = '';
                mensajeRedireccion = 'Método de pago no reconocido. Contacta al soporte.';
        }

        alert(mensajeRedireccion);

        if (urlSimulada) {
            // Esto SIMULA la redirección. En un entorno real, estarías llamando a tu backend
            // para que este genere la URL de redirección segura de la pasarela de pago.
            window.open(urlSimulada, '_blank'); // Abre en una nueva pestaña
        }

        // Después de la "redirección", o si no hay URL, se podría limpiar el carrito
        // Nota: En un flujo real, el carrito solo se vacía DESPUÉS de una confirmación
        // exitosa del pago por parte de la pasarela (callback o webhook a tu servidor).
        // Aquí lo hacemos por simplicidad de la simulación.
        setTimeout(() => { // Un pequeño retraso para que el usuario vea el alert antes de vaciar
            carrito = [];
            guardarCarritoEnLocalStorage();
            mostrarCarrito();
            formEnvio.reset();
            metodoPagoSelect.value = "";
            mensajePagoElement.textContent = '';

            pagoContainer.classList.remove('visible');
            pagoContainer.classList.add('oculto');
            datosEnvioSection.classList.remove('visible');
            datosEnvioSection.classList.add('oculto');
            alert('Tu orden ha sido procesada. Por favor, completa el pago en la ventana que se abrió (simulada).');
        }, 1000); // 1 segundo de retraso
    }

    // --- Event Listeners ---
    if (productosGrid) productosGrid.addEventListener('click', agregarAlCarrito);
    if (serviciosGrid) serviciosGrid.addEventListener('click', agregarAlCarrito);
    if (carritoItemsContainer) carritoItemsContainer.addEventListener('click', eliminarDelCarrito);
    if (vaciarCarritoBtn) vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    if (mostrarEnvioBtn) mostrarEnvioBtn.addEventListener('click', mostrarSeccionEnvio);
    if (finalizarCompraBtn) finalizarCompraBtn.addEventListener('click', finalizarCompra);
    if (metodoPagoSelect) metodoPagoSelect.addEventListener('change', seleccionarMetodoPago);

    // --- Inicialización ---
    mostrarCarrito();
});