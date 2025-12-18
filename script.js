const input = document.querySelector('#input')
const result = document.querySelector('#result')

let operand1
let operator
let operand2

const calculate = () => {
  if (input.textContent != '' && !operator) {
    result.textContent = input.textContent
    return
  }

  if (operand1 && operator) {
    operand2 = input.textContent.slice(operand1.length + 1)
    
    switch (operator) {
      case '÷':
        result.textContent = +operand1 / +operand2
      break
      case '×':
        result.textContent = +operand1 * +operand2
      break
      case '-':
        result.textContent = +operand1 - +operand2
      break
      case '+':
        result.textContent = +operand1 + +operand2
      break
    }
    return
  }

  if (operand1 && !operand2) {
    console.log('type in second number first')
  }
}

const clear = () => {
  input.textContent = ''
  result.textContent = ''
  operand1 = undefined
  operator = undefined
  operand2 = undefined
}

const clearEntry = () => {
  input.textContent = input.textContent.slice(0, -1)
  if (operand2) {
    if (operand2.length == 1) {
      operand2 = undefined
      result.textContent = ''
    } else {
      operand2 = operand2.slice(0, -1)
      calculate()
    }
    return
  }
  if (operand1 && operator) {
    operator = undefined
    return
  }
  if (input.textContent != '') {
    operand1 = operand1.slice(0, -1)
    return
  }
}

const numberClicked = key => {
  input.textContent += key.textContent
  if (!operator) {
    operand1 = input.textContent
  }
  if (operator) {
    calculate()
  }
}

const operatorClicked = key => {
  if (operand1 && !operand2 && !operator) {
    input.textContent += key.textContent
    operator = key.textContent
  }

  if (!operand1 && input.textContent != '') {
    operand1 = input.textContent
    operator = key.textContent
    input.textContent += key.textContent
    return
  }

  if (!operand1 && input.textContent == '') {
    console.log('type in a number first')
  }
}

document.querySelectorAll('.key').forEach(key => key.addEventListener('mousedown', () => {
  console.log(`pressed key: ${key.textContent}`)

  switch (key.classList[1]) {
    case 'clear':
      clear()
    return
    case 'clearEntry':
      clearEntry()
    return
    case 'calculate':
      calculate()
    return
    case 'number':
      numberClicked(key)
    return
    case 'operator':
      operatorClicked(key)
    return
  }
}))
