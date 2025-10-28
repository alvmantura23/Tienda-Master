$(document).ready(function() {
    manejarContenedores();
    nombreAdministrador(); 
    cerrarSesion();
    cerrarModal()
    
  });

  function nombreAdministrador(){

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
        $('#nombrePerfilAdministrador').text(data.nombre);
    }
})
.catch(error => {
    console.error('Error:', error);
});
  }

  // Función para manejar el cambio entre iframes
  function manejarContenedores() {

    $('#btnMenu1').on('click', function() {
        // Activa el iframe CUS-7 (Usuarios) y oculta los demás iframes
        $('#contenedorCUS7').addClass('active').removeClass('hidden').siblings('iframe').addClass('hidden').removeClass('active');
    });

    $('#btnMenu2').on('click', function() {
        // Activa el iframe CUS-8 (Ventas) y oculta los demás iframes
        $('#contenedorCUS8').addClass('active').removeClass('hidden').siblings('iframe').addClass('hidden').removeClass('active');
    });

    $('#btnMenu3').on('click', function() {
        // Activa el iframe CUS-9 (Inventario) y oculta los demás iframes
        $('#contenedorCUS9').addClass('active').removeClass('hidden').siblings('iframe').addClass('hidden').removeClass('active');
    });
}

function cerrarSesion(){
   
    $('#imagenPerfilAdministrador').on('click', function() {
      $('#menuPerfilAdministrador').toggle(); 
  });


  $('#cerrarSesionAdministrador').on('click', function() {
   
      localStorage.removeItem('token');
    
      window.location.href = '/CUS-2.html'; 
  });

  
  $(document).on('click', function(event) {
      if (!$(event.target).closest('#imagenPerfilAdministrador, #menuPerfilAdministrador').length) {
          $('#menuPerfilAdministrador').hide(); 
      }
  });
}

function cerrarModal(){
    $('#modalEliminar').on('click', '.btn-cerrar-modalEliminar', function() {
        $('#modalEliminar').modal('hide'); // Cerrar el modal
    });
}
