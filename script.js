const updateLastItemOfArray = (array, newValue) => {
  if (array.length == 0) throw new Error ('nothing to update')
  else return array[array.length - 1] = newValue
}

const inputField = document.querySelector('#input')
const resultField = document.querySelector('#result')

let expression = []

const getLastPartOfExpression = () => {
  return expression[expression.length - 1]
}

const updateLastPartOfExpression = newValue => {
  updateLastItemOfArray(expression, newValue)
}

let result = ''

const isExpressionEmpty = () => expression.length == 0

const isLastPartOfExpressionAnOperand = () => {
  return expression.length % 2 != 0
}

const calculateBinary = (leftSide, operator, rightSide) => {
  let result

  switch (operator) {
    case '÷':
      result = +leftSide / +rightSide
    break
    case '×':
      result = +leftSide * +rightSide
    break
    case '-':
      result = +leftSide - +rightSide
    break
    case '+':
      result = +leftSide + +rightSide
    break
  }

  return '' + result
}

const calculateExpression = () => {
  // debugger
  // console.log('calculating something')
  // expression is a 3 or more items long array, particularly
  // array's length is an odd number
  let expressionClone = [...expression]
  // console.log(`expressionClone: ${expressionClone}`)
  let noFirstPriorityOperatorsInExpression = false

  const getModifiedExpressionClone = i => [
    ...expressionClone.slice(0, i - 1),
    calculateBinary(...expressionClone.slice(i - 1, i + 2)),
    ...expressionClone.slice(i + 2)
  ]

  while (expressionClone.length > 3) {

    for (let i = 1; i < expressionClone.length; i = i + 2) {
      if (!noFirstPriorityOperatorsInExpression) {
        if (expressionClone[i] == '÷' || expressionClone[i] == '×') {
          expressionClone = getModifiedExpressionClone(i)
          break
        }
        if (i == expressionClone.length - 2) noFirstPriorityOperatorsInExpression = true
      } else {
        expressionClone = getModifiedExpressionClone(i)
        break
      }
    }
  
  }

  /*
  console.log(`calculateBinary(...expressionClone): ${
    calculateBinary(...expressionClone)
  }`)
  */
  return calculateBinary(...expressionClone)
}



const updateResult = () => {
  if (
    expression.length < 2
    || !isLastPartOfExpressionAnOperand()
  ) {
    result = ''
    return
  }

  result = calculateExpression()
}


const numberClicked = key => {
  const clickedKey = key.textContent
  const lastPartOfExpression = getLastPartOfExpression()
  if (
    lastPartOfExpression
    && clickedKey == '.'
    && lastPartOfExpression.includes('.')
  ) return

  if (isLastPartOfExpressionAnOperand()) {
    updateLastPartOfExpression(
      lastPartOfExpression + clickedKey
    )
  } else {
    expression.push(clickedKey)
  }
}   


const operatorClicked = key => {
  if (isLastPartOfExpressionAnOperand()) {
    expression.push(key.textContent)
  } else {
    updateLastPartOfExpression(key.textContent)
  }
}


const clear = () => {
  expression = []
  result = ''
}

const deleteLastPartOfExpression = () => {
  expression.pop()
}

const clearEntry = () => {
  if (isExpressionEmpty()) return

  if (getLastPartOfExpression().length == 1) {
    deleteLastPartOfExpression()
    // console.log('last part of expression has been deleted')
  } else {
    updateLastPartOfExpression(
      getLastPartOfExpression().slice(0, -1)
    )
  }
}

const updateInput = () => {
  let result = ''

  for (const part of expression) {
    result += part
  }

  inputField.textContent = result
}

const updateResultField = () => {
  resultField.textContent =
    (result ? result : '')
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
      if (
        !isLastPartOfExpressionAnOperand
        || expression.length == 1
      ) return
      expression = [result]
    break
    case 'operator':
      operatorClicked(key)
    break
  }
  
  updateResult()
  updateInput()
  updateResultField()
  // console.clear()
  console.log(`expression: ${expression}`)
  console.log(`result: ${result}`)
}))
