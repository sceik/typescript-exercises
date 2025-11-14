import { Utente, stampaInfoUtente } from '../solutions/solution-2';

describe('Esercizio 2: Interfacce e Tipi Unione', () => {
  test('getFullName dovrebbe restituire il nome completo', () => {
    const utente: Utente = {
      nome: 'Test',
      cognome: 'User',
      eta: 25,
      ruolo: 'studente',
      getFullName() {
        return `${this.nome} ${this.cognome}`;
      },
    };
    expect(utente.getFullName()).toBe('Test User');
  });

  test('dovrebbe stampare correttamente le informazioni dell\'utente', () => {
    const utente: Utente = {
      nome: 'Test',
      cognome: 'User',
      eta: 25,
      ruolo: 'studente',
      getFullName() {
        return `${this.nome} ${this.cognome}`;
      },
    };
    const consoleSpy = jest.spyOn(console, 'log');
    stampaInfoUtente(utente);
    expect(consoleSpy).toHaveBeenCalledWith('Nome Completo: Test User');
    expect(consoleSpy).toHaveBeenCalledWith('Età: 25');
    expect(consoleSpy).toHaveBeenCalledWith('Ruolo: studente');
    consoleSpy.mockRestore();
  });
});

