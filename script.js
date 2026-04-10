export function capitalize (string) {
  const newString = string[0].toUpperCase() + string.slice(1)
  return newString
}

export function reverse (string) {
  let newString = ''
  for (let i = string.length - 1; i >= 0; i--) {
    newString += string[i]
  }
  return newString
}

export const calculator = {
  add (a, b) {
    return a + b
  }
  , subtract (a, b) {
    return a - b
  }
  , divide (a, b) {
    return a / b
  }
  , multiply (a, b) {
    return a * b
  }
}

export function caesar (message, key) {
  const legend = {
    a: 1
    , b: 2
    , c: 3
    , d: 4
    , e: 5
    , f: 6
    , g: 7
    , h: 8
    , i: 9
    , j: 10
    , k: 11
    , l: 12
    , m: 13
    , n: 14
    , o: 15
    , p: 16
    , q: 17
    , r: 18
    , s: 19
    , t: 20
    , u: 21
    , v: 22
    , w: 23
    , x: 24
    , y: 25
    , z: 26
  }
  const exp1 = /[a-zA-Z]/
  const exp2 = /[A-Z]/
  const messageArray = message.split('')
  const newMessage = messageArray.map((item) => {
    if (!exp1.test(item)) return item
    let upper
    let letter
    if (exp2.test(item)) {
      upper = 1
      letter = item.toLowerCase()
    } else letter = item
    let value = legend[letter]
    value += key
    if (value > 26) value -= 26
    if (value < 1) value += 26
    const newLetter = Object.keys(legend)[value - 1]
    return upper ? newLetter.toUpperCase() : newLetter
  })
  return newMessage.join('')
}

export function analyzeArray (array) {
  const average = array.reduce(((prev, curr) => prev + curr), 0) / array.length
  const length = array.length
  const max = array.toSorted((a, b) => a - b).at(-1)
  const min = array.toSorted((a, b) => a - b).at(0)
  return { average, length, max, min }
}