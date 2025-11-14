import { saluta, Nominabile } from '../solutions/solution-4';

describe('Esercizio 4: Generics con Vincoli', () => {
  test('dovrebbe salutare un oggetto con una proprietà nome', () => {
    const persona: Nominabile = { nome: 'Bob' };
    expect(saluta(persona)).toBe('Ciao, Bob!');
  });

  test('dovrebbe funzionare con qualsiasi oggetto che ha una proprietà nome', () => {
    const animale = { nome: 'Fido', tipo: 'cane' };
    expect(saluta(animale)).toBe('Ciao, Fido!');
  });
});

