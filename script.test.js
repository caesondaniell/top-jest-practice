import {
  capitalize 
  , reverse
  , calculator
  , caesar
  , analyzeArray
} from './script.js'

test('capitalize a string', () => {
  expect(capitalize('hello, world')).toBe('Hello, world')
  expect(capitalize('fasdfasd')).toBe('Fasdfasd')
})

test('reverse a string', () => {
  expect(reverse('asdf')).toBe('fdsa')
  expect(reverse('your mom')).toBe('mom ruoy')
})

test('execute basic arithmetic', () => {
  expect(calculator.add(2, 3)).toEqual(5)
  expect(calculator.subtract(2, 3)).toEqual(-1)
  expect(calculator.divide(2, 3)).toBeCloseTo(0.67)
  expect(calculator.multiply(2, 3)).toEqual(6)
})

test('caesar cipher', () => {
  expect(caesar('hello', 3)).toBe('khoor')
  expect(caesar('your mom', 4)).toBe('csyv qsq')
  expect(caesar('HeLlO', 3)).toBe('KhOoR')
  expect(caesar('Come home, son.', -3)).toBe('Zljb eljb, plk.')
})

test('return array information', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toStrictEqual(
    { average: 4, min: 1, max: 8, length: 6 }
  )
  expect(analyzeArray([-1, 3, 10, 0])).toStrictEqual(
    { average: 3, min: -1, max: 10, length: 4 }
  )
})