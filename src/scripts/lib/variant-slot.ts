import { cloneTemplate, queryAllRequired, queryRequired } from './dom';

export interface VariantSlot {
  /** Top-level elements currently in the slot. */
  elements: () => HTMLElement[];
  /** Replaces the content with the variant at that position and returns its elements. */
  show: (index: number) => HTMLElement[];
}

/**
 * Connects a `data-variant-slot="name"` container with its `<template data-variant="name">`
 * list: markup rendered at build time, one template per dish.
 */
export function createVariantSlot(root: ParentNode, name: string): VariantSlot {
  const slot = queryRequired(root, `[data-variant-slot="${name}"]`, HTMLElement);
  const templates = queryAllRequired(root, `[data-variant="${name}"]`, HTMLTemplateElement);
  templates.forEach(preloadImages);

  const elements = () => [...slot.children].filter((child) => child instanceof HTMLElement);

  return {
    elements,
    show(index) {
      const template = templates[index];
      if (!template) throw new Error(`No "${name}" variant at position ${index}`);
      slot.replaceChildren(cloneTemplate(template));
      return elements();
    },
  };
}

/** Images inside a template are not requested until it is cloned, which would be too late. */
function preloadImages(template: HTMLTemplateElement): void {
  for (const image of template.content.querySelectorAll('img')) {
    const preloaded = new Image();
    preloaded.fetchPriority = 'low';
    preloaded.src = image.src;
  }
}
