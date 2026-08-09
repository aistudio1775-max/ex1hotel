import { MenuItem, GalleryItem, Review, Statistic } from '../types';

export const RESTAURANT_INFO = {
  name: 'SABOR URBANO',
  tagline: 'Donde la Tradición se Reinventa',
  subtagline: 'Cocina de autor con alma local y técnica europea',
  address: 'Calle Gran Vía 42, Centro Histórico, CP 28013',
  phone: '+34 912 345 678',
  whatsapp: '+34 612 987 654',
  email: 'reservas@saborurbano.com',
  googleRating: 4.9,
  googleReviewCount: 384,
  tripAdvisorRating: 5.0,
  hours: {
    lunch: '13:00 - 16:30 hrs',
    dinner: '20:00 - 23:30 hrs',
    days: 'Martes a Domingo (Lunes cerrado)'
  },
  parking: 'Estacionamiento privado con convenio a 50 metros. Valet Parking viernes y sábados.'
};

export const STATISTICS: Statistic[] = [
  {
    value: '12+',
    label: 'Años de Experiencia',
    iconName: 'Award',
    description: 'Perfeccionando técnicas de alta cocina europea adaptadas a ingredientes autóctonos.'
  },
  {
    value: '8',
    label: 'Premios Gastronómicos',
    iconName: 'Trophy',
    description: 'Reconocimientos a la innovación culinaria y excelencia en servicio.'
  },
  {
    value: '45k+',
    label: 'Clientes Satisfechos',
    iconName: 'Heart',
    description: 'Comensales felices que han disfrutado de nuestro menú y experiencia de autor.'
  }
];

export const CHEF_INFO = {
  name: 'Chef Alejandro Valenzuela',
  title: 'Chef Ejecutivo & Creador de Sabor Urbano',
  bio: 'Formado en los prestigiosos restaurantes con estrella Michelin de San Sebastián y Lyon, Alejandro regresó a su ciudad natal para fusionar la elegancia de las reducciones y la cocción a baja temperatura con los aromas y especias de nuestros mercados tradicionales.',
  quote: '"Cocinar no es solo mezclar ingredientes, es evocar memorias locales a través del rigor técnico europeo."',
  image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800'
};

export const MENU_ITEMS: MenuItem[] = [
  // ENTRADAS
  {
    id: 'e1',
    name: 'Tártar de Atún Rojo con Emulsión de Aguacate Local',
    description: 'Lomo de atún aleta amarilla marinado en ajonjolí tostado, ponzu de cítricos regionales y crocante de mandioca.',
    price: 18.50,
    category: 'entradas',
    tags: ['sin_gluten', 'recomendado'],
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'e2',
    name: 'Croquetas Cremosasa de Jamón Ibérico y HONGOS SILVESTRES',
    description: 'Servidas sobre alioli de ajo negro casero y brotes frescos de nuestro huerto urbano.',
    price: 14.00,
    category: 'entradas',
    tags: ['recomendado']
  },
  {
    id: 'e3',
    name: 'Burrata de Elaboración Artesanal con Jitomates Ahumados',
    description: 'Queso burrata fresco, pesto de albahaca silvestre, piñones garrapiñados y reducción de balsámico de Módena.',
    price: 16.50,
    category: 'entradas',
    tags: ['vegetariano', 'sin_gluten'],
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb1626d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'e4',
    name: 'Carpaccio de Pulpo Gallego al Carbón',
    description: 'Láminas finas de pulpo braseado, aceite de oliva virgen extra, pimentón de la Vera y aire de lima.',
    price: 19.00,
    category: 'entradas',
    tags: ['sin_gluten']
  },
  {
    id: 'e5',
    name: 'Ceviche Fusión de Pesca del Día',
    description: 'Leche de tigre a la maracuyá, camote glaseado, cancha frita y ají amarillo perfumado.',
    price: 17.00,
    category: 'entradas',
    tags: ['picante', 'sin_gluten']
  },

  // PLATOS FUERTES
  {
    id: 'p1',
    name: 'Meloso de Ternera con Puré de Camote Tostado',
    description: 'Carrillera de ternera cocinada a baja temperatura durante 18 horas en reducción de vino tinto y especias locales.',
    price: 28.00,
    category: 'platos_fuertes',
    tags: ['sin_gluten', 'recomendado'],
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p2',
    name: 'Lubina Salteada sobre Risotto de Azafrán y Setas',
    description: 'Filete de lubina fresca con piel crocante, crema de azafrán castellano y champiñones silvestres.',
    price: 26.50,
    category: 'platos_fuertes',
    tags: ['sin_gluten']
  },
  {
    id: 'p3',
    name: 'Magret de Pato con Glaseado de Frutos Rojos y Mezcal',
    description: 'Pato sellado al término con puré de chirivía infusionada y vegetales de estación salteados con mantequilla artesanal.',
    price: 29.50,
    category: 'platos_fuertes',
    tags: ['recomendado'],
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p4',
    name: 'Gnocchi Artesanales con Trufa Negra y Queso de Hoja',
    description: 'Elaborados en casa con papa criolla, bañados en salsa terciopelo de trufa y virutas de parmesano madurado 24 meses.',
    price: 22.00,
    category: 'platos_fuertes',
    tags: ['vegetariano']
  },
  {
    id: 'p5',
    name: 'Rib Eye Madurado al Carbón con Chimichurri de Hierbas Locales',
    description: '400g de corte nacional madurado en seco durante 35 días, acompañado de papas rústicas al romero.',
    price: 34.00,
    category: 'platos_fuertes',
    tags: ['sin_gluten']
  },

  // POSTRES
  {
    id: 'd1',
    name: 'Esfera Vulcánica de Cacao y Caramelo Salado',
    description: 'Chocolate amargo 70% de origen local, relleno de mousse de vainilla Bourbon y crujiente de avellana con baño de cacao.',
    price: 11.50,
    category: 'postres',
    tags: ['recomendado'],
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'd2',
    name: 'Tarta de Queso Manchego Cremosa con Sorbete de Mango',
    description: 'Receta icónica horneada diariamente, centro fluido y base crocante de galleta de especias.',
    price: 9.50,
    category: 'postres',
    tags: ['vegetariano']
  },
  {
    id: 'd3',
    name: 'Mille-Feuille de Frutos del Bosque y Crema Chantiilly',
    description: 'Capas finas de hojaldre francés elaborado en casa con frutos rojos frescos de temporada.',
    price: 10.00,
    category: 'postres',
    tags: ['vegetariano']
  },

  // BEBIDAS
  {
    id: 'b1',
    name: 'Coctel de Autor: "El Botánico Urbano"',
    description: 'Ginebra premium infundida con té de lavanda, jarabe artesanal de romero, jugo de limón fresco y tónica de cardamomo.',
    price: 13.50,
    category: 'bebidas',
    tags: ['recomendado'],
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'b2',
    name: 'Mezcalita de Maracuyá y Chile de Árbol',
    description: 'Mezcal artesanal reposado, pulpa de maracuyá natural, licor de naranja y escarchado de sal de gusano.',
    price: 12.50,
    category: 'bebidas',
    tags: ['picante']
  },
  {
    id: 'b3',
    name: 'Vino Tinto Reserva "Sabor Urbano" (Copa)',
    description: 'Ensamble exclusivo elaborado por viñedos locales para nuestro restaurante. Notas de frutos negros y madera fina.',
    price: 9.00,
    category: 'bebidas',
    tags: ['recomendado']
  },
  {
    id: 'b4',
    name: 'Infusión Artesanal Cítrica y Hierbabuena',
    description: 'Bebida refrescante sin alcohol con agua de manantial, cítricos naturales y miel de abeja melipona.',
    price: 6.00,
    category: 'bebidas',
    tags: ['vegetariano', 'sin_gluten']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Meloso de Ternera de Autor',
    category: 'platillos',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1000',
    description: 'Cocción lenta de 18 horas servida con emulsiones artesanales.'
  },
  {
    id: 'g2',
    title: 'Salón Principal Cálido',
    category: 'ambiente',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
    description: 'Iluminación tenue y diseño de interiores contemporáneo en madera y tonos oscuros.'
  },
  {
    id: 'g3',
    title: 'Cocina Abierta & Meticulosa',
    category: 'equipo',
    imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000',
    description: 'Nuestro equipo de cocina preparando emplatados de precisión al instante.'
  },
  {
    id: 'g4',
    title: 'Ingredientes Orgánicos Frescos',
    category: 'ingredientes',
    imageUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=1000',
    description: 'Selección diaria de vegetales y hierbas de agricultores locales.'
  },
  {
    id: 'g5',
    title: 'Coctelería de Autor',
    category: 'platillos',
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000',
    description: 'Mixología moderna infusionada con botánicos de la región.'
  },
  {
    id: 'g6',
    title: 'Terraza Nocturna',
    category: 'ambiente',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000',
    description: 'Espacio al aire libre rodeado de vegetación y luces cálidas.'
  },
  {
    id: 'g7',
    title: 'Tártar de Atún Rojo',
    category: 'platillos',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000',
    description: 'Texturas marinas refinadas con cítricos locales.'
  },
  {
    id: 'g8',
    title: 'Chef Alejandro en Acción',
    category: 'equipo',
    imageUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1000',
    description: 'Supervisando cada detalle antes de servir a mesa.'
  },
  {
    id: 'g9',
    title: 'Esfera de Chocolate y Caramelo',
    category: 'platillos',
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=1000',
    description: 'Nuestro postre estrella con chocolate amargo local.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Elena Gómez de la Serna',
    role: 'Crítica Gastronómica',
    rating: 5,
    comment: 'Sabor Urbano ha logrado la perfecta sinergia entre la finura técnica francesa y la potencia aromática de nuestros ingredientes de mercado. El meloso de ternera es sublime.',
    date: 'Hace 3 días',
    platform: 'Google',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'r2',
    author: 'Carlos & María Mendoza',
    role: 'Comensales Frecuentes',
    rating: 5,
    comment: 'Celebramos nuestro aniversario de bodas aquí y fue inolvidable. El servicio es sumamente atento, la coctelería sorprendente y el ambiente en la terraza es pura magia.',
    date: 'Hace 1 semana',
    platform: 'TripAdvisor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'r3',
    author: 'Javier Rodrigo',
    role: 'Guía de Restaurantes Urbanos',
    rating: 5,
    comment: 'Sin duda uno de los 5 mejores restaurantes del centro histórico. La relación calidad-precio para una experiencia de autor es inmejorable. No se pierdan el tártar de atún.',
    date: 'Hace 2 semanas',
    platform: 'Google',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'r4',
    author: 'Sofía Valdés',
    role: 'Entusiasta Foodie',
    rating: 5,
    comment: 'La atención al detalle en cada platillo es impresionante. Tienen opciones deliciosas sin gluten y vegetarianas que no se sienten como un plan secundario. ¡10/10!',
    date: 'Hace 3 semanas',
    platform: 'TripAdvisor',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  }
];
