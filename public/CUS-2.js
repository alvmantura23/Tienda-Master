$(document).ready(function() {
  inicioSesion();
  cerrarIframeRol();


 
});


// Función para manejar el inicio de sesión
function inicioSesion() {
  $('#btn-IniciarSesion').on('click', function(event) {
      event.preventDefault();
      const formData = {
          email: $('#username').val(),
          contraseña: $('#password').val(),
      };

      fetch('/inicioSesion', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
      })
      .then(response => {
          if (!response.ok) {
              if (response.status === 401) {
                  throw new Error('Usuario o contraseña incorrectos');
              } else {
                  throw new Error('La respuesta de la red no fue correcta');
              }
          }
          return response.json();
      })
      .then(data => {
          if (data.success) {
              localStorage.setItem('token', data.token);

              if (data.rol === 'admin') {
                  abrirIframeRol();
              } else {
                  window.location.href = 'CUS-3.html';  
              }
          } else {
              alert('Usuario o contraseña incorrectos');
          }
      })
      .catch(error => {
          alert(error.message);
      });
  });
}

// Función para abrir el iframe de rol
function abrirIframeRol() {
  $('#overlay').addClass('active');
  $('#Rol').addClass('active');
}

// Función para cerrar el iframe de rol sin redirigir
function cerrarIframeRol() {
  $('#overlay').on('click', function() {
    $('#overlay').removeClass('active');
    $('#Rol').removeClass('active');
  });
}

// Función para cerrar el iframe de rol y redirigir
function closeIframeAndRedirect(url) {
  $('#overlay').removeClass('active');
  $('#Rol').removeClass('active');
  window.location.href = url;
}