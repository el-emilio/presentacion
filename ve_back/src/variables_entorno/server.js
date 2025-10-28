import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const ID = process.env.ID || 8000;
const USUARIO = process.env.USUARIO;
const PASSWORD = process.env.PASSWORD;

app.get("/api/clima", async (req, res) => {
  try {
    const respuesta = await axios.get('https://jsonplaceholder.typicode.com/users');
    
    res.json({
      mensaje: "Datos obtenidos con Axios",
      usuarios: respuesta.data
    });
    
  } catch (error) {
    res.status(500).json({
      error: "❌ No se pudo obtener los datos"
    });
  }
});

/*
app.get("/", (req, res) => {
    res.send(`Servidor funcionando. Conectando con usuario: ${USUARIO}`);
});

app.listen(ID, () => { // Cambié PORT por ID
    console.log(`Servidor corriendo en puerto ${ID}`);
});
*/