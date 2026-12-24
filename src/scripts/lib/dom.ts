type ElementType<T extends Element> = new () => T;

/** Finds an element or fails with a message that names the broken hook. */
export function queryRequired<T extends Element>(
  root: ParentNode,
  selector: string,
  type: ElementType<T>,
): T {
  const element = root.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`Expected a ${type.name} matching "${selector}"`);
  }
  return element;
}

/** Finds every match, failing when there is none or when one has the wrong type. */
export function queryAllRequired<T extends Element>(
  root: ParentNode,
  selector: string,
  type: ElementType<T>,
): T[] {
  const elements = [...root.querySelectorAll(selector)];
  const matches = elements.filter((element): element is T => element instanceof type);
  if (matches.length === 0 || matches.length !== elements.length) {
    throw new Error(`Expected only ${type.name} elements matching "${selector}"`);
  }
  return matches;
}

export function cloneTemplate(template: HTMLTemplateElement): DocumentFragment {
  return document.importNode(template.content, true);
}
