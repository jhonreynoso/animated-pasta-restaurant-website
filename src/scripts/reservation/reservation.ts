export interface Reservation {
  name: string;
  partySize: string;
  /** As given by a date input: `YYYY-MM-DD`. */
  date: string;
  /** As given by a time input: `HH:MM`. */
  time: string;
}

/** Local calendar day. `toISOString` would shift it to UTC. */
export function toDateInputValue(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function dayAfter(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
}

function toReadableDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  return [day, month, year].join('/');
}

export function reservationMessage({ name, partySize, date, time }: Reservation): string {
  return (
    `Hola, soy ${name.trim()}. Quiero una mesa para ${partySize} ` +
    `el ${toReadableDate(date)} a las ${time}. (Demostración: no se envió nada.)`
  );
}
