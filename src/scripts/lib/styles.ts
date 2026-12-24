/** Inline declarations usable both in an Astro `style` attribute and at runtime. */
export type StyleDeclarations = Readonly<Record<string, string | number>>;

export function applyStyles(element: HTMLElement, declarations: StyleDeclarations): void {
  for (const [property, value] of Object.entries(declarations)) {
    element.style.setProperty(property, String(value));
  }
}
