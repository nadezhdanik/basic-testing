import {
  BankAccount,
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';

describe('BankAccount', () => {
  let account: BankAccount;
  beforeEach(() => (account = getBankAccount(50)));

  test('should create account with initial balance', () => {
    expect(account.getBalance()).toBe(50);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    expect(() => account.withdraw(75)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const account2 = getBankAccount(30);
    expect(() => account.transfer(100, account2)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    expect(() => account.transfer(10, account)).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    account.deposit(25);
    expect(account.getBalance()).toBe(75);
  });

  test('should withdraw money', () => {
    account.withdraw(25);
    expect(account.getBalance()).toBe(25);
  });

  test('should transfer money', () => {
    const account2 = getBankAccount(30);
    account.transfer(10, account2);

    expect(account.getBalance()).toBe(40);
    expect(account2.getBalance()).toBe(40);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(75);
    const balance = await account.fetchBalance();

    expect(typeof balance).toBe('number');
  });

  test('should set new balance if fetchBalance returned number', async () => {
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(100);
    await account.synchronizeBalance();

    expect(account.getBalance()).toBe(100);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(null);

    await expect(account.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
  });
});
