$(document).ready(function() {
    inicializarTablaVentas();
    cargarVentas();
});

function inicializarTablaVentas() {
    $('#tablaDatos').DataTable({
        "pageLength": 100,
        "language": {
            "lengthMenu": "Mostrar _MENU_ entradas",
            "search": "Buscar:",
            "info": "Mostrando _START_ a _END_ de _TOTAL_ entradas",
            "paginate": {
                "first": "Primero",
                "last": "Último",
                "next": "Siguiente",
                "previous": "Anterior"
            }
        },
        "scrollY": "382px", 
        "scrollCollapse": true,
        "paging": true,
    });
}

function cargarVentas() {
    const token = localStorage.getItem('token');

    if (!token) {
        console.error('Token JWT no encontrado');
        return;
    }

    fetch('/obtener-ventas', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error al obtener las ventas');
        }
        return response.json();
    })
    .then(data => {
        const tabla = $('#tablaDatos').DataTable();
        tabla.clear();
        $.each(data, function(index, venta) {
            tabla.row.add([
                venta.ID,
                venta.Fecha,  // Fecha ya en formato AAAA-MM-DD
                venta.Hora,
                venta.Cliente,
                venta.Numero_Tarjeta,  // Número de tarjeta en formato asteriscos con los últimos 4 dígitos visibles
                venta.Total
            ]).draw();
        });
    })
    .catch(error => {
        console.error('Error al cargar las ventas:', error);
    });
}