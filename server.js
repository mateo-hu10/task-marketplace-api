const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Crear tarea
function createTask(req, res) {
  const newTask = req.body;
  console.log('Nueva tarea:', newTask);
  res.status(201).json({ message: 'Tarea creada', task: newTask });
}

// Obtener tareas
function getTasks(req, res) {
  const tasks = [
    { id: 1, title: 'Comprar leche', status: 'pending' },
    { id: 2, title: 'Pasear al perro', status: 'pending' },
  ];
  res.status(200).json(tasks);
}

// Aceptar tarea
function acceptTask(req, res) {
  const taskId = req.params.id;
  res.status(200).json({ message: `Tarea ${taskId} aceptada` });
}

// Completar tarea
function completeTask(req, res) {
  const taskId = req.params.id;
  res.status(200).json({ message: `Tarea ${taskId} completada` });
}

// Obtener tarea por ID
function getTaskById(req, res) {
  const taskId = req.params.id;
  res.status(200).json({
    id: taskId,
    title: `Tarea ${taskId}`,
    status: 'pending'
  });
}

// Rutas
app.post('/tasks', createTask);
app.get('/tasks', getTasks);
app.post('/tasks/:id/accept', acceptTask);
app.put('/tasks/:id/complete', completeTask);
app.get('/tasks/:id', getTaskById);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
