import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => {
  return {
    ...jest.requireActual('lodash'),
    throttle: <T extends (...args: unknown[]) => unknown>(fn: T): T => fn,
  };
});

describe('throttledGetDataFromApi', () => {
  const responseData = {
    id: 1,
    title: 'Test',
    body: 'Test post.',
    userId: 1,
  };
  const relativePath = '/posts/1';

  let getMock: jest.Mock;
  let createMock: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    getMock = jest.fn().mockResolvedValue({ data: responseData });
    createMock = jest.fn().mockReturnValue({ get: getMock });
    axios.create = createMock;
  });

  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi(relativePath);
    expect(createMock).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    await throttledGetDataFromApi(relativePath);
    expect(getMock).toHaveBeenCalledWith(relativePath);
  });

  test('should return response data', async () => {
    const result = await throttledGetDataFromApi(relativePath);
    expect(result).toEqual(responseData);
  });
});
