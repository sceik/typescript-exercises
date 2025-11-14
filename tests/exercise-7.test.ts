import { ProprietaBooleane, TipoOUndefined } from '../solutions/solution-7';

// Helper per i test sui tipi
type Assert<T, U> = (<V>() => V extends T ? 1 : 2) extends (<V>() => V extends U ? 1 : 2) ? true : false;

describe('Esercizio 7: Tipi Mappati e Condizionali', () => {
  test('ProprietaBooleane dovrebbe trasformare tutte le proprietà in boolean', () => {
    interface TestInterface {
      a: string;
      b: number;
    }
    type TestBooleano = ProprietaBooleane<TestInterface>;
    const isSame: Assert<TestBooleano, { a: boolean; b: boolean }> = true;
    expect(isSame).toBe(true);
  });

  test('TipoOUndefined dovrebbe funzionare come previsto', () => {
    const stringIsString: Assert<TipoOUndefined<string>, string> = true;
    const numberIsNumber: Assert<TipoOUndefined<number>, number> = true;
    const booleanIsBoolean: Assert<TipoOUndefined<boolean>, boolean> = true;
    const objectIsUndefined: Assert<TipoOUndefined<{}>, undefined> = true;
    const arrayIsUndefined: Assert<TipoOUndefined<string[]>, undefined> = true;
    const nullIsUndefined: Assert<TipoOUndefined<null>, undefined> = true;

    expect(stringIsString).toBe(true);
    expect(numberIsNumber).toBe(true);
    expect(booleanIsBoolean).toBe(true);
    expect(objectIsUndefined).toBe(true);
    expect(arrayIsUndefined).toBe(true);
    expect(nullIsUndefined).toBe(true);
  });
});

