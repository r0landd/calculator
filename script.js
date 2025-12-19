const inputField = document.querySelector('#input')
const resultField = document.querySelector('#result')

let operand1
let operator
let operand2
let result

const calculate = (operand1, operand2) => {
  let result

  switch (operator) {
    case '÷':
      result = +operand1 / +operand2
    break
    case '×':
      result = +operand1 * +operand2
    break
    case '-':
      result = +operand1 - +operand2
    break
    case '+':
      result = +operand1 + +operand2
    break
  }

  return '' + result
}

const clear = () => {
  operand1 = undefined
  operator = undefined
  operand2 = undefined
  result = undefined
}

const clearEntry = () => {
  if (operand2) {
    if (operand2.length == 1) {
      operand2 = undefined
      result = ''
    } else {
      operand2 = operand2.slice(0, -1)
      result = calculate(operand1, operand2)
    }
    return
  }
  if (operand1 && operator) {
    operator = undefined
    return
  }
  if (inputField.textContent != '') {
    operand1 = operand1.slice(0, -1)
    return
  }
}

const numberClicked = key => {
  if (!operator) {
    if (key.textContent == '.' && operand1.includes('.')) return
    else operand1 =
      (!operand1 || (operand1 == '0' && key.textContent != '.'))
      ? key.textContent
      : operand1 + key.textContent
  }
  if (operator) {
    if (key.textContent == '.' && operand2.includes('.')) return
    else operand2 =
      (!operand2 || (operand2 == '0' && key.textContent != '.'))
      ? key.textContent
      : operand2 + key.textContent
    result = calculate(operand1, operand2)
  }
}

const updateInput = () => {
  inputField.textContent =
    (operand1 ? operand1 : '') +
    (operator ? operator : '') +
    (operand2 ? operand2 : '')
}

const updateResultField = () => {
  resultField.textContent =
    (result ? '=' + result : '')
}

const operatorClicked = key => {
  if (operand1 && !operand2) {
    operator = key.textContent
  }

  if (!operand1) {
    console.log('type in a number first')
  }
}

document.querySelectorAll('.key').forEach(key => key.addEventListener('mousedown', () => {

  switch (key.classList[1]) {
    case 'number':
      numberClicked(key)
    break
    case 'clear':
      clear()
    break
    case 'clearEntry':
      clearEntry()
    break
    case 'calculate':
      if (!operand2) return
      operand1 = result
      operator = undefined
      operand2 = undefined
      result = undefined
    break
    case 'operator':
      operatorClicked(key)
    break
  }
  
  console.log(`operand1: ${operand1}`)
  console.log(`operator: ${operator}`)
  console.log(`operand2: ${operand2}`)
  console.log(`result: ${result}`)
  updateInput()
  updateResultField()
}))
