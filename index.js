const express = require('express');
const {apiSomar: somar, apiSubtrair: subtrair, apiMultiplicar: multiplicar, apiDividir} = require('./api/operacoes');

const app = express();
app.use(express.json());
const PORT = 3000;

//USANDO A QUERY no caso seria /somar?n1=10&n2=20 na barra de pesquisa do navegador
app.get('/somar', (req, res) => {
    const {n1, n2} = req.query;
  res.send(`A somar total de ${n1} e ${n2} é ${Number(n1) + Number(n2)}`) ;
});

app.get('/subtrair', (req, res) => {
    const {n1, n2} = req.query;
  res.send(`A subtrair total de ${n1} e ${n2} é ${Number(n1) - Number(n2)}`) ;
});

app.get('/multiplicar', (req, res) => {
    const {n1,n2} = req.query;
    res.send(`A multiplicação de ${n1} + ${n2} é = ${Number(n1) * Number(n2)}`);
});


//USANDO PARAMENTROS o :id após a /
app.get('/dividir/:id', (req, res) => {
    const n1 = req.params.id;
    const n2 = 2;
    res.send(`A divisão de ${n1} + ${n2} é = ${Number(n1) / n2}`);
}  )


//POST
 app.get('/somar', somar);

app.get('/subtrair', subtrair);

app.get('/multiplicar', multiplicar)

app.post('/dividir', apiDividir);


app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
}); 