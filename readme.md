# Ejercicio M5AE4-ABP4: Programación Asíncrona en JavaScript

## Autor: Gonzalo Román R.
### Repositorio: https://github.com/GRomanD3v/Ejercicio-M5AE4-ABP4.git
---

### Descripción:
Este proyecto es una aplicación web sencilla que demuestra tres mecanismos fundamentales de la programación asíncrona en JavaScript: Callbacks, Promesas y Async/Await. El objetivo es simular la obtención de datos de usuario de un servidor externo de forma no bloqueante.

---

### Documentación del Código
El proyecto cumple con los siguientes requerimientos, y cada uno está implementado en el archivo script.js.

### 1. Uso de Callbacks
Este método, aunque es una de las primeras formas de manejar la asincronía, a menudo lleva al "callback hell" en aplicaciones más complejas. En este proyecto, se utiliza de forma simple para ilustrar su funcionamiento.

- Función obtenerUsuarioCallback(callback, user): Simula una llamada a la API. Utiliza setTimeout para esperar 2 segundos antes de ejecutar la función callback que le fue pasada como argumento, enviándole los datos del usuario.

- Consumo: Se llama a obtenerUsuarioCallback pasando una función anónima como callback. Dentro de esta función, se accede a los datos recibidos (callbackUser) para mostrarlos en la interfaz.

---

### 2. Uso de Promesas
Las promesas mejoran la estructura del código asíncrono, permitiendo un manejo más limpio de los resultados y errores a través de los métodos .then() y .catch().

- Función obtenerUsuarioPromise(user): Retorna una nueva Promise. Dentro del setTimeout, se invoca resolve(user) para indicar que la promesa se ha completado exitosamente con los datos del usuario.

- Consumo: La función obtenerUsuarioPromise se llama, y luego se encadena el método .then() para manejar el resultado. En este caso, se muestra el nombre y la ciudad del usuario en la interfaz.

---

### 3. Uso de Async/Await
Async/Await es la forma más moderna y legible de manejar promesas en JavaScript. Permite escribir código asíncrono que parece síncrono, lo que facilita su lectura y depuración.

- Función obtenerUsuarioAsync(user): Se declara como async. Dentro de la función, la palabra clave await pausa la ejecución hasta que la promesa obtenerUsuarioPromise(user) se resuelva.

- Consumo: Una vez que la promesa se resuelve y await retorna el objeto de usuario, se accede a sus propiedades para imprimir un mensaje completo en la interfaz. El código se encierra en un bloque try...catch para manejar posibles errores de forma segura.
---
### Requisitos y Ejecución
- Para ejecutar el código, solo necesitas un navegador web moderno. No se requiere ninguna instalación adicional.

1. Clona o descarga este repositorio.

2. Abre el archivo index.html en tu navegador.

3. Completa el formulario con los datos de nombre, email y ciudad.

4. Haz clic en el botón "Enviar datos".

5. Abre la consola del navegador (generalmente con F12) para ver el registro de las ejecuciones asíncronas.

6. Observa cómo los resultados aparecen en la interfaz web después de una demora, demostrando el manejo de la asincronía.

