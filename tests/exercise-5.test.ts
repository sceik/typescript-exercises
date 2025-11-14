import { fetchUserData, aggiornaUtente } from '../solutions/solution-5';
import { Utente } from '../solutions/solution-2';

describe('Esercizio 5: Funzioni Asincrone e Tipi Avanzati', () => {
  test('fetchUserData dovrebbe restituire un utente dopo 1 secondo', async () => {
    const utente = await fetchUserData(1);
    expect(utente.nome).toBe('Utente 1');
  });

  test('aggiornaUtente dovrebbe aggiornare correttamente le proprietà dell\'utente', () => {
    const utenteIniziale: Utente = {
      nome: 'Originale',
      cognome: 'User',
      eta: 30,
      ruolo: 'docente',
      getFullName() {
        return `${this.nome} ${this.cognome}`;
      },
    };
    const aggiornamenti: Partial<Utente> = { eta: 31, email: 'new@test.com' };
    const utenteAggiornato = aggiornaUtente(utenteIniziale, aggiornamenti);

    expect(utenteAggiornato.eta).toBe(31);
    expect(utenteAggiornato.email).toBe('new@test.com');
    expect(utenteAggiornato.nome).toBe('Originale');
  });
});

