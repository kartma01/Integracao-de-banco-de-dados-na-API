const {somar,subtrair,multiplicar} = require('../services/operacoes.js')

function apiSomar(req, res) {
    try{
        const {n1,n2} = req.body;
        const result = somar(n1,n2)

        res.status(201).send({result})
    }catch (error) {
        res.status(500).send({msg: error.message})
    }
};

function apiSubtrair (req,res) {
     try{
        const {n1, n2} = req.query;
        const result = subtrair(n1,n2)

        res.status(201).send({result})
     }catch (error) {
        res.status(500).send({msg: error.message})
    }
};

function apiMultiplicar (req,res) {
    try{
        const {n1, n2} = req.query;
        const result = divi(n1,n2)

        res.status(201).send({result})
    }catch (error) {
        res.status(500).send({msg: error.message})
    }
}

function apiDividir(req,res) {
    try{
        const {n1,n2} = req.body;
        const result = dividir(n1,n2)

        res.status(200).send({result})
    }catch (error) {
        res.status(500).send({msg: error.message})
    }
}


module.exports = {
    apiSomar,
    apiSubtrair,
    apiMultiplicar,
    apiDividir
}
