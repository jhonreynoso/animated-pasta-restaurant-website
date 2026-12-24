import { cloneTemplate, queryAllRequired, queryRequired } from '../lib/dom';
import { gsap } from '../lib/motion';
import { letterCount, splitLetters } from './letters';

/** Giant word behind the table, split into letters that move one by one. */
export function createHeroWord(root: HTMLElement) {
  const word = queryRequired(root, '[data-hero-word]', HTMLElement);
  const letterTemplate = queryRequired(root, '[data-letter-template]', HTMLTemplateElement);
  const letters = () => queryAllRequired(word, '[data-letter]', HTMLElement);

  const createLetter = (character: string) => {
    const fragment = cloneTemplate(letterTemplate);
    queryRequired(fragment, '[data-letter]', HTMLElement).textContent = character;
    return fragment;
  };

  return {
    letters,
    write(text: string) {
      word.ariaLabel = text;
      word.style.setProperty('--letter-count', String(letterCount(text)));
      word.replaceChildren(...splitLetters(text).map(createLetter));
    },
    playEntrance(timing: { duration: number; stagger: number }) {
      gsap.from(letters(), { yPercent: 120, ease: 'power4.out', ...timing });
    },
  };
}
