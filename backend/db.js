import mongoose from 'mongoose';
import { Schema, model } from 'mongoose';

const uri = "mongodb+srv://Annwt67:667689@cluster0.6l1ci1o.mongodb.net/PrototiposLogin?appName=Cluster0";

const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

export const institucion = {
  AlumnosCBTIS: 'AlumnosCBTIS',
  AlumnosCETIS: 'AlumnosCETIS',
  NoAlumnos: 'NoAlumnos',
};

export async function run(username, password, institucion) {
  try {
    await mongoose.connect(uri, clientOptions);

    var alumno = new Schema({
      username: String,
      password: String,
    }, { collection: institucion });

    const Alumno = model(institucion, alumno);

    await Alumno.create({ username: username, password: password });
  } finally {
    // Ensures that the client will close when you finish/error
    await mongoose.disconnect();
  }
}
