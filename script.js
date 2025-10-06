// JavaScript para el formulario del Club de Ciencias

// Espera a que el DOM haya cargado completamente antes de ejecutar cualquier lógica
document.addEventListener('DOMContentLoaded', function() {
    // Referencia al formulario por su id
    const form = document.getElementById('registroForm');
    // Input selector de color
    const colorInput = document.getElementById('color');
    // Span donde se muestra el texto del color elegido
    const colorText = document.getElementById('colorText');
    // Contenedor del mensaje de éxito (se muestra al validar correctamente)
    const successMessage = document.getElementById('successMessage');
    // Contenedor donde se inyecta el resumen de los datos enviados
    const resumenDatos = document.getElementById('resumenDatos');

    // --- Actualizar texto del color en tiempo real ---
    // Cuando el usuario selecciona un color, actualiza el texto y su color visual
    colorInput.addEventListener('input', function() {
        // Muestra el valor hexadecimal del color elegido
        colorText.textContent = this.value;
        // Cambia el color del texto para que coincida con el color elegido
        colorText.style.color = this.value;
    });

    // --- Validar formulario al enviar ---
    // Escucha el evento submit del formulario
    form.addEventListener('submit', function(e) {
        // Evita que el formulario se envíe y recargue la página por defecto
        e.preventDefault();
        
        // Limpia/oculta todos los mensajes de error visibles y oculta el mensaje de éxito
        resetErrors();
        
        // Bandera que indica si todo pasó la validación
        let isValid = true;
        
        // --- Validar nombre ---
        // Obtiene el valor del input nombre y elimina espacios al inicio/fin
        const nombre = document.getElementById('nombre').value.trim();
        // Si el nombre está vacío, muestra el error y marca como inválido
        if (nombre === '') {
            showError('errorNombre');
            isValid = false;
        }
        
        // --- Validar grado ---
        // Obtiene el valor seleccionado en el <select> grado
        const grado = document.getElementById('grado').value;
        // Si no se seleccionó grado (cadena vacía), muestra error y marca como inválido
        if (grado === '') {
            showError('errorGrado');
            isValid = false;
        }
        
        // --- Validar ciencias (checkboxes) ---
        // Selecciona todos los checkboxes marcados con name="ciencia"
        const ciencias = document.querySelectorAll('input[name="ciencia"]:checked');
        // Si no hay ninguno marcado, muestra error y marca como inválido
        if (ciencias.length === 0) {
            showError('errorCiencia');
            isValid = false;
        }
        
        // --- Validar mensaje ---
        // Obtiene el texto del textarea mensaje y recorta espacios
        const mensaje = document.getElementById('mensaje').value.trim();
        // Si está vacío, muestra el error y marca como inválido
        if (mensaje === '') {
            showError('errorMensaje');
            isValid = false;
        }
        
        // --- Si todo es válido, muestra el bloque de éxito y el resumen ---
        if (isValid) {
            // Construye y muestra el resumen con los datos capturados
            mostrarResumen(nombre, grado, ciencias, colorInput.value, mensaje);
            // Muestra el contenedor de éxito
            successMessage.style.display = 'block';
            
            // Lanza el efecto visual de confeti
            lanzarConfeti();
            
            // Hace scroll suave hasta el mensaje de éxito
            successMessage.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Muestra un mensaje de error específico recibiendo su id (p.ej. 'errorNombre')
    function showError(errorId) {
        document.getElementById(errorId).style.display = 'block';
    }

    // Oculta todos los mensajes de error y también el mensaje de éxito
    function resetErrors() {
        // Selecciona todos los elementos con clase .error
        const errors = document.querySelectorAll('.error');
        // Recorre cada error y lo oculta
        errors.forEach(error => {
            error.style.display = 'none';
        });
        // Asegura que el mensaje de éxito no quede visible tras reintentos
        successMessage.style.display = 'none';
    }

    // Construye el resumen de datos y lo inserta en el DOM
    function mostrarResumen(nombre, grado, ciencias, color, mensaje) {
        // Convierte la NodeList de checkboxes marcados en sus etiquetas legibles con emoji
        const cienciasTexto = Array.from(ciencias).map(cb => {
            // Mapa de valores -> texto con emoji
            const labels = {
                'biologia': '🌱 Biología',
                'quimica': '🧪 Química', 
                'fisica': '⚡ Física',
                'astronomia': '🌟 Astronomía',
                'geologia': '🪨 Geología'
            };
            // Devuelve el texto correspondiente al value del checkbox
            return labels[cb.value];
        // Une todas las etiquetas con coma y espacio
        }).join(', ');

        // Inserta HTML con los datos capturados; el color se muestra coloreado
        resumenDatos.innerHTML = `
            <p><strong>Nombre:</strong> ${nombre}</p>
            <p><strong>Grado:</strong> ${grado}</p>
            <p><strong>Ciencias favoritas:</strong> ${cienciasTexto}</p>
            <p><strong>Color favorito:</strong> <span style="color:${color}">${color}</span></p>
            <p><strong>Mensaje:</strong> "${mensaje}"</p>
        `;
    }

    // --- Validación en tiempo real ---
    // Añade un listener de entrada a todos los inputs/selects/textareas
    document.querySelectorAll('input, select, textarea').forEach(element => {
        element.addEventListener('input', function() {
            // Construye el id del error a partir del name (p.ej. 'nombre' -> 'errorNombre')
            const errorId = 'error' + this.name.charAt(0).toUpperCase() + this.name.slice(1);
            // Si existe un contenedor de error para ese campo, lo oculta al empezar a escribir/seleccionar
            if (document.getElementById(errorId)) {
                document.getElementById(errorId).style.display = 'none';
            }
        });
    });

    // --- Efecto de confeti ---
    function lanzarConfeti() {
        // Paleta de colores para los trozos de confeti
        const colores = ['#4a6fc7', '#6a4c93', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6'];
        // Cantidad total de piezas de confeti a crear
        const confetiCount = 150;
        
        // Crea confetis de forma escalonada usando setTimeout
        for (let i = 0; i < confetiCount; i++) {
            setTimeout(() => {
                // Crea un div que representará una pieza de confeti
                const confeti = document.createElement('div');
                // Define estilos inline del confeti (posición, tamaño, color, animación, etc.)
                confeti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${colores[Math.floor(Math.random() * colores.length)]};
                    top: -10px;
                    left: ${Math.random() * 100}vw;
                    border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                    animation: confeti-caida ${Math.random() * 3 + 2}s linear forwards;
                    z-index: 1000;
                    pointer-events: none;
                `;
                
                // Inserta el confeti en el body para que aparezca en pantalla
                document.body.appendChild(confeti);
                
                // Programa su eliminación tras 5 segundos para no saturar el DOM
                setTimeout(() => {
                    confeti.remove();
                }, 5000);
            // Retrasa cada creación 20ms para un efecto progresivo
            }, i * 20*
