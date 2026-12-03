import { pathFor } from './routes';

export type Language = 'pt' | 'en' | 'es';

export interface Empanada {
  code: string;
  name: { [key in Language]: string };
  description: { [key in Language]: string };
  price: number;
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
  premium?: boolean;
  allergens: string[];
  /** Nome da foto em public/img (ex.: 'sabor-T'). Sem foto, o site mostra um espaço neutro. */
  photo?: string;
}

export interface Drink {
  id: string;
  name: { [key in Language]: string };
  premium?: boolean;
}

export interface DrinkCategory {
  title: { [key in Language]: string };
  items: Drink[];
}

export interface MenuOption {
  id: string;
  title: { [key in Language]: string };
  details: { [key in Language]: string };
  capacity: number;
  drinkCapacity: number;
}

export interface ExtraItem {
  id: string;
  name: { [key in Language]: string };
  description: { [key in Language]: string };
  price: number;
}

export const EMPANADAS: Empanada[] = [
  // --- CLÁSSICAS (3.50 €) ---
  {
    code: 'T',
    name: { pt: 'Vitela', en: 'Veal', es: 'Vitela' },
    description: {
      pt: 'Carne de vaca, cebola, pimento, ovo cozido e azeitona verde',
      en: 'Beef, onion, bell pepper, hard-boiled egg, and green olive',
      es: 'Carne de res, cebolla, pimiento, huevo cocido y aceituna verde'
    },
    price: 3.50,
    allergens: ['G', 'O']
  },
  {
    code: 'TX',
    name: { pt: 'Vitela Picante', en: 'Spicy Veal', es: 'Vitela Picante' },
    description: {
      pt: 'Carne de vaca, cebola, pimentos e pimentas variadas',
      en: 'Beef, onion, bell peppers, and assorted chili peppers',
      es: 'Carne de res, cebolla, pimientos y chiles variados'
    },
    price: 3.50,
    spicy: true,
    allergens: ['G']
  },
  {
    code: 'P',
    name: { pt: 'Frango', en: 'Chicken', es: 'Pollo' },
    description: {
      pt: 'Carne de frango, tomate, cebola e cebola japonesa',
      en: 'Chicken, tomato, onion, and japanese spring onion',
      es: 'Pollo, tomate, cebolla y cebolla japonesa'
    },
    price: 3.50,
    allergens: ['G']
  },
  {
    code: 'PX',
    name: { pt: 'Frango Picante', en: 'Spicy Chicken', es: 'Pollo Picante' },
    description: {
      pt: 'Carne de frango, cebola, aipo, lima kaffir e mistura de pimentas',
      en: 'Chicken, onion, celery, kaffir lime, and pepper blend',
      es: 'Pollo, cebolla, apio, lima kaffir y mezcla de pimientas'
    },
    price: 3.50,
    spicy: true,
    allergens: ['G', 'A']
  },
  {
    code: 'CL',
    name: { pt: 'Colares (Cachaço de Porco)', en: 'Colares (Slow-cooked Pork)', es: 'Colares (Cerdo)' },
    description: {
      pt: 'Cachaço de porco a baixa temperatura com cerveja preta, cebola, natas, pimenta, mostarda e mel',
      en: 'Slow-cooked pork with dark beer, onion, cream, pepper, mustard, and honey',
      es: 'Cerdo a baja temperatura con cerveza negra, cebolla, nata, pimienta, mostaza y miel'
    },
    price: 3.50,
    allergens: ['G', 'M', 'L']
  },
  {
    code: 'CA',
    name: { pt: 'Porco, Ananás e Lima', en: 'Pork, Pineapple and Lime', es: 'Cerdo, Piña y Lima' },
    description: {
      pt: 'Pá de porco, cebola roxa, pimentos, ananás caramelizado, coentros, sumo e raspa de lima.',
      en: 'Pork shoulder, red onion, bell peppers, caramelized pineapple, coriander, lime juice and zest.',
      es: 'Paleta de cerdo, cebolla roja, pimientos, piña caramelizada, cilantro, zumo y ralladura de lima.'
    },
    price: 3.50,
    allergens: ['G']
  },
  {
    code: 'CP',
    name: { pt: 'Chouriço Criollo e Provolone', en: 'Criollo Chorizo and Provolone', es: 'Chorizo Criollo y Provolone' },
    description: {
      pt: 'Chouriço criollo, cebola laminada, queijo provolone, tomate seco e vinho branco',
      en: 'Criollo chorizo, sliced onion, provolone cheese, sun-dried tomato, and white wine',
      es: 'Chorizo criollo, cebolla laminada, queso provolone, tomate seco y vino blanco'
    },
    price: 3.50,
    allergens: ['G', 'L']
  },
  {
    code: 'A',
    name: { pt: 'Atum', en: 'Tuna', es: 'Atún' },
    description: {
      pt: 'Atum, cebola, pimentos, ovo cozido, azeitonas verdes, tomate fresco e curgete',
      en: 'Tuna, onion, bell peppers, hard-boiled egg, green olives, fresh tomato, and zucchini',
      es: 'Atún, cebolla, pimientos, huevo cocido, aceitunas verdes, tomate fresco y calabacín'
    },
    price: 3.50,
    allergens: ['G', 'P', 'O']
  },
  {
    code: 'ER',
    name: { pt: 'Espinafres, Noz e Ricotta', en: 'Spinach, Walnuts and Ricotta', es: 'Espinacas, Nuez y Ricotta' },
    description: {
      pt: 'Espinafres, ricotta, cebola, nozes e queijos variados',
      en: 'Spinach, ricotta, onion, walnuts, and assorted cheeses',
      es: 'Espinacas, ricotta, cebolla, nueces y quesos variados'
    },
    price: 3.50,
    vegetarian: true,
    allergens: ['G', 'L', 'FC']
  },
  {
    code: 'CQ',
    name: { pt: 'Cebola e Queijo', en: 'Onion and Cheese', es: 'Cebolla y Queso' },
    description: {
      pt: 'Cebola na chapa e queijos variados',
      en: 'Grilled onion and assorted cheeses',
      es: 'Cebolla a la plancha y quesos variados'
    },
    price: 3.50,
    vegetarian: true,
    allergens: ['G', 'L']
  },

  // --- PREMIUM (4.00 €) ---
  {
    code: 'MP',
    name: { pt: 'Matambre', en: 'Matambre', es: 'Matambre' },
    description: {
      pt: 'Matambre (corte de vaca argentino), manjericão fresco, tomate natural e mistura de queijos.',
      en: 'Matambre (Argentine flank steak cut), fresh basil, natural tomato, and cheese blend.',
      es: 'Matambre (corte de ternera argentino), albahaca fresca, tomate natural y mezcla de quesos.'
    },
    price: 4.00,
    premium: true,
    allergens: ['G', 'L']
  },
  {
    code: 'ON',
    name: { pt: 'Osso Buco com Laranja', en: 'Osso Buco with Orange', es: 'Osso Buco con Naranja' },
    description: {
      pt: 'Ossobuco de vaca estufado com legumes, sumo e raspa de laranja, vinho tinto Malbec e mistura de malaguetas',
      en: 'Braised beef osso buco with vegetables, orange juice and zest, Malbec red wine, and chili blend',
      es: 'Ossobuco de ternera estofado con verduras, zumo y ralladura de naranja, vino tinto Malbec y mezcla de chiles'
    },
    price: 4.00,
    premium: true,
    allergens: ['G']
  },
  {
    code: 'R',
    name: { pt: 'Rabo de Boi', en: 'Oxtail', es: 'Rabo de Toro' },
    description: {
      pt: 'Rabo de boi, cenoura, cebola, vinho tinto Malbec e especiarias.',
      en: 'Oxtail, carrot, onion, Malbec red wine, and spices.',
      es: 'Rabo de toro, zanahoria, cebolla, vino tinto Malbec y especias.'
    },
    price: 4.00,
    premium: true,
    allergens: ['G']
  },
  {
    code: 'JQ',
    name: { pt: 'Mista', en: 'Ham and Cheese (Mista)', es: 'Mixta' },
    description: {
      pt: 'Fiambre e mistura de queijos',
      en: 'Ham and cheese blend',
      es: 'Jamón cocido y mezcla de quesos'
    },
    price: 4.00,
    premium: true,
    allergens: ['G', 'L']
  },
  {
    code: 'CH',
    name: { pt: 'Chouriço e Queijo', en: 'Chorizo and Cheese', es: 'Chorizo y Queso' },
    description: {
      pt: 'Chouriço, cebola caramelizada e mistura de queijos',
      en: 'Chorizo, caramelized onion, and cheese blend',
      es: 'Chorizo, cebolla caramelizada y mezcla de quesos'
    },
    price: 4.00,
    premium: true,
    allergens: ['G', 'L']
  },
  {
    code: 'CS',
    name: { pt: 'Queijo Cabra e Salva', en: 'Goat Cheese and Sage', es: 'Queso de Cabra y Salvia' },
    description: {
      pt: 'Queijo de cabra, pesto de salva e avelãs, mistura de queijos.',
      en: 'Goat cheese, sage and hazelnut pesto, cheese blend.',
      es: 'Queso de cabra, pesto de salvia y avellanas, mezcla de quesos.'
    },
    price: 4.00,
    premium: true,
    vegetarian: true,
    allergens: ['L', 'FC']
  },
  {
    code: 'Q',
    name: { pt: '4 Queijos', en: '4 Cheeses', es: '4 Quesos' },
    description: {
      pt: 'Provolone picante, queijos variados e chimichurri',
      en: 'Spicy provolone, assorted cheeses, and chimichurri',
      es: 'Provolone picante, quesos variados y chimichurri'
    },
    price: 4.00,
    premium: true,
    spicy: true,
    vegetarian: true,
    allergens: ['G', 'L']
  },
  {
    code: 'ST',
    name: { pt: 'Cogumelos e Trufa', en: 'Mushrooms and Truffle', es: 'Setas y Trufa' },
    description: {
      pt: 'Cogumelos, tartufata (pasta de trufa), cebola, tomilho fresco e queijos variados',
      en: 'Mushrooms, tartufata (truffle paste), onion, fresh thyme, and assorted cheeses',
      es: 'Setas, tartufata (pasta de trufa), cebolla, tomillo fresco y quesos variados'
    },
    price: 4.00,
    premium: true,
    vegetarian: true,
    allergens: ['L', 'FC']
  },
  {
    code: 'TA',
    name: { pt: 'Tomate e Manjericão', en: 'Tomato and Basil', es: 'Tomate y Albahaca' },
    description: {
      pt: 'Tomate fresco, tomate seco, manjericão fresco e queijos variados',
      en: 'Fresh tomato, sun-dried tomato, fresh basil, and assorted cheeses',
      es: 'Tomate fresco, tomate seco, albahaca fresca y quesos variados'
    },
    price: 4.00,
    premium: true,
    vegetarian: true,
    allergens: ['G', 'L']
  }
];

export type FlavourGroup = 'carne' | 'peixe-veg' | 'premium-carne' | 'premium-veg';

/** Secções da carta. O grupo é calculado a partir dos dados do sabor (premium, vegetariana, peixe). */
export const FLAVOUR_GROUPS: { id: FlavourGroup; title: { [key in Language]: string } }[] = [
  { id: 'carne', title: { pt: 'Carne', en: 'Meat', es: 'Carne' } },
  { id: 'peixe-veg', title: { pt: 'Peixe e vegetarianas', en: 'Fish & vegetarian', es: 'Pescado y vegetarianas' } },
  { id: 'premium-carne', title: { pt: 'Premium de carne', en: 'Premium meat', es: 'Premium de carne' } },
  { id: 'premium-veg', title: { pt: 'Premium vegetarianas', en: 'Premium vegetarian', es: 'Premium vegetarianas' } },
];

export function groupOf(e: Empanada): FlavourGroup {
  if (e.premium) return e.vegetarian ? 'premium-veg' : 'premium-carne';
  return e.vegetarian || e.allergens.includes('P') ? 'peixe-veg' : 'carne';
}

export const EXTRAS: ExtraItem[] = [
  {
    id: 'chimi',
    name: {
      pt: 'Molho Chimichurri',
      en: 'Chimichurri Sauce',
      es: 'Salsa Chimichurri'
    },
    description: {
      pt: 'Receita tradicional da casa com salsa fresca, orégãos, alho, azeite virgem extra e especiarias.',
      en: 'Traditional house recipe with fresh parsley, oregano, garlic, extra virgin olive oil, and spices.',
      es: 'Receta tradicional de la casa con perejil fresco, orégano, ajo, aceite de oliva virgen extra y especias.'
    },
    price: 1.00
  }
];

/* ----------------------------------------------------------------------------
 * Sobremesas e sopa. Sem preços: o site não mostra preços (`price` fica vazio).
 * -------------------------------------------------------------------------- */
export interface SideItem {
  id: string;
  name: { [key in Language]: string };
  description: { [key in Language]: string };
  /** Recorte com fundo transparente em public/img (gerado por scripts/fotos.py). */
  photo: string;
  /** Preço: não se publica (fica vazio). */
  price?: number;
}

export const DESSERTS: SideItem[] = [
  {
    id: 'crepe',
    name: { pt: 'Crepe com gelado', en: 'Crêpe with ice cream', es: 'Crepe con helado' },
    description: {
      pt: 'Crepe de chocolate com gelado.',
      en: 'Chocolate crêpe with ice cream.',
      es: 'Crepe de chocolate con helado.',
    },
    photo: 'crepe',
  },
];

/**
 * Sopa do dia: só no inverno. Para a esconder no verão, mudar `disponivel` para false
 * (desaparece do site, do JSON-LD e do llms.txt).
 */
export const SOUP: SideItem & { disponivel: boolean } = {
  disponivel: true,
  id: 'sopa',
  name: {
    pt: 'Sopa do dia: creme de legumes',
    en: 'Soup of the day: cream of vegetable soup',
    es: 'Sopa del día: crema de verduras',
  },
  description: {
    pt: 'Só no inverno.',
    en: 'Winter only.',
    es: 'Solo en invierno.',
  },
  photo: 'sopa',
};

export const DRINKS: DrinkCategory[] = [
  {
    title: { pt: 'Águas e Sumos', en: 'Water and Juices', es: 'Aguas y Zumos' },
    items: [
      {
        id: 'sumos-naturais',
        name: {
          pt: 'Sumos naturais (Ananás, Manga e Morango)',
          en: 'Fresh juices (Pineapple, Mango and Strawberry)',
          es: 'Zumos naturales (Piña, Mango y Fresa)',
        },
      },
      { id: 'd1', name: { pt: 'Água 0,33cl', en: 'Mineral Water 0.33cl', es: 'Agua 0,33cl' } },
      { id: 'd2', name: { pt: 'Frize 0,25cl', en: 'Frize Sparkling Water 0.25cl', es: 'Frize con gas 0,25cl' } },
      { id: 'd3', name: { pt: 'Sumol (Maracujá, Ananás e Laranja)', en: 'Sumol (Passion Fruit, Pineapple, Orange)', es: 'Sumol (Maracuyá, Piña y Naranja)' } },
      { id: 'd4', name: { pt: '7Up', en: '7Up', es: '7Up' } },
      { id: 'd5', name: { pt: 'Iced Tea (Pêssego, Limão e Manga)', en: 'Iced Tea (Peach, Lemon, Mango)', es: 'Iced Tea (Melocotón, Limón y Mango)' } },
      { id: 'd6', name: { pt: 'Pepsi', en: 'Pepsi', es: 'Pepsi' } },
      { id: 'd7', name: { pt: 'Pepsi 0', en: 'Pepsi Zero', es: 'Pepsi 0' } },
      { id: 'd8', name: { pt: 'Compal (Pêssego, Maçã, Pêra Rocha, Laranja do Algarve, Manga)', en: 'Compal (Peach, Apple, Pear, Orange, Mango)', es: 'Compal (Melocotón, Manzana, Pera, Naranja, Mango)' } }
    ]
  },
  {
    title: { pt: 'Outras Bebidas & Cervejas', en: 'Other Drinks & Beers', es: 'Otras Bebidas y Cervezas' },
    items: [
      { id: 'd9', name: { pt: 'Heineken 0,25cl', en: 'Heineken 0.25cl', es: 'Heineken 0,25cl' } },
      { id: 'd10', name: { pt: 'Estrella Damm 0,25cl', en: 'Estrella Damm 0.25cl', es: 'Estrella Damm 0,25cl' } },
      { id: 'd11', name: { pt: 'Estrella Damm 0,33cl', en: 'Estrella Damm 0.33cl', es: 'Estrella Damm 0,33cl' } },
      { id: 'd12', name: { pt: 'Free Damm (Sem Álcool)', en: 'Free Damm (Non-Alcoholic)', es: 'Free Damm (Sin Alcohol)' } },
      { id: 'd13', name: { pt: 'Somersby 0,33cl', en: 'Somersby Cider 0.33cl', es: 'Sidra Somersby 0,33cl' }, premium: true },
      { id: 'd14', name: { pt: 'Corona', en: 'Corona', es: 'Corona' }, premium: true }
    ]
  }
];

export const MENUS: MenuOption[] = [
  {
    id: 'm3',
    title: { pt: 'Menu 3 Empanadas', en: 'Menu 3 Empanadas', es: 'Menú 3 Empanadas' },
    details: { pt: '3 Empanadas à escolha + 1 Bebida', en: '3 Empanadas of choice + 1 Drink', es: '3 Empanadas a elección + 1 Bebida' },
    capacity: 3,
    drinkCapacity: 1
  },
  {
    id: 'm6',
    title: { pt: 'Menu 6 Empanadas', en: 'Menu 6 Empanadas', es: 'Menú 6 Empanadas' },
    details: { pt: '6 Empanadas à escolha + 2 Bebidas', en: '6 Empanadas of choice + 2 Drinks', es: '6 Empanadas a elección + 2 Bebidas' },
    capacity: 6,
    drinkCapacity: 2
  },
  {
    id: 'm12',
    title: { pt: 'Menu 12 Empanadas', en: 'Menu 12 Empanadas', es: 'Menú 12 Empanadas' },
    details: { pt: '12 Empanadas à escolha + 4 Bebidas', en: '12 Empanadas of choice + 4 Drinks', es: '12 Empanadas a elección + 4 Bebidas' },
    capacity: 12,
    drinkCapacity: 4
  }
];

export const ALLERGENS: { code: string; name: { [key in Language]: string } }[] = [
  { code: 'G', name: { pt: 'Glúten', en: 'Gluten', es: 'Gluten' } },
  { code: 'L', name: { pt: 'Leite', en: 'Milk / Dairy', es: 'Leche' } },
  { code: 'O', name: { pt: 'Ovo', en: 'Egg', es: 'Huevo' } },
  { code: 'P', name: { pt: 'Peixe', en: 'Fish', es: 'Pescado' } },
  { code: 'FC', name: { pt: 'Frutos de casca rija', en: 'Nuts', es: 'Frutos de cáscara' } },
  { code: 'M', name: { pt: 'Mostarda', en: 'Mustard', es: 'Mostaza' } },
  { code: 'A', name: { pt: 'Aipo', en: 'Celery', es: 'Apio' } }
];

type T = { [key in Language]: string };

/**
 * Informação oficial do Al'Horno, igual ao Google Business Profile.
 * Alterar aqui atualiza o site, o JSON-LD, o llms.txt e o sitemap.
 */
export const CONTACT = {
  name: "Al'Horno",
  street: 'Av. do Atlântico S/N',
  village: 'Aldeia da Praia',
  postalCode: '2705-288',
  town: 'Colares',
  municipality: 'Sintra',
  country: 'Portugal',
  /** Morada completa numa linha, escrita sempre da mesma forma. */
  address: 'Av. do Atlântico S/N, Aldeia da Praia, 2705-288 Colares (Sintra), Portugal',
  /** Coordenadas do Plus Code RG9P+92 Colares (código completo 8CCGRG9P+92). */
  plusCode: 'RG9P+92 Colares',
  geo: { latitude: 38.81844, longitude: -9.46494 } as null | { latitude: number; longitude: number },
  opens: '12:30',
  closes: '22:30',
  /** Dias abertos (schema.org). Encerrado à quarta-feira. */
  openDays: ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  priceRange: '5–10 €',
  siteUrl: 'https://www.alhorno.pt',
  mapsUrl: 'https://share.google/9OhowbjjeGXKDgI0F',
  /**
   * Avaliação no Google (só texto visível; NÃO vai para o JSON-LD, porque o Google não aceita
   * opiniões marcadas pelo próprio negócio). Atualizar à mão de vez em quando.
   */
  googleRating: { rating: 4.9, count: 39, checked: '2026-12-03' },
  instagramHandle: '@al.horno_pt',
  instagramUrl: 'https://www.instagram.com/al.horno_pt/',
  email: 'alhempanadas@gmail.com',
  uberEatsUrl: 'https://www.ubereats.com/pt/store/al-horno/9JfmUE8GWs2ds3R9k3foiA?ps=1',
  uberEatsStore: 'Al Horno',
  locality: 'Aldeia da Praia',
};

export const UI_TEXT = {
  languageLabel: { pt: 'Idioma', en: 'Language', es: 'Idioma' } as T,
  tagline: { pt: 'Empanadas argentinas', en: 'Argentinian empanadas', es: 'Empanadas argentinas' } as T,
  closed: {
    short: { pt: 'Encerra às quartas-feiras', en: 'Closed on Wednesdays', es: 'Cerrado los miércoles' } as T,
  },
  hours: {
    title: { pt: 'Horário', en: 'Opening hours', es: 'Horario' } as T,
    days: {
      pt: 'Segunda, terça, quinta, sexta, sábado e domingo',
      en: 'Monday, Tuesday, Thursday, Friday, Saturday and Sunday',
      es: 'Lunes, martes, jueves, viernes, sábado y domingo',
    } as T,
    address: { pt: 'Morada', en: 'Address', es: 'Dirección' } as T,
  },
  nav: {
    home: { pt: 'Início', en: 'Home', es: 'Inicio' } as T,
    main: { pt: 'Navegação principal', en: 'Main navigation', es: 'Navegación principal' } as T,
    back: { pt: 'Voltar ao início', en: 'Back to home', es: 'Volver al inicio' } as T,
    skip: { pt: 'Saltar para o conteúdo', en: 'Skip to content', es: 'Saltar al contenido' } as T,
    newWindow: { pt: '(abre noutra janela)', en: '(opens in a new window)', es: '(se abre en otra ventana)' } as T,
  },
  sections: {
    empanadas: { pt: 'Empanadas', en: 'Empanadas', es: 'Empanadas' } as T,
    drinks: { pt: 'Bebidas', en: 'Drinks', es: 'Bebidas' } as T,
    menus: { pt: 'Menus', en: 'Combos', es: 'Menús' } as T,
    events: { pt: 'Eventos', en: 'Events', es: 'Eventos' } as T,
  },
  hero: {
    title: {
      pt: 'O teu espaço de Empanadas favorito.',
      en: 'Your favourite Empanada spot.',
      es: 'Tu lugar de Empanadas favorito.',
    } as T,
    /** Linha curta por baixo da frase principal. */
    text: {
      pt: 'Empanadas argentinas na Aldeia da Praia, Sintra.',
      en: 'Argentinian empanadas in Aldeia da Praia, Sintra.',
      es: 'Empanadas argentinas en Aldeia da Praia, Sintra.',
    } as T,
    seeFlavours: { pt: 'Ver sabores', en: 'See flavours', es: 'Ver sabores' } as T,
    heroAlt: {
      pt: "Tábua Al'Horno com quatro empanadas, chimichurri e lima",
      en: "Al'Horno board with four empanadas, chimichurri and lime",
      es: "Tabla Al'Horno con cuatro empanadas, chimichurri y lima",
    } as T,
  },
  desserts: { pt: 'Sobremesas', en: 'Desserts', es: 'Postres' } as T,
  soupTitle: { pt: 'Sopa', en: 'Soup', es: 'Sopa' } as T,
  winter: { pt: 'Inverno', en: 'Winter', es: 'Invierno' } as T,
  alsoEyebrow: { pt: 'Para acompanhar', en: 'On the side', es: 'Para acompañar' } as T,
  googleReviews: {
    label: (rating: number, count: number): T => ({
      pt: `${rating.toLocaleString('pt-PT')} no Google · ${count} opiniões`,
      en: `${rating.toLocaleString('en-GB')} on Google · ${count} reviews`,
      es: `${rating.toLocaleString('es-ES')} en Google · ${count} opiniones`,
    }),
    aria: (rating: number, count: number): T => ({
      pt: `Avaliação de ${rating.toLocaleString('pt-PT')} em 5 no Google, com ${count} opiniões. Ver no Google Maps`,
      en: `Rated ${rating.toLocaleString('en-GB')} out of 5 on Google, from ${count} reviews. See on Google Maps`,
      es: `Valoración de ${rating.toLocaleString('es-ES')} sobre 5 en Google, con ${count} opiniones. Ver en Google Maps`,
    }),
  },
  faqTitle: { pt: 'Perguntas frequentes', en: 'Frequently asked questions', es: 'Preguntas frecuentes' } as T,
  menuEyebrow: { pt: 'O menu', en: 'The menu', es: 'El menú' } as T,
  chimichurri: {
    eyebrow: { pt: 'O par perfeito', en: 'The perfect match', es: 'La pareja perfecta' } as T,
    note: {
      pt: 'Peça à parte, para acompanhar qualquer empanada.',
      en: 'Order it on the side, with any empanada.',
      es: 'Pídala aparte, para acompañar cualquier empanada.',
    } as T,
    alt: {
      pt: 'Empanada a ser molhada numa taça de chimichurri',
      en: 'Empanada being dipped in a bowl of chimichurri',
      es: 'Empanada mojándose en un cuenco de chimichurri',
    } as T,
  },
  photoAlt: {
    empanadas: { pt: 'Empanada aberta com recheio de carne', en: 'Empanada cut open with meat filling', es: 'Empanada abierta con relleno de carne' } as T,
    menus: { pt: 'Empanadas numa caixa de take-away com chimichurri', en: 'Empanadas in a takeaway box with chimichurri', es: 'Empanadas en una caja para llevar con chimichurri' } as T,
    drinks: { pt: 'Sumo natural, chimichurri e empanada numa esplanada', en: 'Fresh juice, chimichurri and an empanada on a terrace', es: 'Zumo natural, chimichurri y una empanada en una terraza' } as T,
    events: { pt: 'Grupo à mesa a partilhar empanadas', en: 'Group at the table sharing empanadas', es: 'Grupo en la mesa compartiendo empanadas' } as T,
  },
  home: {
    empanadasDesc: (classic: number, premium: number): T => ({
      pt: `${classic} clássicas e ${premium} premium, com opções de carne, peixe e vegetarianas.`,
      en: `${classic} classics and ${premium} premium, with meat, fish and vegetarian options.`,
      es: `${classic} clásicas y ${premium} premium, con opciones de carne, pescado y vegetarianas.`,
    }),
    varieties: (n: number): T => ({ pt: `${n} variedades`, en: `${n} varieties`, es: `${n} variedades` }),
    drinksDesc: {
      pt: 'Sumos naturais, águas, refrigerantes, cervejas e carta de vinhos.',
      en: 'Fresh juices, water, soft drinks, beers and wine list.',
      es: 'Zumos naturales, aguas, refrescos, cervezas y carta de vinos.',
    } as T,
    menusDesc: {
      pt: 'Menus de 3, 6 e 12 empanadas com bebidas, para partilhar.',
      en: 'Combos of 3, 6 and 12 empanadas with drinks, to share.',
      es: 'Menús de 3, 6 y 12 empanadas con bebidas, para compartir.',
    } as T,
    findUs: { pt: 'Onde estamos', en: 'Find us', es: 'Dónde estamos' } as T,
  },
  ubereats: {
    title: { pt: 'Encomendar no Uber Eats', en: 'Order on Uber Eats', es: 'Pedir en Uber Eats' } as T,
    store: { pt: 'Loja "Al Horno"', en: 'Store "Al Horno"', es: 'Tienda "Al Horno"' } as T,
    subtitle: {
      pt: `Procure a loja "Al Horno" — entrega em casa`,
      en: `Look for the "Al Horno" store — home delivery`,
      es: `Busque la tienda "Al Horno" — entrega a domicilio`,
    } as T,
  },
  events: {
    eyebrow: { pt: 'Festas, empresas e celebrações', en: 'Parties, companies and celebrations', es: 'Fiestas, empresas y celebraciones' } as T,
    title: { pt: 'Encomendas para eventos', en: 'Event orders', es: 'Pedidos para eventos' } as T,
    text: {
      pt: 'Festas, aniversários, empresas ou casamentos: preparamos fornadas à medida. Diga-nos a data, o número de pessoas e o local, e enviamos um orçamento sem compromisso.',
      en: 'Parties, birthdays, corporate events or weddings: we bake batches to measure. Tell us the date, number of guests and location, and we will send you a no-obligation quote.',
      es: 'Fiestas, cumpleaños, empresas o bodas: preparamos horneadas a medida. Indíquenos la fecha, el número de personas y el lugar, y le enviaremos un presupuesto sin compromiso.',
    } as T,
    cta: { pt: 'Pedir orçamento', en: 'Request a quote', es: 'Pedir presupuesto' } as T,
    whatsapp: { pt: 'Pedir orçamento por WhatsApp', en: 'Request a quote on WhatsApp', es: 'Pedir presupuesto por WhatsApp' } as T,
    byEmail: { pt: 'Por e-mail', en: 'By email', es: 'Por email' } as T,
    whatsappMessage: {
      pt: 'Olá Al\'Horno! Gostava de pedir um orçamento para um evento.\n\nData:\nNúmero de pessoas:\nLocal:\nTipo de evento:',
      en: 'Hello Al\'Horno! I would like to request a quote for an event.\n\nDate:\nNumber of guests:\nLocation:\nType of event:',
      es: '¡Hola Al\'Horno! Me gustaría pedir un presupuesto para un evento.\n\nFecha:\nNúmero de personas:\nLugar:\nTipo de evento:',
    } as T,
    copy: { pt: 'Copiar e-mail', en: 'Copy email', es: 'Copiar email' } as T,
    copied: { pt: 'E-mail copiado!', en: 'Email copied!', es: '¡Email copiado!' } as T,
    subject: {
      pt: "Pedido de orçamento — evento Al'Horno",
      en: "Quote request — Al'Horno event",
      es: "Solicitud de presupuesto — evento Al'Horno",
    } as T,
    body: {
      pt: 'Olá Al\'Horno,\n\nGostaria de pedir um orçamento para um evento.\n\nData:\nNúmero de pessoas:\nLocal:\nTipo de evento:\nNome e telefone:\n\nObrigado!',
      en: 'Hello Al\'Horno,\n\nI would like to request a quote for an event.\n\nDate:\nNumber of guests:\nLocation:\nType of event:\nName and phone:\n\nThank you!',
      es: 'Hola Al\'Horno,\n\nMe gustaría pedir un presupuesto para un evento.\n\nFecha:\nNúmero de personas:\nLugar:\nTipo de evento:\nNombre y teléfono:\n\n¡Gracias!',
    } as T,
  },
  filters: {
    label: { pt: 'Filtrar empanadas', en: 'Filter empanadas', es: 'Filtrar empanadas' } as T,
    all: { pt: 'Todas', en: 'All', es: 'Todas' } as T,
    classicas: { pt: 'Clássicas', en: 'Classics', es: 'Clásicas' } as T,
    premium: { pt: 'Premium', en: 'Premium', es: 'Premium' } as T,
    veg: { pt: 'Vegetarianas', en: 'Vegetarian', es: 'Vegetarianas' } as T,
  },
  tags: {
    premium: { pt: 'Premium', en: 'Premium', es: 'Premium' } as T,
    spicy: { pt: 'Picante', en: 'Spicy', es: 'Picante' } as T,
    veg: { pt: 'Vegetariana', en: 'Vegetarian', es: 'Vegetariana' } as T,
    special: { pt: 'Especial', en: 'Special', es: 'Especial' } as T,
  },
  allergensLabel: { pt: 'Alergénios', en: 'Allergens', es: 'Alérgenos' } as T,
  allergensLegend: { pt: 'Legenda de alergénios', en: 'Allergen key', es: 'Leyenda de alérgenos' } as T,
  results: (n: number): T => ({
    pt: n === 1 ? '1 empanada' : `${n} empanadas`,
    en: n === 1 ? '1 empanada' : `${n} empanadas`,
    es: n === 1 ? '1 empanada' : `${n} empanadas`,
  }),
  menusIntro: {
    pt: 'Combinações para uma refeição individual ou para partilhar.',
    en: 'Combos for a meal on your own or to share.',
    es: 'Combinaciones para una comida individual o para compartir.',
  } as T,
  wineNote: {
    title: { pt: 'Carta de Vinhos', en: 'Wine List', es: 'Carta de Vinos' } as T,
    description: {
      pt: 'Dispomos também de carta de vinhos. Pergunte à nossa equipa ao balcão.',
      en: 'We also have a wine list. Please ask our team at the counter.',
      es: 'Disponemos también de carta de vinos. Pregunte a nuestro equipo en el mostrador.',
    } as T,
  },
  extrasTitle: { pt: 'Molhos & Extras', en: 'Sauces & Extras', es: 'Salsas y Extras' } as T,
  prepNote: {
    pt: 'Clássicas e premium, de carne, peixe e vegetarianas.',
    en: 'Classic and premium, with meat, fish and vegetarian options.',
    es: 'Clásicas y premium, de carne, pescado y vegetarianas.',
  } as T,
  allergenWarning: {
    pt: 'Todos os produtos podem conter vestígios de glúten, leite, ovo, soja, frutos de casca rija e outros alergénios devido aos métodos de confeção e manipulação.',
    en: 'All products may contain traces of gluten, milk, egg, soy, nuts and other allergens due to cooking and handling methods.',
    es: 'Todos los productos pueden contener trazas de gluten, leche, huevo, soja, frutos de cáscara y otros alérgenos debido a los métodos de elaboración y manipulación.',
  } as T,
  vatNote: {
    pt: 'Os valores apresentados já incluem IVA à taxa legal em vigor.',
    en: 'Prices include VAT at the legal rate in force.',
    es: 'Los precios incluyen IVA al tipo legal vigente.',
  } as T,
  search: {
    placeholder: { pt: 'Pesquisar pelo nome…', en: 'Search by name…', es: 'Buscar por nombre…' } as T,
    label: { pt: 'Pesquisar empanada pelo nome', en: 'Search empanada by name', es: 'Buscar empanada por nombre' } as T,
    clear: { pt: 'Limpar pesquisa', en: 'Clear search', es: 'Borrar búsqueda' } as T,
    noResults: { pt: 'Nenhuma empanada encontrada para', en: 'No empanadas found for', es: 'No se encontraron empanadas para' } as T,
    resetFilters: { pt: 'Mostrar todas', en: 'Show all', es: 'Mostrar todas' } as T,
  },
  footer: {
    contacts: { pt: 'Contactos', en: 'Contacts', es: 'Contactos' } as T,
    order: { pt: 'Encomendar', en: 'Order', es: 'Pedir' } as T,
    rights: { pt: 'Empanadas argentinas', en: 'Argentinian empanadas', es: 'Empanadas argentinas' } as T,
  },
};


/* ----------------------------------------------------------------------------
 * Perguntas frequentes: aparecem na página inicial e no JSON-LD (FAQPage).
 * As respostas usam só os dados oficiais acima.
 * -------------------------------------------------------------------------- */
const VEG = EMPANADAS.filter((e) => e.vegetarian);
const list = (items: string[], and: string) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} ${and} ${items[items.length - 1]}` : items.join('');
const vegNames = (l: Language) => list(VEG.map((e) => e.name[l]), l === 'en' ? 'and' : 'e');
const CLASSIC_N = EMPANADAS.filter((e) => !e.premium).length;
const PREMIUM_N = EMPANADAS.length - CLASSIC_N;

/** Ligação dentro de uma resposta: o texto em `text` tem de aparecer tal e qual na resposta. */
export type FaqLink = { text: { [key in Language]: string }; href: (lang: Language) => string; external?: boolean };

export const FAQ: {
  q: { [key in Language]: string };
  a: { [key in Language]: string };
  links?: FaqLink[];
}[] = [
  {
    q: {
      pt: "Onde fica o Al'Horno?",
      en: "Where is Al'Horno?",
      es: "¿Dónde está Al'Horno?",
    },
    links: [
      { text: { pt: CONTACT.address, en: CONTACT.address, es: CONTACT.address }, href: () => CONTACT.mapsUrl, external: true },
    ],
    a: {
      pt: `O Al'Horno fica na ${CONTACT.address}.`,
      en: `Al'Horno is at ${CONTACT.address}.`,
      es: `Al'Horno está en ${CONTACT.address}.`,
    },
  },
  {
    q: {
      pt: "Qual é o horário do Al'Horno? Em que dia está fechado?",
      en: "What are Al'Horno's opening hours? Which day is it closed?",
      es: "¿Cuál es el horario de Al'Horno? ¿Qué día cierra?",
    },
    a: {
      pt: `Abrimos à segunda, terça, quinta, sexta, sábado e domingo, das ${CONTACT.opens} às ${CONTACT.closes}. Estamos encerrados à quarta-feira.`,
      en: `We are open Monday, Tuesday, Thursday, Friday, Saturday and Sunday, from ${CONTACT.opens} to ${CONTACT.closes}. We are closed on Wednesdays.`,
      es: `Abrimos lunes, martes, jueves, viernes, sábado y domingo, de ${CONTACT.opens} a ${CONTACT.closes}. Cerramos los miércoles.`,
    },
  },
  {
    q: {
      pt: "Que empanadas há no Al'Horno?",
      en: "What empanadas does Al'Horno have?",
      es: "¿Qué empanadas hay en Al'Horno?",
    },
    links: [
      {
        text: {
          pt: `${EMPANADAS.length} sabores de empanadas argentinas`,
          en: `${EMPANADAS.length} flavours of Argentinian empanadas`,
          es: `${EMPANADAS.length} sabores de empanadas argentinas`,
        },
        href: (l) => pathFor('empanadas', l),
      },
      {
        text: { pt: 'menus de 3, 6 e 12 empanadas', en: 'combos of 3, 6 and 12 empanadas', es: 'menús de 3, 6 y 12 empanadas' },
        href: (l) => pathFor('menus', l),
      },
    ],
    a: {
      pt: `Temos ${EMPANADAS.length} sabores de empanadas argentinas: ${CLASSIC_N} clássicos e ${PREMIUM_N} premium, com opções de carne, peixe e vegetarianas. Também há menus de 3, 6 e 12 empanadas com bebidas.`,
      en: `We have ${EMPANADAS.length} flavours of Argentinian empanadas: ${CLASSIC_N} classic and ${PREMIUM_N} premium, with meat, fish and vegetarian options. There are also combos of 3, 6 and 12 empanadas with drinks.`,
      es: `Tenemos ${EMPANADAS.length} sabores de empanadas argentinas: ${CLASSIC_N} clásicos y ${PREMIUM_N} premium, con opciones de carne, pescado y vegetarianas. También hay menús de 3, 6 y 12 empanadas con bebidas.`,
    },
  },
  {
    q: {
      pt: 'Há empanadas vegetarianas?',
      en: 'Are there vegetarian empanadas?',
      es: '¿Hay empanadas vegetarianas?',
    },
    links: [
      {
        text: { pt: 'sabores vegetarianos', en: 'vegetarian flavours', es: 'sabores vegetarianos' },
        href: (l) => pathFor('empanadas', l),
      },
    ],
    a: {
      pt: `Sim, há ${VEG.length} sabores vegetarianos: ${vegNames('pt')}.`,
      en: `Yes, there are ${VEG.length} vegetarian flavours: ${vegNames('en')}.`,
      es: `Sí, hay ${VEG.length} sabores vegetarianos: ${vegNames('es')}.`,
    },
  },
  {
    q: {
      pt: 'Fazem entregas ao domicílio?',
      en: 'Do you deliver?',
      es: '¿Hacen entregas a domicilio?',
    },
    links: [
      { text: { pt: 'Uber Eats', en: 'Uber Eats', es: 'Uber Eats' }, href: () => CONTACT.uberEatsUrl, external: true },
    ],
    a: {
      pt: `Sim, pelo Uber Eats. Procure a loja "${CONTACT.uberEatsStore}".`,
      en: `Yes, through Uber Eats. Look for the "${CONTACT.uberEatsStore}" store.`,
      es: `Sí, por Uber Eats. Busque la tienda "${CONTACT.uberEatsStore}".`,
    },
  },
  {
    q: {
      pt: 'Aceitam encomendas para festas, eventos e empresas? Como peço orçamento?',
      en: 'Do you take orders for parties, events and companies? How do I request a quote?',
      es: '¿Aceptan pedidos para fiestas, eventos y empresas? ¿Cómo pido presupuesto?',
    },
    links: [
      { text: { pt: CONTACT.email, en: CONTACT.email, es: CONTACT.email }, href: () => `mailto:${CONTACT.email}` },
    ],
    a: {
      pt: `Sim. Envie um e-mail para ${CONTACT.email} com a data, o número de pessoas e o local, e enviamos um orçamento sem compromisso.`,
      en: `Yes. Send an email to ${CONTACT.email} with the date, number of guests and location, and we will send you a no-obligation quote.`,
      es: `Sí. Envíe un email a ${CONTACT.email} con la fecha, el número de personas y el lugar, y le enviaremos un presupuesto sin compromiso.`,
    },
  },
  {
    q: {
      pt: 'Há molho chimichurri para levar?',
      en: 'Can I get chimichurri sauce to take away?',
      es: '¿Hay salsa chimichurri para llevar?',
    },
    links: [
      {
        text: { pt: 'molho chimichurri', en: 'chimichurri sauce', es: 'salsa chimichurri' },
        href: (l) => `${pathFor('empanadas', l)}#chimi-titulo`,
      },
    ],
    a: {
      pt: 'Sim, o nosso molho chimichurri, receita da casa, pode ser pedido à parte para levar ou para acompanhar qualquer empanada.',
      en: 'Yes, our house chimichurri sauce can be ordered on the side, to take away or to go with any empanada.',
      es: 'Sí, nuestra salsa chimichurri de la casa se puede pedir aparte, para llevar o para acompañar cualquier empanada.',
    },
  },
  {
    q: {
      pt: 'Posso levar o meu cão?',
      en: 'Can I bring my dog?',
      es: '¿Puedo llevar a mi perro?',
    },
    a: {
      pt: 'Sim, os cães são permitidos no interior.',
      en: 'Yes, dogs are allowed inside.',
      es: 'Sí, se admiten perros en el interior.',
    },
  },
];
