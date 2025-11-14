import { somma, studente, Studente, Colore, colorePreferito } from '../solutions/solution-1';

describe('Esercizio 1: Tipi di base e avanzati', () => {
  test('la funzione somma dovrebbe restituire la somma di due numeri', () => {
    expect(somma(1, 2)).toBe(3);
    expect(somma(-1, 1)).toBe(0);
  });

  test('la tupla studente dovrebbe essere definita correttamente', () => {
    const s: Studente = ["Anna", 9];
    expect(s[0]).toBe("Anna");
    expect(s[1]).toBe(9);
  });

  test('l\'enum Colore dovrebbe avere i valori corretti', () => {
    expect(Colore.Rosso).toBe(0);
    expect(Colore.Verde).toBe(1);
    expect(Colore.Blu).toBe(2);
    expect(colorePreferito).toBe(Colore.Blu);
  });
});

