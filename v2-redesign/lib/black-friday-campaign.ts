export const BRASILIA_TZ = 'America/Sao_Paulo';

/** Aquecimento no dia 19. A venda abre no dia 6 de novembro. */
export const TEASER_START = '2026-10-19';
export const SALE_START = '2026-11-06';

/**
 * Primeiro dia em que o card já está fora do ar.
 * À meia-noite deste dia no fuso de Brasília (America/Sao_Paulo) a oferta some.
 */
export const SALE_END = '2026-12-01';

export type BlackFridayPhase = 'off' | 'aviso' | 'venda';

const SET_TIMEOUT_MAX = 2_147_483_647;

/**
 * Data civil em Brasília no formato YYYY-MM-DD.
 */
export function brasiliaCalendarDate(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: BRASILIA_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/**
 * Fase da campanha segundo o relógio de Brasília.
 * Sai do ar exatamente à meia-noite de {@link SALE_END}.
 */
export function resolveBlackFridayPhase(
  now: Date = new Date()
): BlackFridayPhase {
  const day = brasiliaCalendarDate(now);
  if (day < TEASER_START || day >= SALE_END) return 'off';
  if (day < SALE_START) return 'aviso';
  return 'venda';
}

/**
 * O card da Black Friday fica no ar até 23:59:59 de 30 de novembro
 * e sai à meia-noite de 1º de dezembro, horário de Brasília.
 */
export function isBlackFridayCardOnAir(now: Date = new Date()): boolean {
  return resolveBlackFridayPhase(now) !== 'off';
}

/**
 * Milissegundos até a próxima meia-noite em Brasília.
 * Usado para tirar o card do ar sem precisar recarregar a página.
 */
export function msUntilBrasiliaMidnight(now: Date = new Date()): number {
  const nextDay = addIsoDate(brasiliaCalendarDate(now), 1);
  const nextMidnight = brasiliaWallClockToUtc(nextDay);
  return Math.max(0, nextMidnight.getTime() - now.getTime());
}

export function subscribeBlackFridayPhase(
  onStoreChange: () => void
): () => void {
  const delay = Math.min(msUntilBrasiliaMidnight(), SET_TIMEOUT_MAX);
  const id = setTimeout(onStoreChange, delay);
  return () => clearTimeout(id);
}

function addIsoDate(isoDate: string, days: number): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day + days));
  return utc.toISOString().slice(0, 10);
}

function brasiliaWallClockToUtc(isoDate: string, time = '00:00:00'): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  const [hour, minute, second] = time.split(':').map(Number);
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, second);
  const offsetMs = timeZoneOffsetMs(new Date(utcGuess), BRASILIA_TZ);
  return new Date(utcGuess - offsetMs);
}

function timeZoneOffsetMs(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(date);

  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);

  const asUtc = Date.UTC(
    read('year'),
    read('month') - 1,
    read('day'),
    read('hour'),
    read('minute'),
    read('second')
  );

  return asUtc - date.getTime();
}
