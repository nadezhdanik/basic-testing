import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    const result = simpleCalculator({ a: 3, b: 4, action: Action.Add });
    expect(result).toBe(7);

    const result2 = simpleCalculator({ a: 0, b: 0, action: Action.Add });
    expect(result2).toBe(0);
  });

  test('should subtract two numbers', () => {
    const result = simpleCalculator({ a: 7, b: 4, action: Action.Subtract });
    expect(result).toBe(3);

    const result2 = simpleCalculator({ a: 7, b: -4, action: Action.Subtract });
    expect(result2).toBe(11);
  });

  test('should multiply two numbers', () => {
    const result = simpleCalculator({ a: 7, b: 3, action: Action.Multiply });
    expect(result).toBe(21);

    const result2 = simpleCalculator({ a: -2, b: 5, action: Action.Multiply });
    expect(result2).toBe(-10);
  });

  test('should divide two numbers', () => {
    const result = simpleCalculator({ a: 21, b: 3, action: Action.Divide });
    expect(result).toBe(7);

    const result2 = simpleCalculator({ a: 1, b: 0, action: Action.Divide });
    expect(result2).toBe(Infinity);
  });

  test('should exponentiate two numbers', () => {
    const result = simpleCalculator({
      a: 4,
      b: 3,
      action: Action.Exponentiate,
    });
    expect(result).toBe(64);

    const result2 = simpleCalculator({
      a: 2,
      b: 0,
      action: Action.Exponentiate,
    });
    expect(result2).toBe(1);
  });

  test('should return null for invalid action', () => {
    const result = simpleCalculator({ a: 3, b: 4, action: 'invalid' });
    expect(result).toBeNull();

    const result2 = simpleCalculator({ a: 3, b: 4, action: undefined });
    expect(result2).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    const result = simpleCalculator({ a: '2', b: 8, action: Action.Add });
    expect(result).toBeNull();

    const result2 = simpleCalculator({
      a: 2,
      b: undefined,
      action: Action.Multiply,
    });
    expect(result2).toBeNull();

    const result3 = simpleCalculator({
      a: '5',
      b: null,
      action: Action.Subtract,
    });
    expect(result3).toBeNull();
  });
});
