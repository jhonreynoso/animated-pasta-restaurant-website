import { queryRequired } from '../lib/dom';
import { dayAfter, reservationMessage, toDateInputValue } from './reservation';

/** Writes the reservation message on the page. It never sends or stores anything. */
export function initReservationForm(): void {
  const form = queryRequired(document, '[data-reservation-form]', HTMLFormElement);
  const name = queryRequired(form, '[name="name"]', HTMLInputElement);
  const partySize = queryRequired(form, '[name="partySize"]', HTMLSelectElement);
  const date = queryRequired(form, '[name="date"]', HTMLInputElement);
  const time = queryRequired(form, '[name="time"]', HTMLInputElement);
  const message = queryRequired(form, '[data-reservation-message]', HTMLOutputElement);
  const submit = queryRequired(form, 'button', HTMLButtonElement);

  const today = new Date();
  date.min = toDateInputValue(today);
  date.value = toDateInputValue(dayAfter(today));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    message.textContent = reservationMessage({
      name: name.value,
      partySize: partySize.value,
      date: date.value,
      time: time.value,
    });
  });
  submit.disabled = false;
}
