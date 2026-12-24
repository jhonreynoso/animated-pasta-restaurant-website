import { queryRequired } from '../lib/dom';
import { revealLines } from './reveal-lines';

export function reservationScene(): void {
  revealLines(queryRequired(document, '[data-reservation]', HTMLElement));
}
