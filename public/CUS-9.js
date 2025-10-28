$(document).ready(function() {
 nombreAdministrador();
 verificarProducto();
 subirImagen();    
 guardarProducto();
 
  });

  function nombreAdministrador() {
    const token = localStorage.getItem('token');
    
    if (!token) {
        console.error('No token found');
        return;
    } 
    
    fetch('/nombreUsuario', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error al obtener la información del administrador');
        }
        return response.json();
    })
    .then(data => {
        if (data.nombre) {
            $('#administrador').text(`    Administrador: ${data.nombre}`);

            // Obtener la fecha actual y mostrarla
            const fecha = new Date();
            const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
            const fechaActual = fecha.toLocaleDateString('es-ES', opciones);
            $('#fecha').text(`  Fecha: ${fechaActual}`);
        }
    })
    .catch(error => {
        console.error('Error:', error);
    });
}


function verificarProducto(){
  $('#btnVerificar').on('click', function() {
    const productoId = $('#productoId').val().trim();
    const token = localStorage.getItem('token');

    if (!productoId) {
      alert('Por favor, ingresa un ID o nombre de producto');
      return;
    }

    if (!token) {
      alert('No estás autenticado. Inicia sesión primero.');
      return;
    }

    fetch(`/verificar-producto/${productoId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        $('#nombreProducto').val(data.producto.nombre);
        $('#marcaProducto').val(data.producto.marca);
        $('#precioProducto').val(data.producto.precio);
        $('#cantidadProducto').val(data.producto.cantidad);
        $('#tallaProducto').val(data.producto.talla); // Mostrar la talla
    
        // Mostrar la imagen
        const imgHtml = `<img src="${data.producto.imagen}" alt="${data.producto.nombre}" class="img-fluid">`;
        $('.cuadro-imagen').html(imgHtml);
      } else {
        alert(data.message || 'Producto no encontrado');
      }
    })
    .catch(error => {
      console.error('Error al verificar producto:', error);
      alert('Error en la verificación, intenta de nuevo');
    });
  });
}

function subirImagen(){
  $('#imagenProducto').on('change', function() {
    const file = this.files[0];
    if (file) {
        const fileName = file.name;
        $('#file-chosen').text(fileName); // Mostrar el nombre del archivo

        // Crear una URL temporal para mostrar la imagen seleccionada
        const reader = new FileReader();
        reader.onload = function(e) {
            $('#cuadroImagen').html(`<img src="${e.target.result}" alt="${fileName}" class="img-fluid">`);
            
            // Limpiar los campos de verificar, producto, marca, cantidad y precio
            $('#productoId').val('');
            $('#nombreProducto').val('');
            $('#marcaProducto').val('');
            $('#tallaProducto').val('');
            $('#precioProducto').val('');
            $('#cantidadProducto').val('');
        };
        reader.readAsDataURL(file); // Convertir el archivo a una URL de datos
    } else {
        $('#file-chosen').text('Ningún archivo seleccionado');
        $('#cuadroImagen').empty(); // Limpiar el cuadro de imagen

        // Limpiar los campos cuando no hay archivo
        $('#productoId').val('');
        $('#nombreProducto').val('');
        $('#marcaProducto').val('');
        $('#tallaProducto').val('');
        $('#precioProducto').val('');
        $('#cantidadProducto').val('');
    }
});
}

function guardarProducto(){
  $('#btnGuardar').click(function(e) {
    e.preventDefault(); // Prevenir el comportamiento por defecto del formulario

    const formData = new FormData(); // Crear un objeto FormData

    // Obtener datos del formulario
    const nombreProducto = $('#nombreProducto').val();
    const marcaProducto = $('#marcaProducto').val();
    const tallaProducto = $('#tallaProducto').val();
    const cantidadProducto = $('#cantidadProducto').val();
    const precioProducto = $('#precioProducto').val();
    const imagenProducto = $('#imagenProducto')[0].files[0]; // Obtener el archivo de la imagen

    // Añadir datos al FormData
    formData.append('nombreProducto', nombreProducto);
    formData.append('marcaProducto', marcaProducto);
    formData.append('tallaProducto', tallaProducto);
    formData.append('cantidadProducto', cantidadProducto);
    formData.append('precioProducto', precioProducto);
    formData.append('imagenProducto', imagenProducto); // Agregar imagen

    // Enviar los datos al servidor
    fetch('/guardar-producto', {
        method: 'POST',
        body: formData,
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}` // Agregar el token si es necesario
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error en la carga del producto');
        }
        return response.json();
    })
    .then(data => {
        alert(data.message); // Mostrar mensaje de éxito
        // Opcional: reiniciar el formulario o realizar otra acción
        $('#nombreProducto').val('');
        $('#marcaProducto').val('');
        $('#tallaProducto').val('');
        $('#cantidadProducto').val('');
        $('#precioProducto').val('');
        $('#file-chosen').text('Ningún archivo seleccionado'); // Resetear el texto de archivo
        $('#cuadroImagen').empty(); // Limpiar el cuadro de imagen
    })
    .catch(error => {
        console.error('Error:', error);
        alert('No se pudo guardar el producto. Intenta nuevamente.'); // Mensaje de error
    });
});
}