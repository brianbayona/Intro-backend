## Análisis Técnico y Componente Reflexivo

### Proceso de Configuración

* ¿Qué pasos realizaste desde la creación de la carpeta hasta la ejecución del servidor?
    1. Creé la carpeta del proyecto en la computadora y la abrí con Visual Studio Code.
    2. Abrí la terminal interna y ejecuté "npm init -y" para crear el archivo package.json.
    3. Instalé Express usando el comando "npm install express".
    4. Creé el archivo app.js para escribir el código del servidor, configurando el puerto 3000 y las tres rutas que pide la guía.
    5. Por último, corrí el comando "node app.js" en la terminal para encender el servidor y dejarlo corriendo.

    **Evidencia de la estructura del proyecto en VS Code:**
    ![Estructura del proyecto y código app.js](./evidencias/appjs.png)

    **Evidencia del servidor activo en la terminal:**
    ![Servidor corriendo sin errores](./evidencias/consola.png)

* ¿Qué función cumple el archivo package.json?
    Es el archivo de configuración base del proyecto. Guarda los datos básicos como el nombre o la versión, pero su función principal es llevar el control de todas las librerías que vamos instalando (como Express) para que el proyecto funcione bien si lo abrimos en otra computadora.

* ¿Qué ocurre al ejecutar npm install?
    NPM va a internet, busca la librería que le pedimos, la descarga y la guarda en una carpeta nueva que se crea automáticamente llamada node_modules para que podamos usar esas funciones en nuestro código.

---

### Comprensión del Servidor

* ¿Qué significa que el servidor esté “escuchando” en un puerto?
    Significa que el servidor ya arrancó y se queda activo esperando en un canal específico (el puerto 3000). Está como en pausa, esperando a que un usuario intente entrar a esa dirección para poder atenderlo y mandarle la información.

* ¿Qué sucede internamente cuando accedes a http://localhost:3000/?
    El navegador web le manda una petición a nuestra propia computadora (localhost) a través del puerto 3000. El código de Express recibe ese aviso en la ruta raíz (/), busca el mensaje de bienvenida que programamos y se lo devuelve al navegador para que se pinte en la pantalla.

    **Evidencia de la respuesta en el navegador (Ruta Raíz):**
    ![Prueba de la Ruta Raíz](./evidencias/ruta-raiz.png)

---

### Análisis de Rutas

* ¿Qué diferencia existe entre cada ruta creada?
    La diferencia es el texto que se escribe al final de la URL y la respuesta que da el servidor. Cada una sirve para una sección diferente del sistema de la guía: la raíz (/) es para la bienvenida, /aprendices muestra lo relacionado con los estudiantes, y /programas habla sobre los cursos de formación.

    **Evidencia de la ruta /aprendices:**
    ![Prueba de la Ruta Aprendices](./evidencias/ruta-aprendices.png)

    **Evidencia de la ruta /programas:**
    ![Prueba de la Ruta Programas](./evidencias/ruta-programas.png)

* ¿Qué papel cumplen los parámetros request y response?
    Son los que manejan la comunicación:
    - request (req): Guarda la información de la petición que hace el usuario desde el navegador (lo que entra al servidor).
    - response (res): Es la herramienta que usamos en el código para enviarle la respuesta de vuelta a la pantalla del usuario (lo que sale del servidor, como el res.send).

---

### Reflexión Técnica

* Dificultades encontradas:
    Al principio me confundí un poco porque pensaba que las respuestas de las rutas iban a salir en la terminal de Visual Studio Code, pero luego entendí que la terminal solo muestra nuestros avisos del sistema (los console.log) y que las rutas solo se ven abriendo el navegador. También me costó un poco entender que el app.listen va obligatoriamente al final de todo para que el servidor lea las rutas primero.

* Aprendizaje conceptual vs. práctico:
    En las clases la teoría de "petición y respuesta" se escuchaba muy complicada, pero ya haciendo el código y cambiando las rutas en el navegador para ver cómo cambiaban los textos en tiempo real, me quedó muchísimo más claro cómo funciona el backend.

* Importancia de la estructura inicial:
    Es muy importante ser ordenado desde el primer archivo para no enredarse. Si desde el inicio dejamos las carpetas bien organizadas y el código limpio, va a ser mucho más fácil meterle bases de datos o cosas más pesadas después sin que se dañe lo que ya funciona.