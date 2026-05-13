// função para calcular o IMC
function calcularImc(){
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    // Se o usuário digitar valores inválidos o site vai dar o erro e pedir para inserir valor válido
    if (!peso || !altura || peso <= 0 || altura <= 0) {
        alert("ATENÇÃO! Por favor insira valores válidos para peso e altura");
        return;
    }

    // calculo do IMC
    let imc = peso / (altura * altura)

    // resultado do valor de IMC
    document.getElementById("resultado").textContent = imc.toFixed(2)
    document.getElementById("classificacao-imc").textContent = classificarImc(imc)
}

// função para classificar a IMC com base o resultado das informações preenchidas pelo usuário
function classificarImc(imc) {
    // comandos de if e else para dar o resultado do usuário
    if (imc < 18.5) {
        return "Abaixo do peso";  
    } else if (imc < 25){
        return "Peso normal";
    } else if (imc < 30) {
        return "Sobrepeso"
    } else if (imc < 35) {
        return "Obesidade de grau I"
    } else if (imc < 40) {
        return "Obesidade de grau II"
    } else {
        return "Obesidade Mórbida"
    }
}
