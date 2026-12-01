import {
  isBlackFridayCardOnAir,
  msUntilBrasiliaMidnight,
  resolveBlackFridayPhase,
} from './black-friday-campaign';

describe('resolveBlackFridayPhase', () => {
  it('fica off até a meia-noite de 19/10 em Brasília', () => {
    expect(resolveBlackFridayPhase(new Date('2026-10-19T02:59:59.999Z'))).toBe(
      'off'
    );
    expect(resolveBlackFridayPhase(new Date('2026-10-19T03:00:00.000Z'))).toBe(
      'aviso'
    );
  });

  it('abre a venda à meia-noite de 6/11 em Brasília', () => {
    expect(resolveBlackFridayPhase(new Date('2026-11-06T02:59:59.999Z'))).toBe(
      'aviso'
    );
    expect(resolveBlackFridayPhase(new Date('2026-11-06T03:00:00.000Z'))).toBe(
      'venda'
    );
  });

  it('tira o card do ar à meia-noite de 1/12 em Brasília', () => {
    const lastSecond = new Date('2026-12-01T02:59:59.999Z');
    const midnight = new Date('2026-12-01T03:00:00.000Z');

    expect(resolveBlackFridayPhase(lastSecond)).toBe('venda');
    expect(isBlackFridayCardOnAir(lastSecond)).toBe(true);

    expect(resolveBlackFridayPhase(midnight)).toBe('off');
    expect(isBlackFridayCardOnAir(midnight)).toBe(false);
  });
});

describe('msUntilBrasiliaMidnight', () => {
  it('marca 1s antes da meia-noite de Brasília', () => {
    expect(msUntilBrasiliaMidnight(new Date('2026-12-01T02:59:59.000Z'))).toBe(
      1000
    );
  });

  it('marca 24h quando já é meia-noite em Brasília', () => {
    expect(msUntilBrasiliaMidnight(new Date('2026-12-01T03:00:00.000Z'))).toBe(
      24 * 60 * 60 * 1000
    );
  });
});
