import { DISHES } from '../../data/dishes';
import { queryAllRequired, queryRequired } from '../lib/dom';
import { formatPrice } from '../lib/format';
import { allowsMotion, gsap } from '../lib/motion';
import { changeQuantity, orderTotal } from './order';

const PRICES = DISHES.map((dish) => dish.price);

export function initOrder(): void {
  const root = queryRequired(document, '[data-order]', HTMLElement);
  const quantityLabels = queryAllRequired(root, '[data-quantity]', HTMLElement);
  const total = queryRequired(root, '[data-order-total]', HTMLElement);
  let quantities: readonly number[] = DISHES.map((dish) => dish.startingQuantity);

  const update = (index: number, delta: number) => {
    quantities = changeQuantity(quantities, index, delta);
    quantityLabels.forEach((label, i) => {
      label.textContent = String(quantities[i] ?? 0);
    });
    total.textContent = formatPrice(orderTotal(quantities, PRICES));
  };

  const onEachClick = (selector: string, action: (dishIndex: number) => void) => {
    queryAllRequired(root, selector, HTMLButtonElement).forEach((button, i) => {
      button.addEventListener('click', () => {
        action(i);
      });
    });
  };

  onEachClick('[data-remove-dish]', (index) => {
    update(index, -1);
  });
  onEachClick('[data-add-dish]', (index) => {
    update(index, 1);
  });
  onEachClick('[data-order-dish]', (index) => {
    update(index, 1);
    // The total is far from the table, so it calls for attention.
    if (allowsMotion()) gsap.fromTo(total, { scale: 1.35 }, { scale: 1, duration: 0.4 });
  });
}
