var originalStatement = document.getElementById("originalstatement")
var Output = document.getElementById("outputresult")

function alertName(){
   alert = prompt("Enter your name:")
}

function alertNumber(){
   alert = prompt("Enter a number:")
}
function variableNames() {
  let variable = "x, y, z"
  originalstatement.value = variable
}
function Camelcase() {
  let CamelCase = "Examples of camelCase:"
  originalstatement.value = CamelCase
  Output.value = " muhammadKamranImtiaz"
}
function addNumbers() {
  let num1 = parseFloat(prompt("Please enter the first number:"))
  let num2 = parseFloat(prompt("Please enter the second number:"))
  let sum = num1 + num2
  originalstatement.value = "Adding Two numbers"
  Output.value = `${num1} + ${num2} = ${sum}`
}
function subtractNumbers() {
  let num1 = parseFloat(prompt("Please enter the first number:"))
  let num2 = parseFloat(prompt("Please enter the second number:"))
  let difference = num1 - num2
  originalstatement.value = "Subtracting Two numbers"
  Output.value = `${num1} - ${num2} = ${difference}`
}
function multiplyNumbers() {
  let num1 = parseFloat(prompt("Please enter the first number:"))
  let num2 = parseFloat(prompt("Please enter the second number:"))
  let multiplication = num1 * num2
  originalstatement.value = "Multiplying Two numbers"
  Output.value = `${num1} × ${num2} = ${multiplication}`
}
function divideNumbers() {
  let num1 = parseFloat(prompt("Please enter the first number:"))
  let num2 = parseFloat(prompt("Please enter the second number:"))
  let division = num1 / num2
  originalstatement.value = "Dividing Two numbers"
  Output.value = `${num1} ÷ ${num2} = ${division}`
}
function calculateNumbers(){
  originalstatement.value = "Calculating some Numbers: (95+5/2)*(100+32-10*55)"
  Output.value = (21+87/5*4)+(10+332-130*515)
}
function clearStatement(){
  originalstatement.value = ''
}
function clearOutput(){
  Output.value = ''
}