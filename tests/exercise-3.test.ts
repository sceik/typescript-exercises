import { Prodotto } from '../solutions/solution-3';

describe('Esercizio 3: Classi e Modificatori di Accesso', () => {
  test('getPrezzoTotale dovrebbe calcolare il prezzo totale corretto', () => {
    const prodotto = new Prodotto('Libro', 20, 3);
    expect(prodotto.getPrezzoTotale()).toBe(60);
  });

  test('il metodo statico creaProdotto dovrebbe creare un prodotto con quantità 1', () => {
    const prodotto = Prodotto.creaProdotto('Penna', 1.5);
    expect(prodotto.nome).toBe('Penna');
    expect(prodotto.prezzo).toBe(1.5);
    expect(prodotto.getPrezzoTotale()).toBe(1.5);
  });
});

