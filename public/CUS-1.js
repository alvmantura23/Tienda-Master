$(document).ready(function() {
    registro();
});

function registro() {
    $('#btn-registrar').on('click', function (event) {
        event.preventDefault();

        const formData = {
            nombre: $('#nombre').val().trim(),
            apellido: $('#apellido').val().trim(),
            telefono: $('#telefono').val().trim(),
            direccion: $('#direccion').val().trim(),
            email: $('#email').val().trim(),
            contraseña: $('#contraseña').val().trim()
        };

        const nombreApellidoRegex = /^[A-Za-z\s]+$/;
        const telefonoRegex = /^9[0-9]{8}$/;  
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const contraseñaRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/; 

        if (!formData.nombre || !formData.apellido || !formData.telefono || 
            !formData.direccion || !formData.email || !formData.contraseña) {
            alert('Por favor, completa todos los campos antes de continuar.');
            return; 
        }

        if (!nombreApellidoRegex.test(formData.nombre) || !nombreApellidoRegex.test(formData.apellido)) {
            alert('El nombre y el apellido solo deben contener letras.');
            return;
        }

        if (!telefonoRegex.test(formData.telefono)) {
            alert('El número de teléfono debe comenzar con 9 y tener exactamente 9 dígitos.');
            return;
        }

        if (!emailRegex.test(formData.email)) {
            alert('Por favor, ingresa un correo electrónico válido.');
            return;
        }

        if (!contraseñaRegex.test(formData.contraseña)) {
            alert('La contraseña debe tener al menos 8 caracteres, una letra mayúscula y un número.');
            return;
        }

        fetch('/registro', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(response => {
            if (!response.ok) {
                
                return response.json().then(err => { throw new Error(err.mensaje); });
            }
            return response.json(); 
        })
        .then(data => {
            alert(data.mensaje); 
        })
        .catch(error => {
            alert(error.message); 
        });
    });
}