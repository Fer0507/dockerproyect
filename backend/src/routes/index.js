const express = require('express');
const router = express.Router();
const { lisarTareas, crearTarea, actualizarTarea, eliminarTarea } = require('../controllers/taskController');

// Definir rutas para las tareas
//Ruta para el get
router.get('/tasks', lisarTareas);
//Ruta para el Post
router.post('/tasks', crearTarea);
// Ruta para actualizar una tarea
router.put('/tasks/:id', actualizarTarea);
// Ruta para eliminar una tarea
router.delete('/tasks/:id', eliminarTarea);


module.exports = router;

