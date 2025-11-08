import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 3, b: 4, action: Action.Add, expected: 7 },
  { a: 0, b: 0, action: Action.Add, expected: 0 },

  { a: 7, b: 4, action: Action.Subtract, expected: 3 },
  { a: 7, b: -4, action: Action.Subtract, expected: 11 },

  { a: 7, b: 3, action: Action.Multiply, expected: 21 },
  { a: -2, b: 5, action: Action.Multiply, expected: -10 },

  { a: 21, b: 3, action: Action.Divide, expected: 7 },
  { a: 1, b: 0, action: Action.Divide, expected: Infinity },

  { a: 4, b: 3, action: Action.Exponentiate, expected: 64 },
  { a: 2, b: 0, action: Action.Exponentiate, expected: 1 },

  { a: 3, b: 4, action: 'invalid', expected: null },
  { a: 3, b: 4, action: undefined, expected: null },

  { a: '2', b: 8, action: Action.Add, expected: null },
  { a: 2, b: undefined, action: Action.Multiply, expected: null },
  { a: '5', b: null, action: Action.Subtract, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'should return $expected for inputs a=$a, b=$b, action=$action',
    ({ a, b, action, expected }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBe(expected);
    },
  );
});
