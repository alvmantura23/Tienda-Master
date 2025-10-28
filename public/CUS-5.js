$(document).ready(function() {
  mostrarProductos();
  agregarManejadoresDeDescripcionDeProducto();
  agregarACarritoCompra();
});

function obtenerParametroDeURL(param) {
    const urlParams = new URLSearchParams(window.location.search);
    const value = urlParams.get(param);

    return value;
  }

  function mostrarProductos() {
    const marcaId = obtenerParametroDeURL('marca');
    const contenedor = $('.contenedor-producto');
  
   
    
  
    fetch(`/obtener-zapatillas?marca=${marcaId}`)
      .then(response => response.json())
      .then(productos => {
        // Eliminar el indicador de carga
        
  
        // Agregar los productos obtenidos
        productos.forEach(producto => {
          const productoHTML = `
            <div class="cuadro" data-id="${producto.id}" style="cursor: pointer;">
              <div class="imagen-producto" style="background-image: url(${producto.imagen})"></div>
              <div class="nombre-producto">${producto.modelo}</div>
            </div>
          `;
          contenedor.append(productoHTML);
        });
  
        // Agregar la flecha para volver a la sección anterior
        const flechaHTML = `<i class="fas fa-arrow-left flecha-inferior-izquierda " id="flechaInferiorIzquierda"></i>`;
        contenedor.append(flechaHTML);
  
        // Manejar el click de la flecha
        $('#flechaInferiorIzquierda').on('click', function() {
          const iframeCUS5 = $(window.parent.document).find('#contenedorCUS5');
          iframeCUS5.addClass('hidden').removeClass('active');
          contenedor.empty();
          const iframeCUS4 = $(window.parent.document).find('#contenedorCUS4');
          iframeCUS4.removeClass('hidden').addClass('active');
        });
      })
      .catch(error => {
        console.error('Error al obtener los productos:', error);
      });
  }

function agregarManejadoresDeDescripcionDeProducto() {
    $('.contenedor-producto').on('click', '.cuadro', function() {
        const productoId = $(this).data('id');
        fetch(`/obtener-detalles-zapatilla?id=${productoId}`)
            .then(response => response.json())
            .then(data => {
                const { imagen, modelo, marca, tallas } = data;
                $('.imagen-producto-elegido').css('background-image', `url(${imagen})`);
                $('#nombreProductoElegido').text(modelo);
                $('#descripcion-marca').text(marca);

                const tallaSelect = $('#talla');
                tallaSelect.empty();
                tallas.forEach(talla => {
                    tallaSelect.append(new Option(talla.talla, talla.id, false, false));
                });

                const precioElement = $('#descripcion-precio');
                const precioPorDefecto = tallas[0].precio; // Captura el precio de la primera talla
                precioElement.text(`${precioPorDefecto} .S`);

                const cantidadSelect = $('#descripcion-cantidad');
                calcularTotal(precioPorDefecto, cantidadSelect.val());

                tallaSelect.on('change', function() {
                    const tallaSeleccionada = $(this).val();
                    const tallaDetalles = tallas.find(talla => talla.id == tallaSeleccionada);
                    const precioSeleccionado = tallaDetalles ? tallaDetalles.precio : 0;
                    precioElement.text(`${precioSeleccionado} .S`);
                    calcularTotal(precioSeleccionado, cantidadSelect.val());
                });

                cantidadSelect.on('change', function() {
                    const precioSeleccionado = parseFloat(precioElement.text().replace(' .S', '')) || 0;
                    calcularTotal(precioSeleccionado, $(this).val());
                });

                $('.contenedor-descripcion').addClass('activo');
                $('.contenedor-producto').addClass('con-descripcion');
                $('.flecha-inferior-izquierda').hide();

                $('.contenedor-descripcion').on('transitionend', function() {
                    if (!$('.contenedor-descripcion').hasClass('activo')) {
                        $('.flecha-inferior-izquierda').show();
                    }
                });
            })
            .catch(error => console.error('Error al obtener los detalles del producto:', error));
    });

    // Manejador para ocultar el contenedor de descripción
    $('.salida-contenedor-descripcion').on('click', function() {
        $('.contenedor-descripcion').removeClass('activo');
        $('.contenedor-producto').removeClass('con-descripcion');
        $('.flecha-inferior-izquierda').show(); // Mostrar la flecha al cerrar
    });

    // Manejador para la flecha que oculta la descripción
    $(document).on('click', '#flechaInferiorIzquierda', function() {
        $('.contenedor-descripcion').removeClass('activo');
        $('.contenedor-producto').removeClass('con-descripcion');
        $(this).show(); // Asegúrate de que la flecha se muestre después de ocultar
    });
}
function calcularTotal(precio, cantidad) {
    const total = (precio * cantidad).toFixed(2);
    $('#descripcion-total').text(`${total} .S`);
}

function agregarACarritoCompra() {
  $('#btn-agregaracarrito').click(function() {
  
      try {
          // Datos del producto seleccionado
          const nombreProducto = $('#nombreProductoElegido').text();
          const marcaProducto=$('#descripcion-marca').text();
          const cantidadProducto = $('#descripcion-cantidad').val();
          const precioProducto = parseFloat($('#descripcion-precio').text().split(' ')[0]);
          const tallaProducto = $('#talla option:selected').text();
          const totalProducto = (cantidadProducto * precioProducto).toFixed(2);

          // Enviar los datos al iframe del carrito de compras
          const carritoFrame = $(window.parent.document).find('#CarritoDeCompra')[0];
          const carritoWindow = carritoFrame.contentWindow;
          carritoWindow.recibirDatosProducto({
              nombre: nombreProducto,
              marca:marcaProducto,
              cantidad: parseInt(cantidadProducto, 10),
              talla: tallaProducto,
              total: parseFloat(totalProducto) 
          });

          // Mostrar el iframe CarritoDeCompra
          $(window.parent.document).find('#CarritoDeCompra').addClass('active');
          $(window.parent.document).find('#overlay').addClass('active');
      } catch (error) {
          console.error('Error al agregar al carrito:', error);
      }
  });
}