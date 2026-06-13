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
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'choco_oreo_doble',
    name: 'Choco Oreo Doble',
    description: 'Increíble combinación de chocotorta tradicional con galletitas Oreo trituradas y una crema suave que amalgama ambos mundos. Muy cremosa y fresca.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 38000, 52000, 63000, 70000, 78000],
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'torta_oreo_chocotorta_florky',
    name: 'Torta Oreo / Chocotorta Florky Doble',
    description: '¡Nuestra especialidad con el adorable y divertido personaje de Florky dibujado a mano alzada! Perfecta para celebrar aniversarios, bodas, noviazgos o el Día del Padre con frases personalizadas.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 38000, 52000, 63000, 70000, 78000],
    image: '/src/assets/images/torta_florky_cake_1780462121889.png'
  },
  {
    id: 'chocotorta_doble',
    name: 'Chocotorta Doble',
    description: 'Auténticas galletas de chocolate argentinas humedecidas en café o leche, con un generoso relleno súper dulce de queso crema y dulce de leche de primera calidad.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 38000, 52000, 63000, 70000, 78000],
    image: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tiramisu_helado',
    name: 'Tiramisú Artesanal',
    description: 'El clásico postre italiano reversionado: bizcochuelo delicadamente embebido en café espresso premium y licor de café, capas de crema de mascarpone casera y espolvoreado con cacao amargo de alta pureza.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 35000, 42000, 48000, 58000, 68000],
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'torta_matilda',
    name: 'Torta Matilda Helada',
    description: 'Inspirada en la famosa película: bizcochuelo húmedo y tierno de puro chocolate, relleno de fudge de chocolate cremoso y una cobertura de chocolate sedoso. Ideal para los fanáticos del chocolate en verano.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['9cm', '12cm', '16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [16000, 25000, 38000, 52000, 63000, 70000, 78000],
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'edicion_especial_cheesecake',
    name: 'Cheesecake Edición Especial',
    description: 'Tarta helada de queso horneada a baño de maría, con una base crujiente de vainilla y una suntuosa e intensa cobertura de frutos rojos patagónicos o dulce de leche.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [40000, 52000, 63000, 70000, 78000],
    image: '/src/assets/images/cheesecake_fit_rojos_1780462183709.png'
  },
  {
    id: 'edicion_especial_key_lemon',
    name: 'Key Lemon Pie Sunset',
    description: 'Fusión fresca y helada: base crocante rústica, mousse suave de limón mendozino y crema batida perfumada con ralladura de lima para un toque cítrico inigualable.',
    category: 'tortas_heladas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '28cm'],
    prices: [40000, 52000, 63000, 70000, 78000],
    image: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?auto=format&fit=crop&q=80&w=600'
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
    image: '/src/assets/images/lemon_pie_1780462199375.png'
  },
  {
    id: 'tarta_frutilla',
    name: 'Tarta de Frutilla con Chantilly',
    description: 'Base de sablée dulce, fina capa de dulce de leche repostero, crema chantilly fresca batida a mano, y una espléndida corona de frutillas enteras maceradas con brillo pastelero.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: 'https://images.unsplash.com/photo-1464305795204-6f5bdf7f8241?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tarta_durazno',
    name: 'Tarta de Durazno Tallada',
    description: 'Masa sablée tradicional, crema pastelera suave de vainilla y duraznos amarillos seleccionados en almíbar, acomodados artísticamente en forma de flor.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: 'https://images.unsplash.com/photo-1612203985729-e0728426fc55?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tarta_banana_split',
    name: 'Tarta Banana Split',
    description: 'El clásico sabor argentino: base crocante, súper colchón de dulce de leche repostero, rodajas de banana fresca y hilos de ganache de chocolate con virutas dulces.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: 'https://images.unsplash.com/photo-1504473089979-b1c4993a96ef?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tarta_cabsha',
    name: 'Tarta Cabsha',
    description: 'Masa sableada rellena de un sedoso dulce de leche repostero y cubierta por un baño espejo de chocolate con leche de máxima pureza.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600'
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
    image: '/src/assets/images/pastafrola_dulce_1780462152088.png'
  },
  {
    id: 'tarta_coco_ddl',
    name: 'Tarta de Coco con Dulce de Leche',
    description: 'El dúo imbatible: base de masa quebrada, abundante dulce de leche repostero y cobertura rústica horneada de coco rallado con hilos de almíbar.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: 'https://images.unsplash.com/photo-1508737804141-4c3b688e2546?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tarta_cabsha_frutal',
    name: 'Tarta Cabsha Frutal Especial',
    description: 'Increíble ganache de chocolate semiamargo aromatizada con naranja mendocina y una fina y fresca terminación de frutos rojos ácidos macerados.',
    category: 'tartas',
    isFitness: false,
    sizes: ['16cm', '18cm', '20cm', '25cm', '26cm', '28cm'],
    prices: [30000, 38000, 45000, 50000, 55000, 60000],
    image: 'https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&q=80&w=600'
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
    image: 'https://images.unsplash.com/photo-1558961313-7f8a9e55da16?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'alfajores_oreo',
    name: 'Alfajores de Oreo (Pack x6)',
    description: 'Galletas de chocolate tipo Oreo bañadas, rellenas con dulce de leche repostero. Baño artesanal y diseño sutil.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['6 Unidades Clásicos', '6 Unidades Temáticos (Diseños/Colores)'],
    prices: [9000, 12000],
    image: 'https://images.unsplash.com/photo-1548364538-60b952c308b9?auto=format&fit=crop&q=80&w=600'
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
    image: '/src/assets/images/alfajores_maicena_1780462137048.png'
  },
  {
    id: 'number_letter_cake',
    name: 'Number Cake / Letter Cake Chocotorta',
    description: '¡La tarta de números o letras para tu celebración! Elaborada únicamente con la receta dulce de Chocotorta, decorada con chocolates, oreos y bombones a tono. Se cobra según cantidad de letras/números y porciones.',
    category: 'alfajores_golosinas',
    isFitness: false,
    onDemandOnly: true,
    priceText: 'Desde $35000 (Consultar diseño por WhatsApp)',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&q=80&w=600'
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
    image: 'https://images.unsplash.com/photo-1510130387422-82beb289a247?auto=format&fit=crop&q=80&w=600'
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
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600'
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
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'bananitas_dolca_art',
    name: 'Bananitas Estilo Dolca (Pack x6)',
    description: 'Nuestra versión artesanal de la icónica golosina: relleno artesanal suave y aireado con hilos y esencias naturales de banana, y un baño crujiente de chocolate semiamargo (30gr c/u).',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Pack x6 Unidades'],
    prices: [9000],
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'alfajores_turron_aleman',
    name: 'Alfajores de Turrón Alemán (Pack x6)',
    description: 'Base hojaldrada muy crocante rellena de dulce de leche, nueces picadas y una capa dulce horneada de merengue rústico. ¡Un clásico mendozino de excelencia!',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Chicos x6 Unidades', 'Grandes x6 Unidades'],
    prices: [9000, 14000],
    image: 'https://images.unsplash.com/photo-1558961313-7f8a9e55da16?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'obleas_banadas',
    name: 'Obleas Bañadas en Chocolate (Pack x6)',
    description: 'Obleas rellenas con doble crema de avellana o ddl, sumergidas en chocolate. Disponibles clásicas o personalizadas con nombres/letras temáticas.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['6 Unidades Comunes', '6 Unidades Temáticas (Temática/Letras)'],
    prices: [7800, 10800],
    image: 'https://images.unsplash.com/photo-1621932953986-15fcfec81908?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cake_pops',
    name: 'Cake Pops Dulces (Docena 12u)',
    description: 'Chupetines de bizcochuelo súper húmedo (vainilla o chocolate) amalgamado con dulce de leche, bañados en chocolate de colores y decorados con granas o formas tridimensionales temáticas.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Docena Clásicos con Sprinkles', 'Docena Temáticos Tridimensionales'],
    prices: [15600, 21600],
    image: 'https://images.unsplash.com/photo-1514517604298-cf80e0fb7f1e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'shots_cupcakes',
    name: 'Vasitos Cupcakes y Shots (Mix x6u)',
    description: 'Surtido de postres individuales: vasitos tipo shot de tiramisú, cheesecake, chocotorta o mini magdalenas húmedas decoradas con frosting y sprinkles.',
    category: 'alfajores_golosinas',
    isFitness: false,
    sizes: ['Surtido 6 Shots Pasteleros', 'Surtido 6 Cupcakes Rellenos ddl'],
    prices: [13500, 10800],
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=600'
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
    image: '/src/assets/images/desayuno_personalizado_1780462167983.png'
  },
  {
    id: 'desayuno_premium',
    name: 'Desayuno Personalizado Premium con Taza',
    description: 'Nuestra propuesta más completa: 2 Tartaletas dulces a elección, 1 Mini Torta a elección, 6 Alfajores Oreo personalizados con dedicatoria, 1 Taza de cerámica rústica de Dulce Limón con infusiones premium (Té, Café, Mate cocido), y 2 Sándwiches de jamón y queso gigantes en pan de campo.',
    category: 'desayunos_personalizados',
    isFitness: false,
    sizes: ['Caja Desayuno Premium con taza de cerámica'],
    prices: [42000],
    image: '/src/assets/images/desayuno_personalizado_1780462167983.png'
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
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cheesecake_fit_rojos',
    name: 'Cheesecake Mendozino Fit (Sin Azúcar)',
    description: 'La versión nutritiva de nuestro cheesecake horneado: base rústica de coco rallado y nueces trituradas, colchón cremoso elaborado con queso crema y yogur griego descremados y stevia pura, con cobertura abundante de coulis de frutos rojos patagónicos sin azúcar.',
    category: 'linea_fitness',
    isFitness: true,
    sizes: ['16cm (Chica)', '20cm (Mediana)'],
    prices: [29000, 39000],
    image: '/src/assets/images/cheesecake_fit_rojos_1780462183709.png'
  },
  {
    id: 'alfajores_fit_maicena_algarroba',
    name: 'Alfajores Fit de Algarroba y Maicena (Pack x6)',
    description: 'Nuestra reinvención del clásico: tapas horneadas de maicena liviana y harina de algarroba orgánica de alta fibra, rellenos con dulce de leche sin azúcar agregada, y terminados con una lluvia de coco rallado. ¡Ideal para darte un gusto sano!',
    category: 'linea_fitness',
    isFitness: true,
    sizes: ['Caja x6 Unidades Fit'],
    prices: [10800],
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=600'
  }
];
