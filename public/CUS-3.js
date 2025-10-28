$(document).ready(function() {
  CarritoDeCompra();
  nombreUsuario();
  cerrarSesion();
});


function CarritoDeCompra() {
    
    const $carritoIcon = $('.fa-shopping-cart'); 
    const $carritoDeCompra = $('.CarritoDeCompra');
    const $overlay = $('<div>').addClass('overlay'); 
    
    $('body').append($overlay); 
    const token = localStorage.getItem('token'); 

   
    $carritoIcon.on('click', function() {
      fetch('/cus3-limpiar-carrito', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        }
      })
      .then(response => {
        if (!response.ok) {
          throw new Error('Error al borrar el carrito temporal');
        }
        console.log('Carrito temporal borrado');
        $carritoDeCompra.toggleClass('active');
        $overlay.toggleClass('active');
      })
      .catch(error => {
        console.error('Error al borrar el carrito temporal:', error);
      });
    });

    $(document).on('click', '.overlay', function() {
      $('#CarritoDeCompra').removeClass('active');
      $('#DetallesDeCompra').removeClass('active');
      $(this).removeClass('active');
    });
}
function nombreUsuario() {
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
          throw new Error('Error al obtener la información del usuario');
      }
      return response.json();
  })
  .then(data => {
      if (data.nombre) {
          $('#nombrePerfil').text(data.nombre);
      }
  })
  .catch(error => {
      console.error('Error:', error);
  });
}

function cerrarSesion(){
      $('#imagenPerfil').on('click', function() {
        $('#menuPerfil').toggle(); 
    });

    $('#cerrarSesion').on('click', function() {
        localStorage.removeItem('token');
        window.location.href = '/CUS-2.html'; 
    });

    $(document).on('click', function(event) {
        if (!$(event.target).closest('#imagenPerfil, #menuPerfil').length) {
            $('#menuPerfil').hide(); 
        }
    });
}
