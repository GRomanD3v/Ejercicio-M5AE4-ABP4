// Obtener el formulario y el elemento donde se mostrará el resultado
const userForm = document.getElementById('userForm');
const userDataParagraph = document.getElementById('userData');

// Agregar un evento de escucha para el envío del formulario
userForm.addEventListener('submit', function (event) {
    // Evitar que la página se recargue al enviar el formulario
    event.preventDefault();

    // Obtener los datos del formulario
    const name = document.getElementById('name').value;
    const email = document.getElementById('Email').value;
    const city = document.getElementById('city').value;

    // Crear el objeto con los datos del formulario
    const user = {
        name: name,
        email: email,
        city: city,
    };

    // Limpiar resultados anteriores y mostrar un mensaje de carga de datos
    userDataParagraph.innerHTML = 'Cargando datos...';

    // Uso de callbacks
    console.log("Mostrando resultados con Callbacks");
    obtenerUsuarioCallback((callbackUser) => {
        userDataParagraph.innerHTML += `<br><b>[Callback]</b> Nombre: ${callbackUser.name}, Correo: ${callbackUser.email}`;
    }, user);

    // Uso de promesas
    console.log("Mostrando resultados con Promesas");
    obtenerUsuarioPromise(user).then((promiseUser) => {
        userDataParagraph.innerHTML += `<br><b>[Promesa]</b> Nombre: ${promiseUser.name}, Ciudad: ${promiseUser.city}`;
    });

    // Uso de Async/Await
    console.log("Mostrando resultados con Async/Await");
    // Se usa una función asíncrona para poder usar Await
    (async() => {
        try {
            const asyncUser = await obtenerUsuarioAsync(user);
            userDataParagraph.innerHTML += `<br><b>[Async/Await]</b> Nombre: ${asyncUser.name}, Correo: ${asyncUser.email}, Ciudad: ${asyncUser.city}`;
        } catch (error) {
            console.error('Error con Async/Await:', error);
        }
    })();
});

//Funciones Asíncronas (simulando llamar a un servidor)

//Callbacks
function obtenerUsuarioCallback(callback, user) {
    setTimeout(() => {
        callback(user);
    }, 2000);
}

//Promise
function obtenerUsuarioPromise(user) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(user);
        }, 2000);
    });
}

//Async/Await
async function obtenerUsuarioAsync(user) {
    const response = await obtenerUsuarioPromise(user);
    return response;
}