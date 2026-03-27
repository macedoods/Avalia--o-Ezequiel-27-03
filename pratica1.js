let num1 = Number(prompt("Digite um número"))
let num2 = Number(prompt("Digite outro número"))
let operacao = prompt("Digite a operação (+ - * /)")
    if (operacao === '+') {
    alert(`O resultado da sua operação aritmética é: ${num1 + num2}`)
    } else if (operacao === '-') {
    alert(`O resultado da sua operação aritmética é: ${num1 - num2}`)
    } else if (operacao === '*') {
    alert(`O resultado da sua operação aritmética é: ${num1 * num2}`)
    } else if (operacao === '/') {
    alert(`O resultado da sua operação aritmética é: ${num1 / num2}`)
    } else {
    alert("Operação invalida")
}