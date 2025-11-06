// ========== GESTIÓN DEL CARRITO DE COMPRAS ==========

// Función para agregar productos al carrito
function agregarAlCarrito(nombre, precio, cantidadId) {
    // Obtener la cantidad seleccionada
    const cantidadInput = document.getElementById(cantidadId);
    const cantidad = parseInt(cantidadInput.value);
    
    // Validar cantidad
    if (cantidad < 1 || cantidad > 10) {
        alert('Por favor, selecciona una cantidad entre 1 y 10');
        return;
    }
    
    // Obtener el carrito actual del localStorage (o crear uno vacío)
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    // Verificar si el producto ya existe en el carrito
    const productoExistente = carrito.find(item => item.nombre === nombre);
    
    if (productoExistente) {
        // Si existe, actualizar la cantidad
        productoExistente.cantidad += cantidad;
    } else {
        // Si no existe, agregarlo
        const nuevoProducto = {
            nombre: nombre,
            precio: precio,
            cantidad: cantidad,
            subtotal: precio * cantidad
        };
        carrito.push(nuevoProducto);
    }
    
    // Guardar el carrito actualizado en localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // Actualizar el contador del carrito en la navegación
    actualizarContadorCarrito();
    
    // Mostrar mensaje de confirmación
    alert(`✓ ${cantidad} ${nombre}(s) agregado(s) al carrito`);
    
    // Resetear la cantidad a 1
    cantidadInput.value = 1;
}

// Función para actualizar el contador del carrito (ya definida en auth.js, pero la repetimos aquí por si acaso)
function actualizarContadorCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const cantidadCarrito = document.getElementById('cantidadCarrito');
    if (cantidadCarrito) {
        let totalItems = 0;
        carrito.forEach(item => {
            totalItems += item.cantidad;
        });
        cantidadCarrito.textContent = totalItems;
    }
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    actualizarContadorCarrito();
});