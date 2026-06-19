import { Product } from './types';

export const PRODUCTS: Product[] = [
  // --- TORTAS HELADAS ---
  {
    id: 'torta_oreo_doble',
    name: 'Torta Oreo Doble',
    description: 'Nuestra icónica torta helada de galletas Oreo con doble relleno ultra cremoso, coronada con dulce de leche y galletas Oreo crujientes. ¡Una explosión de sabor que nunca falla!',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 38000, 52000, 63000, 70000, 78000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'choco_oreo_doble',
    name: 'Choco Oreo Doble',
    description: 'Increíble combinación de chocotorta tradicional con galletitas Oreo trituradas y una crema suave que amalgama ambos mundos. Muy cremosa y fresca.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 38000, 52000, 63000, 70000, 78000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'torta_oreo_chocotorta_florky',
    name: 'Torta Oreo / Chocotorta Florky Doble',
    description: '¡Nuestra especialidad con el adorable y divertido personaje de Florky dibujado a mano alzada! Perfecta para celebrar aniversarios, bodas, noviazgos o el Día del Padre con frases personalizadas.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 38000, 52000, 63000, 70000, 78000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'chocotorta_doble',
    name: 'Chocotorta Doble',
    description: 'Auténticas galletas de chocolate argentinas humedecidas en café o leche, con un generoso relleno súper dulce de queso crema y dulce de leche de primera calidad.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 38000, 52000, 63000, 70000, 78000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'tiramisu_helado',
    name: 'Tiramisú Artesanal',
    description: 'El clásico postre italiano reversionado: bizcochuelo delicadamente embebido en café espresso premium y licor de café, capas de crema de mascarpone casera y espolvoreado con cacao amargo de alta pureza.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 35000, 42000, 48000, 58000, 68000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'torta_matilda',
    name: 'Torta Matilda Helada',
    description: 'Inspirada en la famosa película: bizcochuelo húmedo y tierno de puro chocolate, relleno de fudge de chocolate cremoso y una cobertura de chocolate sedoso. Ideal para los fanáticos del chocolate en verano.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 38000, 52000, 63000, 70000, 78000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'edicion_especial_cheesecake',
    name: 'Cheesecake Edición Especial',
    description: 'Tarta helada de queso horneada a baño de maría, con una base crujiente de vainilla y una suntuosa e intensa cobertura de frutos rojos patagónicos o dulce de leche.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [40000, 52000, 63000, 70000, 78000],
    image: '/product-images/cheesecake_fit_rojos_1780462183709.png'
  },
  {
    id: 'edicion_especial_key_lemon',
    name: 'Key Lemon Pie Sunset',
    description: 'Fusión fresca y helada: base crocante rústica, mousse suave de limón mendozino y crema batida perfumada con ralladura de lima para un toque cítrico inigualable.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [40000, 52000, 63000, 70000, 78000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },

  // --- TARTAS ---
  {
    id: 'tarta_lemon_pie',
    name: 'Lemon Pie Clásico',
    description: 'La tarta estrella de limón: masa sablée crocante de manteca, relleno firme con el punto justo de acidez extraído de limones naturales, y abundantes picos de merengue italiano flameado.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: '/product-images/lemon_pie_1780462199375.png'
  },
  {
    id: 'tarta_frutilla',
    name: 'Tarta de Frutilla con Chantilly',
    description: 'Base de sablée dulce, fina capa de dulce de leche repostero, crema chantilly fresca batida a mano, y una espléndida corona de frutillas enteras maceradas con brillo pastelero.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'tarta_durazno',
    name: 'Tarta de Durazno Tallada',
    description: 'Masa sablée tradicional, crema pastelera suave de vainilla y duraznos amarillos seleccionados en almíbar, acomodados artísticamente en forma de flor.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'tarta_banana_split',
    name: 'Tarta Banana Split',
    description: 'El clásico sabor argentino: base crocante, súper colchón de dulce de leche repostero, rodajas de banana fresca y hilos de ganache de chocolate con virutas dulces.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'tarta_cabsha',
    name: 'Tarta Cabsha',
    description: 'Masa sableada rellena de un sedoso dulce de leche repostero y cubierta por un baño espejo de chocolate con leche de máxima pureza.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'pasta_frola',
    name: 'Pastafrola Tradicional (Membrillo / Batata)',
    description: 'La compañera perfecta para el mate: masa criolla artesanal saborizada con ralladura de limón, abundante dulce de membrillo o batata premium, y enrejado tradicional espolvoreado con coco rallado.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [28000, 36000, 42000, 45000, 50000, 57000],
    optionsLabel: 'Sabor de Dulce',
    options: ['Dulce de Membrillo', 'Dulce de Batata', 'Dulce de Leche (+ $1500)'],
    image: '/product-images/pastafrola_dulce_1780462152088.png'
  },
  {
    id: 'tarta_coco_ddl',
    name: 'Tarta de Coco con Dulce de Leche',
    description: 'El dúo imbatible: base de masa quebrada, abundante dulce de leche repostero y cobertura rústica horneada de coco rallado con hilos de almíbar.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'tarta_cabsha_frutal',
    name: 'Tarta Cabsha Frutal Especial',
    description: 'Increíble ganache de chocolate semiamargo aromatizada con naranja mendocina y una fina y fresca terminación de frutos rojos ácidos macerados.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },

  // --- ALFAJORES Y GOLOSINAS ---
  {
    id: 'alfajores_sablee',
    name: 'Alfajores de Masa Sablée (Por Docena)',
    description: 'Alfajores artesanales premium. Masa sablée húmeda saborizada con cacao o naranja silvestre, rellenos al tope con dulce de leche repostero y decorados con chocolate blanco o negro.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Docena (Chicos 4.5cm)', 'Docena (Grandes 5.5cm)'],
    prices: [12000, 16000],
    optionsLabel: 'Variedad de Masa',
    options: ['Masa de Naranja', 'Masa de Cacao', 'Surtidos'],
    minimumQuantity: 1,
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'alfajores_oreo',
    name: 'Alfajores de Oreo (Pack x6)',
    description: 'Galletas de chocolate tipo Oreo bañadas, rellenas con dulce de leche repostero. Baño artesanal y diseño sutil.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['6 Unidades Clásicos', '6 Unidades Temáticos (Diseños/Colores)'],
    prices: [9000, 12000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'alfajores_maicena',
    name: 'Alfajores de Maicena (Por Docena)',
    description: '¡Nuestra primera pasión! Masa de maicena extra suave, se deshacen en la boca, rellenos de dulce de leche y pasados por coco rallado tradicional.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Docena (Chicos 4.5cm)', 'Docena (Medios 5.5cm)', 'Docena (Grandes 6.5cm)'],
    prices: [11000, 13200, 15600],
    minimumQuantity: 1,
    image: '/product-images/alfajores_maicena_1780462137048.png'
  },
  {
    id: 'number_letter_cake',
    name: 'Number Cake / Letter Cake Chocotorta',
    description: '¡La tarta de números o letras para tu celebración! Elaborada únicamente con la receta dulce de Chocotorta, decorada con chocolates, oreos y bombones a tono. Se cobra según cantidad de letras/números y porciones.',
    category: 'alfajores_golosinas',
    isFitness: false,
    onDemandOnly: true,
    priceText: 'Desde $35000 (Consultar diseño por WhatsApp)',
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'conitos_artesanales',
    name: 'Conitos de Dulce de Leche (Pack x6)',
    description: 'Base crocante de masa sablée o galletita Oreo, un copón enorme y firme de dulce de leche repostero, y un baño completo de chocolate de cobertura (negro semiamargo o blanco lácteo).',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Pack x6 Unidades'],
    prices: [9600],
    optionsLabel: 'Base y Cobertura',
    options: ['Base de Oreo + Choc Negro', 'Base Sablée + Choc Negro', 'Base Sablée + Choc Blanco', 'Surtido x6'],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'mini_tartaletas',
    name: 'Mini Tartaletas Variadas (Docena de 12u)',
    description: 'Ideal para mesas dulces: 12 mini tartaletas de molde crocante. Podés repartir en 2 variedades de relleno (6 de cada uno).',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Docena (Diámetro 6cm)', 'Docena (Diámetro 10cm)', 'Docena (Diámetro 12cm)'],
    prices: [16000, 24000, 32000],
    optionsLabel: 'Rellenos (Elegir 1 o 2)',
    options: [
      'Lemon Pie / Frutilla con crema',
      'Durazno con crema / Cabsha',
      'Pastafrola membrillo / Coco con DDL',
      'Surtido Pastelero Completo'
    ],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'cookies_premium',
    name: 'Cookies Criollas Premium (Pack x6)',
    description: 'Galletas de estilo americano rústicas y crocantes por fuera pero suaves y masticables por dentro con deliciosos rellenos y chips grandes.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Pack x6 Unidades'],
    prices: [12000],
    optionsLabel: 'Sabor de Cookies',
    options: ['Doble Chocolate Brownie', 'Vainilla con Oreos y Chips', 'Vainilla con Nutella', 'Red Velvet con Chips Blancos', 'Surtido Dulce'],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'bananitas_dolca_art',
    name: 'Bananitas Estilo Dolca (Pack x6)',
    description: 'Nuestra versión artesanal de la icónica golosina: relleno artesanal suave y aireado con hilos y esencias naturales de banana, y un baño crujiente de chocolate semiamargo (30gr c/u).',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Pack x6 Unidades'],
    prices: [9000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'alfajores_turron_aleman',
    name: 'Alfajores de Turrón Alemán (Pack x6)',
    description: 'Base hojaldrada muy crocante rellena de dulce de leche, nueces picadas y una capa dulce horneada de merengue rústico. ¡Un clásico mendozino de excelencia!',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Chicos x6 Unidades', 'Grandes x6 Unidades'],
    prices: [9000, 14000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'obleas_banadas',
    name: 'Obleas Bañadas en Chocolate (Pack x6)',
    description: 'Obleas rellenas con doble crema de avellana o ddl, sumergidas en chocolate. Disponibles clásicas o personalizadas con nombres/letras temáticas.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['6 Unidades Comunes', '6 Unidades Temáticas (Temática/Letras)'],
    prices: [7800, 10800],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'cake_pops',
    name: 'Cake Pops Dulces (Docena 12u)',
    description: 'Chupetines de bizcochuelo súper húmedo (vainilla o chocolate) amalgamado con dulce de leche, bañados en chocolate de colores y decorados con granas o formas tridimensionales temáticas.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Docena Clásicos con Sprinkles', 'Docena Temáticos Tridimensionales'],
    prices: [15600, 21600],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'shots_cupcakes',
    name: 'Vasitos Cupcakes y Shots (Mix x6u)',
    description: 'Surtido de postres individuales: vasitos tipo shot de tiramisú, cheesecake, chocotorta o mini magdalenas húmedas decoradas con frosting y sprinkles.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Surtido 6 Shots Pasteleros', 'Surtido 6 Cupcakes Rellenos ddl'],
    prices: [13500, 10800],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },

  // --- DESAYUNOS PERSONALIZADOS ---
  {
    id: 'desayuno_clasico',
    name: 'Desayuno Personalizado Clásico',
    description: '¡El regalo perfecto! Incluye: 2 Tartaletas dulces a elección (cabsha, banana split, frutilla), 1 Mini Torta a elección (oreo, cheesecake o choco), 3 Alfajores Oreo con diseño y color personalizado, 1 Jugo en caja con moño elegante, y 1 Sándwich de jamón y queso tostado.',
    category: 'desayunos_personalizados',
    isFitness: false,
    sizes: ['Caja Desayuno Clásico completo'],
    prices: [28000],
    image: '/product-images/desayuno_personalizado_1780462167983.png'
  },
  {
    id: 'desayuno_premium',
    name: 'Desayuno Personalizado Premium con Taza',
    description: 'Nuestra propuesta más completa: 2 Tartaletas dulces a elección, 1 Mini Torta a elección, 6 Alfajores Oreo personalizados con dedicatoria, 1 Taza de cerámica rústica de Dulce Limón con infusiones premium (Té, Café, Mate cocido), y 2 Sándwiches de jamón y queso gigantes en pan de campo.',
    category: 'desayunos_personalizados',
    isFitness: false,
    sizes: ['Caja Desayuno Premium con taza de cerámica'],
    prices: [42000],
    image: '/product-images/desayuno_personalizado_1780462167983.png'
  },

  // --- LÍNEA FITNESS (POTENCIAL DEL NEGOCIO) ---
  {
    id: 'tarta_fit_manzana',
    name: 'Tarta Fitness de Manzana y Canela',
    description: '¡Deliciosa y saludable! Base crocante de avena integral, almendras tostadas y stevia natural. Rellena de compota de manzanas verdes cosechadas en Tupungato y perfumada con abundante canela. Libre de azúcar agregada y baja en grasas saturadas.',
    category: 'linea_fitness',
    isFitness: true,
    sizes: ['16cm (Chica)', '20cm (Mediana)', '25cm (Grande)'],
    prices: [25000, 34000, 44000],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'cheesecake_fit_rojos',
    name: 'Cheesecake Mendozino Fit (Sin Azúcar)',
    description: 'La versión nutritiva de nuestro cheesecake horneado: base rústica de coco rallado y nueces trituradas, colchón cremoso elaborado con queso crema y yogur griego descremados y stevia pura, con cobertura abundante de coulis de frutos rojos patagónicos sin azúcar.',
    category: 'linea_fitness',
    isFitness: true,
    sizes: ['16cm (Chica)', '20cm (Mediana)'],
    prices: [29000, 39000],
    image: '/product-images/cheesecake_fit_rojos_1780462183709.png'
  },
  {
    id: 'alfajores_fit_maicena_algarroba',
    name: 'Alfajores Fit de Algarroba y Maicena (Pack x6)',
    description: 'Nuestra reinvención del clásico: tapas horneadas de maicena liviana y harina de algarroba orgánica de alta fibra, rellenos con dulce de leche sin azúcar agregada, y terminados con una lluvia de coco rallado. ¡Ideal para darte un gusto sano!',
    category: 'linea_fitness',
    isFitness: true,
    sizes: ['Caja x6 Unidades Fit'],
    prices: [10800],
    image: '/product-images/torta_florky_cake_1780462121889.png'
  }
];
