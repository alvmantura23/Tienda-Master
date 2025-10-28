$(document).ready(function() {
    obtenerMarcas();
});

function obtenerMarcas() {
    fetch('/obtener-imagenes')
        .then(response => response.json())
        .then(rutas => {
            const contenedorGrid = $('.contenedor-marca');
            rutas.forEach(ruta => {
                const cuadro = $('<div>')
                    .addClass('cuadro')
                    .attr('data-id', ruta.id)
                    .css('cursor', 'pointer');
                const imgElement = $('<img>')
                    .attr('src', ruta.imagen)
                    .css({ 'width': '100%', 'height': '100%' });
                cuadro.append(imgElement);
                contenedorGrid.append(cuadro);
            });

           
            $('.cuadro').on('click', function() {
                const marcaId = $(this).data('id');
                $('.contenedor-marca').addClass('hidden');
                
                const iframeCUS5 = $(window.parent.document).find('#contenedorCUS5');
                iframeCUS5.attr('src', `CUS-5.html?marca=${marcaId}`).removeClass('hidden').addClass('active');

                const iframeCUS4 = $(window.parent.document).find('#contenedorCUS4');
                iframeCUS4.removeClass('active').addClass('hidden');
            });
        })
        .catch(error => console.error('Error al obtener las imágenes:', error));
}