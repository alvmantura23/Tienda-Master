$(document).ready(function() {
  retrocederACarrito();
  guardarDetallesCompra();

  // Formatear el número de tarjeta en grupos de 4 dígitos con guion
  $('#numeroTargeta').on('input', function() {
    let tarjetaNumero = $(this).val().replace(/\D/g, ''); // Eliminar caracteres no numéricos
    tarjetaNumero = tarjetaNumero.replace(/(.{4})/g, '$1-'); // Insertar guion cada 4 dígitos
    tarjetaNumero = tarjetaNumero.substring(0, 19); // Limitar a 19 caracteres (16 dígitos + 3 guiones)
    $(this).val(tarjetaNumero);
  });
});

function retrocederACarrito() {
  $('#retrocederACarrito').click(function() {
    fetch('/limpiar-carrito', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}` 
      }
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        console.log('Carrito temporal limpiado exitosamente');
      } else {
        console.error('Error al limpiar el carrito temporal:', data.error);
      }
    })
    .catch(error => console.error('Error al enviar la solicitud:', error));

    $(window.parent.document).find('#CarritoDeCompra').addClass('active');
    $(window.parent.document).find('#DetallesDeCompra').removeClass('active');
  });
}

function guardarDetallesCompra() {
  $('#botonComprar').click(function () {
    const direccionEntrega = $('#direccionEntrega').val().trim();
    const numeroReceptor = $('#numeroReceptor').val().trim();
    const receptor = $('#receptor').val().trim();
    const numeroTarjeta = $('#numeroTargeta').val().replace(/-/g, '').trim(); // Eliminar guiones para enviar solo números
    const nombreTitular = $('#nombreTitular').val().trim();
    const fechaVencimiento = $('#fechaVencimiento').val().trim();

    // Expresiones regulares para validaciones
    const tarjetaRegex = /^[0-9]{16}$/;
    const telefonoRegex = /^9[0-9]{8}$/;
    const nombreRegex = /^[A-Za-z\s]+$/;
    const fechaVencimientoRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/; // Formato MM/AA

    // Validaciones
    if (!direccionEntrega || direccionEntrega.length < 10) {
      alert('Por favor, ingresa una dirección de entrega válida (al menos 10 caracteres).');
      return;
    }

    if (!telefonoRegex.test(numeroReceptor)) {
      alert('El número de teléfono debe tener exactamente 9 dígitos y comenzar con "9".');
      return;
    }

    if (!nombreRegex.test(receptor)) {
      alert('El nombre del receptor solo debe contener letras y espacios.');
      return;
    }

    if (!tarjetaRegex.test(numeroTarjeta)) {
      alert('El número de tarjeta debe tener exactamente 16 dígitos.');
      return;
    }

    if (!nombreRegex.test(nombreTitular)) {
      alert('El nombre del titular de la tarjeta solo debe contener letras.');
      return;
    }

    if (!fechaVencimientoRegex.test(fechaVencimiento)) {
      alert('La fecha de vencimiento debe tener el formato MM/AA.');
      return;
    }

    // Validación de que la fecha de vencimiento no sea pasada
    const [mes, año] = fechaVencimiento.split('/');
    const fechaActual = new Date();
    const añoActual = fechaActual.getFullYear() % 100; // Obtener últimos dos dígitos del año
    const mesActual = fechaActual.getMonth() + 1;

    if ((año < añoActual) || (año == añoActual && mes < mesActual)) {
      alert('La fecha de vencimiento no puede ser en el pasado.');
      return;
    }

    const datosCompra = {
      direccionEntrega,
      numeroReceptor,
      receptor,
      numeroTarjeta,
      nombreTitular,
      fechaVencimiento
    };

    fetch('/guardar-detalles-compra', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(datosCompra)
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        $(window.parent.document).find('#DetallesDeCompra').removeClass('active');
        $(window.parent.document).find('#overlay').removeClass('active');
        window.parent.$('#modalAgradecimiento').modal('show');

        window.parent.$('#modalAgradecimiento').on('hidden.bs.modal', function () {
          $(window.parent.document).find('#DetallesDeCompra').removeClass('active');
        });

      } else {
        alert(`Error: ${data.error}`);
      }
    })
    .catch(error => {
      console.error('Error al enviar los detalles de la compra:', error);
      alert('Ocurrió un error al guardar los detalles de la compra.');
    });
  });
}