/**
 * "Aberto agora" / "Fechado hoje": estado da loja calculado na hora de Lisboa,
 * a partir do horário oficial em CONTACT (data.ts).
 */
import { CONTACT, Language } from './data';

const TZ = 'Europe/Lisbon';
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export type OpenState =
  | { kind: 'open' }
  | { kind: 'later-today' }
  | { kind: 'closed-day' | 'after-hours'; nextDay: string; tomorrow: boolean };

/** Dia da semana e minutos desde a meia-noite, na hora de Lisboa. */
function lisbonNow(date: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return { day: WEEK.indexOf(get('weekday')), minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function openState(date: Date = new Date()): OpenState {
  const { day, minutes } = lisbonNow(date);
  const opens = toMinutes(CONTACT.opens);
  const closes = toMinutes(CONTACT.closes);
  const isOpenDay = (d: number) => CONTACT.openDays.includes(WEEK[d]);

  if (isOpenDay(day) && minutes >= opens && minutes < closes) return { kind: 'open' };
  if (isOpenDay(day) && minutes < opens) return { kind: 'later-today' };

  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    if (isOpenDay(d)) {
      return { kind: isOpenDay(day) ? 'after-hours' : 'closed-day', nextDay: WEEK[d], tomorrow: i === 1 };
    }
  }
  return { kind: 'closed-day', nextDay: WEEK[(day + 1) % 7], tomorrow: true };
}

const ON_DAY: Record<Language, Record<string, string>> = {
  pt: {
    Monday: 'na segunda-feira', Tuesday: 'na terça-feira', Wednesday: 'na quarta-feira', Thursday: 'na quinta-feira',
    Friday: 'na sexta-feira', Saturday: 'no sábado', Sunday: 'no domingo',
  },
  en: {
    Monday: 'on Monday', Tuesday: 'on Tuesday', Wednesday: 'on Wednesday', Thursday: 'on Thursday',
    Friday: 'on Friday', Saturday: 'on Saturday', Sunday: 'on Sunday',
  },
  es: {
    Monday: 'el lunes', Tuesday: 'el martes', Wednesday: 'el miércoles', Thursday: 'el jueves',
    Friday: 'el viernes', Saturday: 'el sábado', Sunday: 'el domingo',
  },
};
const TOMORROW: Record<Language, string> = { pt: 'amanhã', en: 'tomorrow', es: 'mañana' };

/** Frase curta para mostrar no site. O "·" fica preso à primeira parte (espaço não separável). */
export function openStateText(state: OpenState, lang: Language): string {
  const { opens, closes } = CONTACT;
  if (state.kind === 'open') {
    return { pt: `Aberto agora\u00a0· Fecha às ${closes}`, en: `Open now\u00a0· Closes at ${closes}`, es: `Abierto ahora\u00a0· Cierra a las ${closes}` }[lang];
  }
  if (state.kind === 'later-today') {
    return {
      pt: `Fechado agora\u00a0· Abrimos hoje às ${opens}`,
      en: `Closed now\u00a0· We open today at ${opens}`,
      es: `Cerrado ahora\u00a0· Abrimos hoy a las ${opens}`,
    }[lang];
  }
  const when = state.tomorrow ? TOMORROW[lang] : ON_DAY[lang][state.nextDay];
  const next = { pt: `Abrimos ${when} às ${opens}`, en: `We open ${when} at ${opens}`, es: `Abrimos ${when} a las ${opens}` }[lang];
  const first =
    state.kind === 'closed-day'
      ? { pt: 'Hoje estamos fechados', en: 'Closed today', es: 'Hoy estamos cerrados' }[lang]
      : { pt: 'Fechado agora', en: 'Closed now', es: 'Cerrado ahora' }[lang];
  return `${first}\u00a0· ${next}`;
}
