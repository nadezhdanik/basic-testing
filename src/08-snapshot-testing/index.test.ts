import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  // Check match by expect(...).toStrictEqual(...)
  test('should generate linked list from values 1', () => {
    const letters = ['a', 'b', 'c'];
    const linkedList = generateLinkedList(letters);
    expect(linkedList).toStrictEqual({
      value: 'a',
      next: {
        value: 'b',
        next: {
          value: 'c',
          next: { value: null, next: null },
        },
      },
    });
  });

  // Check match by comparison with snapshot
  test('should generate linked list from values 2', () => {
    const numbers = [1, 2, 3];
    const linkedList = generateLinkedList(numbers);
    expect(linkedList).toMatchSnapshot();
  });
});
