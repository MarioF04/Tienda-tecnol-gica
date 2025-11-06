// ========== AUTENTICACIÓN DE USUARIO ==========

document.addEventListener('DOMContentLoaded', function() {
    
    const loginForm = document.getElementById('loginForm');
    const loginSection = document.getElementById('loginSection');
    const productosSection = document.getElementById('productosSection');
    const mensajeError = document.getElementById('mensajeError');
    
    // Verificar si el usuario ya inició sesión
    const usuarioLogueado = localStorage.getItem('usuarioLogueado');
    
    if (usuarioLogueado === 'true' && loginSection && productosSection) {
        // Si ya inició sesión, mostrar productos
        loginSection.style.display = 'none';
        productosSection.style.display = 'block';
        mostrarBienvenida();
        mostrarCarritoNav();
    }
    
    // Manejar el formulario de login
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const usuario = document.getElementById('usuario').value;
            const password = document.getElementById('password').value;
            
            // Validar credenciales
            if (usuario === 'alumno' && password === '2025') {
                // Login exitoso
                localStorage.setItem('usuarioLogueado', 'true');
                
                // Ocultar login y mostrar productos
                loginSection.style.display = 'none';
                productosSection.style.display = 'block';
                
                // Mostrar mensaje de bienvenida
                mostrarBienvenida();
                
                // Mostrar carrito en navegación
                mostrarCarritoNav();
                
                // Scroll hacia arriba
                window.scrollTo(0, 0);
            } else {
                // Login fallido
                mensajeError.style.display = 'block';
                document.getElementById('usuario').value = '';
                document.getElementById('password').value = '';
            }
        });
    }
});

// Función para mostrar mensaje de bienvenida
function mostrarBienvenida() {
    const bienvenidaUsuario = document.getElementById('bienvenidaUsuario');
    if (bienvenidaUsuario) {
        const datosUsuario = localStorage.getItem('usuarioRegistrado');
        if (datosUsuario) {
            const usuario = JSON.parse(datosUsuario);
            bienvenidaUsuario.textContent = `¡Bienvenido, ${usuario.nombre}! 🎉`;
        } else {
            bienvenidaUsuario.textContent = '¡Bienvenido a nuestra tienda! 🎉';
        }
    }
}

// Función para mostrar el carrito en la navegación
function mostrarCarritoNav() {
    const carritoNav = document.getElementById('carritoNav');
    if (carritoNav) {
        carritoNav.style.display = 'block';
        actualizarContadorCarrito();
    }
}

// Función para actualizar el contador del carrito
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