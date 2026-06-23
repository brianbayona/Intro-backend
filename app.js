const express = require('express');
const app = express();
const PORT = 3000;

// ==========================================
// 7. GENERACIÓN DE RUTAS (Gestión Académica)
// ==========================================

// a. / → Mensaje de bienvenida al sistema.
app.get('/', (req, res) => {
    res.send('¡Bienvenido al Sistema de Gestión Académica!');
});

// b. /aprendices → Mensaje descriptivo sobre la gestión de aprendices.
app.get('/aprendices', (req, res) => {
    res.send('Sección de Gestión de Aprendices: Aquí podrás registrar, consultar y administrar los datos de los estudiantes.');
});

// c. /programas → Mensaje descriptivo sobre los programas de formación.
app.get('/programas', (req, res) => {
    res.send('Sección de Programas de Formación: Aquí encontrarás la información detallada de las tecnologías y cursos ofertados.');
});

// ==========================================
// 6. ESCUCHAR SOLICITUDES (Siempre al final)
// ==========================================
app.listen(PORT, () => {
    console.log('Servidor listo en: http://localhost:' + PORT);
});