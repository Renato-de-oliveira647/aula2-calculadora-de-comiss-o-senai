'use strict'

const botaoCalcular = document.getElementById('botao-calcular')

function mostrarComissao(){
    const nome = document.getElementById('caixa-nome')
    const valor = document.getElementById('caixa-valor')
    const resultado = document.getElementById('resultado')

    const salario = valor.value * 0.08

    resultado.textContent = `${nome.value} o valor das venda é: ${valor.value} e seu é;${salario}`
}


botaoCalcular.addEventListener('click',mostrarComissao)
