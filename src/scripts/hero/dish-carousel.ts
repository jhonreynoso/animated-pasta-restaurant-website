import { DISHES, type Dish } from '../../data/dishes';
import { queryAllRequired } from '../lib/dom';
import { allowsMotion, gsap } from '../lib/motion';
import { shortestStep, wrapIndex } from './carousel';
import { createDishInfo } from './dish-info';
import { createFloatingIngredients } from './floating-ingredients';
import { createHeroWord } from './hero-word';
import { createSauceCurtain } from './sauce-curtain';
import { createServingTable } from './serving-table';

/** Moment of the pour in which the sauce hides everything and the content can be swapped. */
const SWAP_AT_SEC = 1.25;

/** Shows one dish at a time and animates the change between two of them. */
export function createDishCarousel(root: HTMLElement) {
  const word = createHeroWord(root);
  const info = createDishInfo(root);
  const table = createServingTable(root);
  const floating = createFloatingIngredients(root);
  const sauce = createSauceCurtain(root);
  const fadingParts = queryAllRequired(root, '[data-hero-fade]', HTMLElement);
  let activeIndex = 0;
  let isChanging = false;

  const showContent = (dish: Dish) => {
    info.show(dish, activeIndex);
    word.write(dish.word);
    floating.show(activeIndex);
  };

  const leave = () =>
    gsap
      .timeline({ defaults: { overwrite: 'auto' } })
      .to(word.letters(), { yPercent: -120, duration: 0.4, stagger: 0.03, ease: 'power3.in' }, 0)
      .to(fadingParts, { opacity: 0, y: 18, duration: 0.3 }, 0)
      .to(floating.items(), { scale: 0, duration: 0.4, stagger: 0.03, ease: 'back.in(1.6)' }, 0);

  const enter = () => {
    word.playEntrance({ duration: 0.7, stagger: 0.04 });
    gsap.from(floating.items(), {
      scale: 0,
      duration: 0.7,
      stagger: 0.05,
      ease: 'back.out(1.8)',
    });
    gsap.to(fadingParts, { opacity: 1, y: 0, duration: 0.45, stagger: 0.07 });
  };

  const animateChange = (dish: Dish, step: number) => {
    isChanging = true;
    gsap
      .timeline({
        onComplete() {
          isChanging = false;
        },
      })
      .add(leave(), 0)
      .add(table.spin(step), 0)
      .add(sauce.pour(dish.colors.background, SWAP_AT_SEC), 0)
      .add(() => {
        showContent(dish);
        sauce.clear();
        enter();
      }, SWAP_AT_SEC);
  };

  const goTo = (requestedIndex: number) => {
    const index = wrapIndex(requestedIndex, DISHES.length);
    const dish = DISHES[index];
    if (isChanging || index === activeIndex || !dish) return;

    const step = shortestStep(activeIndex, index, DISHES.length);
    activeIndex = index;
    table.markActive(index);
    if (allowsMotion()) {
      animateChange(dish, step);
      return;
    }
    table.jump(step);
    showContent(dish);
  };

  return {
    goTo,
    goBy(step: number) {
      goTo(activeIndex + step);
    },
    playIntro() {
      word.playEntrance({ duration: 0.9, stagger: 0.05 });
      table.playIntro();
    },
  };
}
