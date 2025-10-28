    $(document).ready(function() {
        inicializarTablaUsuarios();
        llenarTabla();
        manejarEliminacion();
    });



    function inicializarTablaUsuarios() {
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
            "scrollCollapse": true , 
            "paging": true, 
        });
    }

    
    function llenarTabla() {
        const token = localStorage.getItem('token'); 
        if (token) {
            fetch('/tablaUsuarios', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}` 
                }
            })
            .then(response => {
                if (!response.ok) { 
                    throw new Error('Error al obtener datos');
                }
                return response.json();
            })
            .then(data => {
                const table = $('#tablaDatos').DataTable(); 
                table.clear(); // 
                data.forEach(user => {
                    const fecha = new Date(user.Fecha_Registro);
                    const fechaFormateada = `${String(fecha.getDate()).padStart(2, '0')}/${String(fecha.getMonth() + 1).padStart(2, '0')}/${String(fecha.getFullYear()).slice(2)}`;
                    
                    table.row.add([
                        user.ID,
                        user.Nombre,
                        user.Apellido,
                        fechaFormateada, 
                        user.Direccion,
                        user.Telefono,
                        ` <button class="btn btn-danger btn-abrir-modalEliminar">Eliminar</button>`
                    ]).draw(); 
                });
            })
            .catch(error => {
                console.error('Error:', error); 
            });
        }
    }

function manejarEliminacion() {
    let userIdToDelete; 

   
    $(document).on('click', '.btn-abrir-modalEliminar', function() {
        userIdToDelete = $(this).closest('tr').find('td:first').text(); // Obtener el ID del usuario
        
        // Abrir el modal en CUS-6 usando window.parent
        window.parent.$('#modalEliminar').modal('show');
    });

    window.parent.$('#btnConfirmarEliminar').on('click', function() {
        if (userIdToDelete) {
            const token = localStorage.getItem('token');
            
            fetch(`/eliminarUsuario/${userIdToDelete}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Error al eliminar el usuario');
                }
                // Cerrar el modal
                window.parent.$('#modalEliminar').modal('hide');
                
                // Refrescar la tabla de usuarios en el iframe CUS-7
                llenarTabla();
            })
            .catch(error => {
                console.error('Error:', error);
            });
        }
    });
}