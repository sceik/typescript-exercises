import { Calcolatrice } from '../solutions/solution-6';

describe('Esercizio 6: Decorators', () => {
  test('il decorator @logMethod dovrebbe registrare le informazioni sulla chiamata del metodo', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    const calc = new Calcolatrice();
    const result = calc.add(10, 5);

    expect(result).toBe(15);
    expect(consoleSpy).toHaveBeenCalledWith('Chiamando metodo: add');
    expect(consoleSpy).toHaveBeenCalledWith('Argomenti: [10,5]');
    expect(consoleSpy).toHaveBeenCalledWith('Risultato: 15');

    consoleSpy.mockRestore();
  });
});

