interface NavigationLink {
  label: string;
  /** Anchor of a section on the page. */
  href: `#${string}`;
}

interface SiteContent {
  /** Restaurant name, shown in the header and in the closing section. */
  brand: string;
  /** Browser tab and social card title. */
  title: string;
  /** Search result and social card description. */
  description: string;
  navigation: readonly NavigationLink[];
  menu: {
    /** Each entry is one line of the heading. */
    headingLines: readonly string[];
  };
  diningRoom: {
    /** Each word enters on its own. */
    headingWords: readonly string[];
    text: string;
    photoAlt: string;
  };
  order: {
    heading: string;
    text: string;
  };
  reservation: {
    /** Each entry is one line of the heading. */
    headingLines: readonly string[];
    /** Party sizes offered in the form. */
    partySizes: readonly number[];
    /** 24-hour time the form opens with. */
    defaultTime: string;
  };
  /** Small print of the closing section. */
  disclaimer: string;
}

/** All the copy that does not belong to a dish. */
export const SITE: SiteContent = {
  brand: 'Sugo',
  title: 'Sugo, pasta fresca',
  description:
    'Demo de página web animada para un restaurante de pasta inventado. Una mesa de madera gira y trae cada plato al frente mientras el fondo cambia de color como salsa que chorrea.',
  navigation: [
    { label: 'Carta', href: '#carta' },
    { label: 'Pedido', href: '#pedido' },
    { label: 'Reserva', href: '#reserva' },
  ],
  menu: { headingLines: ['Cinco platos,', 'cinco salsas'] },
  diningRoom: {
    headingWords: ['Salsa', 'lenta,', 'mesa', 'larga'],
    text: 'La cocina está a la vista. Ves cómo se hace tu plato mientras llega el pan.',
    photoAlt: 'Salón del restaurante de noche, con arcos, lámparas encendidas y la cocina al fondo',
  },
  order: {
    heading: 'Pide para toda la mesa',
    text: 'Baja para girar la mesa y toca un plato para sumarlo.',
  },
  reservation: {
    headingLines: ['Guarda', 'tu mesa'],
    partySizes: [2, 3, 4, 5, 6, 8],
    defaultTime: '20:00',
  },
  disclaimer: 'Demostración con marca, textos y precios de ejemplo.',
};
