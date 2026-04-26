import { run, institucion } from './db.js';
import express from 'express';
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});

await run('TEST', 'testpass', institucion.AlumnosCBTIS).catch(console.dir);
await run('TEST', 'testpass', institucion.AlumnosCETIS).catch(console.dir);
await run('TEST', 'testpass', institucion.NoAlumnos).catch(console.dir);
