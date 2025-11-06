// ========== MANEJO DEL FORMULARIO DE REGISTRO ==========

// Esperar a que la página cargue completamente
document.addEventListener('DOMContentLoaded', function() {
    
    // Obtener el formulario de registro
    const registroForm = document.getElementById('registroForm');
    
    // Si estamos en la página de registro
    if (registroForm) {
        registroForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Evitar que el formulario se envíe de forma tradicional
            
            // Obtener los valores del formulario
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const telefono = document.getElementById('telefono').value;
            const direccion = document.getElementById('direccion').value;
            const departamento = document.getElementById('departamento').value;
            
            // Obtener el género seleccionado (radio button)
            const generoSeleccionado = document.querySelector('input[name="genero"]:checked');
            const genero = generoSeleccionado ? generoSeleccionado.value : 'No especificado';
            
            // Obtener los intereses seleccionados (checkboxes)
            const interesesCheckboxes = document.querySelectorAll('input[name="intereses"]:checked');
            const intereses = [];
            interesesCheckboxes.forEach(function(checkbox) {
                intereses.push(checkbox.value);
            });
            const interesesTexto = intereses.length > 0 ? intereses.join(', ') : 'Ninguno';
            
            // Guardar los datos en localStorage para usarlos después
            const datosUsuario = {
                nombre: nombre,
                email: email,
                telefono: telefono,
                direccion: direccion,
                departamento: departamento,
                genero: genero,
                intereses: interesesTexto
            };
            
            localStorage.setItem('usuarioRegistrado', JSON.stringify(datosUsuario));
            
            // Mostrar los datos en la página
            const datosUsuarioDiv = document.getElementById('datosUsuario');
            datosUsuarioDiv.innerHTML = `
                <p><strong>Nombre:</strong> ${nombre}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Teléfono:</strong> ${telefono}</p>
                <p><strong>Dirección:</strong> ${direccion}</p>
                <p><strong>Departamento:</strong> ${departamento}</p>
                <p><strong>Género:</strong> ${genero}</p>
                <p><strong>Intereses:</strong> ${interesesTexto}</p>
            `;
            
            // Ocultar el formulario y mostrar el mensaje de éxito
            registroForm.style.display = 'none';
            document.getElementById('mensajeRegistro').style.display = 'block';
            
            // Scroll hacia arriba para ver el mensaje
            window.scrollTo(0, 0);
        });
    }
});