const express = require('express');
const categoriaRoutes = require('./routes/categoriaRoutes');

const app = express();
app.use(express.json());

app.use('/categorias', categoriaRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});