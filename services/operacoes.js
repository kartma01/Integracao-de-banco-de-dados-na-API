function somar(n1,n2){
    if(isNaN(n1) || isNaN(n2)){
        throw new Error('Os valores devem ser números');
    }
    return n1+n2;
}

function suntrair(n1,n2){
    if(isNaN(n1) || isNaN(n2)){
        throw new Error('Os valores devem ser números');
    }
    return n1-n2;
}

function multiplicar(n1,n2){
    if(isNaN(n1) || isNaN(n2)){
        throw new Error('Os valores devem ser números');
    }
    return n1*n2;
}

function dividir(n1,n2){
    if(isNaN(n1) || isNaN(n2)){
        throw new Error('Não é possível dividir por zero');
    }
    if(n2 === 0){
        return 0;
    }
    return n1/n2;
}


exports = {
    somar,
    suntrair,
    multiplicar,
    dividir
}