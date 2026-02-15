require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./Routes/authRoutes');
const productRoutes = require('./Routes/productRoutes');

const app = express();

// 🔹 Middlewares
app.use(cors());
app.use(express.json());

// 🔹 Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.error("Error MongoDB:", err));

// 🔹 Rutas
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

// 🔹 Ruta de prueba
app.get('/', (req, res) => {
  res.send("API Inventario funcionando 🚀");
});

// 🔹 Levantar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
