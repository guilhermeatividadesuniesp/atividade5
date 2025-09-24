/* Questão 1 */

let populacaoA = 8000;
let populacaoB = 20000;

let ano = 0;

for (ano; populacaoA <= populacaoB; ano++) {
    populacaoA = populacaoA + (populacaoA * 0.03);
    populacaoB = populacaoB + (populacaoB * 0.015);
};

console.log(`${ano} anos.`);

/* Questão 2 */

let numeros = [];

let pares = [];
let impares = [];

for (let i = 0; i = 10; i++) {

    let resposta = Number(prompt("Digite um número: "));
    numeros.push(resposta);

};

for (let i = 0; i < numeros.length; i++) {

    if (numeros[i] % 2 === 0) {
        pares.push(numeros[i]);
    } else {
        impares.push(numeros[i]);
    };

};

console.log(pares);
console.log(impares);

/* Questão 3 */

let continuar = true;
let listaNumeros = [];

do {

    let numeroResposta = Number(prompt("Digite um número: "));
    listaNumeros.push(numeroResposta);

    let check = prompt("Quer continuar? (s/n): ");

    if (check == "n") {
        continuar = false;
    };

} while (continuar == true);

let soma = 0;
let maior = listaNumeros[0];
let menor = listaNumeros[0];

for (let i = 0; i < listaNumeros.length; i++) {
  let n = listaNumeros[i];
  soma += n;

  if (n < menor) {
    menor = n;
  }
  if (n > maior) {
    maior = n;
  }
}

console.log(listaNumeros);
console.log(`Soma: ${soma}`);
console.log(`Maior: ${maior}`);
console.log(`Menor: ${menor}`);

/* Questão 4 */

// Versão 1

let salarioInicial = 1000;
let aumentoInicial = 0.15;

for (i = 1997; i <= 2025; i++) {
    salarioInicial += salarioInicial * aumentoInicial;
    aumentoInicial *= 2;
};

console.log(`O salário atual em 2025 é: ${salarioInicial}`);

// Versão 2

let salarioInicial2 = Number(prompt("Digite o salário inicial do funcionário: "));
let aumentoInicial2 = 0.15;

for (i = 1997; i <= 2025; i++) {
    salarioInicial2 += salarioInicial2 * aumentoInicial2;
    aumentoInicial2 *= 2;
};

console.log(`O salário atual em 2025 é: ${salarioInicial2}`);

/* Questão 5 */

let area = 0;
let perimetro = 0;

function areaPerimetroCirculo (raio) {
    area = 3.14 * (raio ** 2);
    perimetro = 2 * 3.14 * raio;

    return `A área é ${area} e o perímetro é ${perimetro}.`;
}

let raioResposta = Number(prompt("Digite o raio do círculo: "));

console.log(areaPerimetroCirculo(raioResposta));

/* Questão 6 */

let retorno = 0;

function calculoMontante (capitalInicial, tempoMeses, taxaJuros) {
    retorno = capitalInicial * (1 + taxaJuros) + tempoMeses;

    return `O retorno sobre o montante é: ${retorno.toFixed(2)}`;
}

let capIni = Number(prompt("Informe o capital inicial: "));
let temMes = Number(prompt("Informe o tempo de investimento, em meses: "));
let taxJur = Number(prompt("Informe a taxa de juros mensal: "));

console.log(calculoMontante(capIni, temMes, taxJur));