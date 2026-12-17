const express = require('express');
const router = require('./src/routes/operacoes')
const database = require('./src/database')

const app = express();
app.use(express.json());
const PORT = 3000;

app.use(router)

database.db
  .sync({force})
  .then((_) => {
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    }); 
  })
  .catch((e) => {
    console.error(`Não foi possivel conecta com o banco ${e}`)
  })