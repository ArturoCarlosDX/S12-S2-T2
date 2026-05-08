const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Importar rutas
const authorRoutes = require('./routes/authorRoutes');
const postRoutes = require('./routes/postRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ============ MIDDLEWARES ============
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============ CONEXIÓN A MONGODB ============
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error conectando a MongoDB:', err.message));

// ============ RUTA PRINCIPAL ============
app.get('/', (req, res) => {
  res.json({
    name: 'SENATI Blog API',
    version: '1.0.0',
    status: 'online',
    endpoints: {
      authors: '/api/authors',
      posts: '/api/posts'
    }
  });
});

// ============ RUTAS ============
app.use('/api/authors', authorRoutes);
app.use('/api/posts', postRoutes);

// ============ ERROR 404 ============
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint no encontrado'
  });
});

// ============ INICIAR SERVIDOR ============
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});