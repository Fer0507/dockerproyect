// Requerir modelo de tarea
const pool = require('../config/db');

// Listar tareas
const listarTareas = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM tareas ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });

    }
};

// Crear tareas -->POST
const crearTarea = async (req, res) => {
    const { titulo, descripcion } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2) RETURNING *',
            [titulo, descripcion]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// PUT-> Actualizar tareas
const actualizarTarea = async (req, res) => {
    const { id } = req.params;
    const { titulo, descripcion, estado } = req.body;

    try {
        const result = await pool.query(
            'UPDATE tareas SET titulo = $1, descripcion = $2, estado = $3 WHERE id = $4 RETURNING *',
            [titulo, descripcion, estado, id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


//DELETE-> Eliminar tareas

const eliminarTarea = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query('DELETE FROM tareas WHERE id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Tarea no encontrada' });
        }

        res.json({ mensaje: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// TODO -> Actualizar tareas
//TODO -> Eliminar tareas
//TODO -> Crear la tabla de tareas en la base de datos
/*
CREATE TABLE tareas(
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(100),
    descripcion TEXT
);
*/

//TODO -> Probar los endpoints con Postman
//Eje -> http://localhost:4000/api/tasks

// Exportar controlador de tareas
module.exports = {
    listarTareas,
    crearTarea,
    actualizarTarea,
    eliminarTarea

}


// docker-compose up --build-d
// docker-composr up 