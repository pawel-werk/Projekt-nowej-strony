export interface PortfolioItem {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  categoryEn: string;
  tag: string;
  location: string;
  img: string;
  description: string;
  descEn?: string;
  gallery: string[];
  materials: string[];
  instagramReelUrl?: string; // Opcjonalny link do wideo
}

export const portfolioItems: PortfolioItem[] = [
  /* 1. KUCHNIE */
  {
    id: 'kuchnia-fornir-czarny-kamien',
    title: 'Kuchnia z fornirem i czarnym kamieniem',
    titleEn: 'Wood veneer & black stone kitchen',
    category: 'Kuchnie',
    categoryEn: 'Kitchens',
    tag: 'NOWOŚĆ',
    location: 'Wrocław',
    img: 'https://i.postimg.cc/1tjB69T7/1.jpg', 
    description: 'Nowoczesna kuchnia łącząca matowe fronty w odcieniach ciepłej szarości z wyraźnym rysunkiem drewnianego forniru. Centrum przestrzeni stanowi wyspa z masywnym blatem z ciemnego kamienia. Całość dopełnia elegancka witryna z czarnym szkłem, zintegrowane sprzęty AGD oraz designerska, drewniana lampa liniowa.',
    descEn: 'A modern kitchen combining matte fronts in warm grey tones with the distinct grain of wood veneer. The space is centered around an island featuring a massive dark stone countertop, complemented by an elegant black glass cabinet and integrated appliances.',
    gallery: [
      'https://i.postimg.cc/1tjB69T7/1.jpg',
      'https://i.postimg.cc/7ZkFbVSL/2.jpg',
      'https://i.postimg.cc/q7BWxvbg/3.jpg',
      'https://i.postimg.cc/J0XFzDnD/4.jpg'
    ],
    materials: [
      'Fornir naturalny z pionowym ryflowaniem',
      'Masywne blaty z ciemnego kamienia',
      'Matowe fronty Anty Finger bezuchwytowe',
      'Przeszklenia z czarnego szkła'
    ],
    instagramReelUrl: 'https://www.instagram.com/p/DdtaQQ6CZ8O/',
  },
  {
    id: 'kuchnia-wyspa-jasny-blat',
    title: 'Kuchnia z fornirem i jasną Wyspą',
    titleEn: 'Wood veneer kitchen with light island',
    category: 'Kuchnie',
    categoryEn: 'Kitchens',
    tag: 'REALIZACJA',
    location: 'Wrocław',
    img: 'https://i.postimg.cc/4x83hxmM/1.jpg',
    description: 'Przestronna kuchnia, w której główną rolę odgrywa obszerna wyspa z jasnym, subtelnym blatem. Wyspę uzupełnia solidna, drewniana dostawka pełniąca funkcję stołu barowego. Całość kompozycji dopełnia wysoka zabudowa z ciemnego forniru z pionowymi lamelami oraz elegancki, otwarty regał na wino. Wyspa została funkcjonalnie wyposażona w zlewozmywak oraz płytę grzewczą zlicowaną z powierzchnią blatu.',
    descEn: 'A spacious kitchen where the main role is played by a large island with a light, subtle countertop. The island is complemented by a solid wooden extension serving as a bar table. The entire composition is completed by tall cabinetry made of dark veneer with vertical slats and a minimalist wine rack. The island is functionally equipped with a sink and a flush-mounted hob.',
    gallery: [
      'https://i.postimg.cc/4x83hxmM/1.jpg',
      'https://i.postimg.cc/Jzd1zYF4/2.jpg',
      'https://i.postimg.cc/sxczdTW0/3.jpg',
      'https://i.postimg.cc/7YHDMy8Z/4.jpg'
    ],
    materials: [
      'Jasny blat z konglomeratu kwarcowego',
      'Fornir naturalny (wysoka zabudowa i stół barowy)',
      'Czarne profile uchwytowe',
      'Stal nierdzewna szczotkowana (bateria zlewozmywakowa)'
    ],
    instagramReelUrl: 'https://www.instagram.com/p/DdeD5UUMjQU/',
  },
  {
    id: 'kuchnia-biel-szarosc-drewno',
    title: 'Kuchnia w bieli, szarości i drewnie',
    titleEn: 'White, grey and wood kitchen',
    category: 'Kuchnie',
    categoryEn: 'Kitchens',
    tag: 'REALIZACJA',
    location: 'Wrocław',
    img: 'https://i.postimg.cc/qqLfq7P9/IMG-0493.jpg',
    description: 'Nowoczesna kuchnia łącząca matowe, białe fronty dolne z elegancką szarością wysokiej zabudowy i szafek wiszących. Ciepła kompozycji dodają blaty oraz panel ścienny w wyrazistym dekorze drewna. Przestrzeń wyposażono w funkcjonalny półwysep z hokerami, zintegrowane czarne sprzęty AGD oraz elegancką strefę kawową z dekoracyjnym oświetleniem.',
    descEn: 'A modern kitchen combining matte white lower fronts with elegant grey tall cabinetry and upper cabinets. Wood-decor countertops and a matching wall panel add warmth to the composition. The space is equipped with a functional peninsula with bar stools, integrated black appliances, and an elegant coffee zone with decorative lighting.',
    gallery: [
      'https://i.postimg.cc/qqLfq7P9/IMG-0493.jpg',
      'https://i.postimg.cc/WbHWnrw4/IMG-0486.jpg',
      'https://i.postimg.cc/J0gNb3CJ/IMG-0488.jpg',
      'https://i.postimg.cc/tRLDnyqM/IMG-0481.jpg'
    ],
    materials: [
      'Matowe białe fronty bezuchwytowe',
      'Szare fronty z matowym wykończeniem',
      'Blat roboczy i panel ścienny w dekorze drewna',
      'Czarne sprzęty AGD oraz zlew kompozytowy'
    ]
  },
  {
    id: 'kuchnia-klasyczna-niebieska-wyspa',
    title: 'Klasyczna kuchnia z rustykalną wyspą',
    titleEn: 'Classic kitchen with rustic island',
    category: 'Kuchnie',
    categoryEn: 'Kitchens',
    tag: 'REALIZACJA',
    location: 'Wrocław',
    img: 'https://i.postimg.cc/WpKzRGgk/DSC-6471-kopia.jpg',
    description: 'Elegancka kuchnia w klasycznym stylu z białymi, frezowanymi frontami i dekoracyjnymi witrynami. Przestrzeń zyskuje unikalny charakter dzięki głębokiemu, niebieskiemu kolorowi ścian oraz wzorzystym kafelkom nad blatem. W centrum znajduje się duża, rustykalna wyspa z blatem o wyraźnym rysunku starego drewna. Stylizowany, czarny sprzęt AGD w klimacie retro oraz ceramiczny zlewozmywak typu farmhouse dopełniają tradycyjny, a zarazem luksusowy charakter wnętrza.',
    descEn: 'An elegant classic-style kitchen with white, milled fronts and decorative glass display cabinets. The space gains a unique character through deep blue walls and patterned backsplash tiles. At the center is a large, rustic island with a distinctively grained aged-wood countertop. Stylish, retro-inspired black appliances and a ceramic farmhouse sink complete the traditional yet luxurious feel of the interior.',
    gallery: [
      'https://i.postimg.cc/WpKzRGgk/DSC-6471-kopia.jpg',
      'https://i.postimg.cc/Hn2h9hsQ/DSC-6492.jpg',
      'https://i.postimg.cc/7ZbWSXvg/DSC-6500.jpg',
      'https://i.postimg.cc/VvDKC0DT/DSC-6529.jpg'
    ],
    materials: [
      'Białe fronty ramiakowe z klasycznym frezowaniem',
      'Rustykalny blat wyspy o wyrazistym rysunku drewna',
      'Zabudowa AGD w stylu retro (m.in. stylizowana kuchnia wolnostojąca)',
      'Ceramiczny zlewozmywak typu farmhouse'
    ]
  },
  {
    id: 'kuchnia-czarna-miedz',
    title: 'Czarna kuchnia z miedzianymi akcentami',
    titleEn: 'Black kitchen with copper accents',
    category: 'Kuchnie',
    categoryEn: 'Kitchens',
    tag: 'PREMIUM',
    location: 'Warszawa',
    img: 'https://i.postimg.cc/sgRcwRN8/DSC-6191.jpg',
    description: 'Odważna i nowoczesna kuchnia w industrialnym klimacie, w której dominują gładkie, matowe fronty w głębokiej czerni. Zostały one zjawiskowo zestawione z wyrazistymi, miedzianymi i rdzawymi teksturami. Blat oraz panel ścienny o strukturze patynowanej miedzi idealnie komponują się z unikalnym, dekoracyjnym okapem ściennym. Przestrzeń wyposażono w zintegrowaną podblatową chłodziarkę na wino, czarną armaturę oraz klimatyczne oświetlenie w stylu loft, tworząc niezwykle eleganckie i oryginalne wnętrze.',
    descEn: 'A bold and modern industrial-style kitchen, dominated by smooth, matte black fronts. These are spectacularly paired with striking copper and rust textures. The countertop and backsplash, featuring a patinated copper finish, perfectly complement the unique decorative wall-mounted range hood. The space is equipped with an integrated under-counter wine cooler, black fixtures, and atmospheric loft-style lighting, creating an incredibly elegant and highly original interior.',
    gallery: [
      'https://i.postimg.cc/sgRcwRN8/DSC-6191.jpg',
      'https://i.postimg.cc/WbcgPw6H/DSC-6207.jpg',
      'https://i.postimg.cc/BvzP7Tnz/DSC-6248.jpg'
    ],
    materials: [
      'Matowe, czarne fronty bezuchwytowe',
      'Blat i panel ścienny w dekorze patynowanej miedzi/rdzy',
      'Dekoracyjny okap ścienny z miedzianymi detalami',
      'Podblatowa chłodziarka na wino z drewnianymi półkami'
    ]
  },
  {
    id: 'strefa-dzienna-beton-drewno',
    title: 'Otwarta strefa dzienna z betonowym sufitem',
    titleEn: 'Open plan living space with concrete ceiling',
    category: 'Wnętrza',
    categoryEn: 'Interiors',
    tag: 'KOMPLEKSOWO',
    location: 'Wrocław',
    img: 'https://i.postimg.cc/vZMwVT5f/R1.jpg',
    description: 'Kompleksowa realizacja otwartej strefy dziennej w nowoczesnym, industrialnym stylu. Surowy, betonowy sufit z wyeksponowanym czarnym oświetleniem szynowym doskonale kontrastuje z ciepłymi, drewnianymi okładzinami ściennymi. Przestrzeń płynnie łączy minimalistyczną, szarą kuchnię z dużą wyspą, przestronną jadalnię ze wspaniałym dębowym stołem oraz strefę wypoczynkową z nowoczesnym wolnostojącym kominkiem. Wyrazistym akcentem wnętrza jest designerska, ażurowa lampa zawieszona nad stołem.',
    descEn: 'A comprehensive implementation of an open-plan living area in a modern industrial style. The raw concrete ceiling with exposed black track lighting perfectly contrasts with the warm wooden wall paneling. The space seamlessly integrates a minimalist grey kitchen with a large island, a spacious dining area with a stunning oak table, and a lounge zone with a modern freestanding fireplace. A striking wireframe pendant lamp above the dining table serves as a bold visual accent.',
    gallery: [
      'https://i.postimg.cc/vZMwVT5f/R1.jpg',
      'https://i.postimg.cc/0yfRdvC0/R2.jpg',
      'https://i.postimg.cc/6p0JLKh1/R3.jpg'
    ],
    materials: [
      'Gładkie, szare fronty kuchenne o matowym wykończeniu',
      'Okładziny ścienne w wyrazistym dekorze drewna',
      'Stół jadalniany z blatem z litego drewna na stalowej podstawie',
      'Designerskie oświetlenie (ażurowa lampa i czarne szynoprzewody)'
    ]
  },
  {
    id: 'kuchnia-biel-polysk-drewno',
    title: 'Biała kuchnia w połysku z drewnianą wyspą',
    titleEn: 'High-gloss white kitchen with wooden island',
    category: 'Kuchnie',
    categoryEn: 'Kitchens',
    tag: 'REALIZACJA',
    location: 'Wrocław',
    img: 'https://i.postimg.cc/8zJSBMxf/DSC-5694.jpg',
    description: 'Przestronna, nowoczesna kuchnia łącząca nieskazitelną biel frontów w wysokim połysku z wyrazistym rysunkiem drewna. Centrum aranżacji stanowi rozbudowana wyspa, w którą sprytnie wkomponowano obniżony stół jadalniany. Nad strefą gotowania zawieszono designerski, kulisty okap w białym kolorze, który stanowi mocny akcent wizualny. Zabudowa charakteryzuje się asymetrycznym układem górnych szafek z otwartymi, drewnianymi modułami oraz zaawansowanymi systemami wewnętrznymi, takimi jak szuflady z drewnianymi pegboardami do bezpiecznego przechowywania zastawy.',
    descEn: 'A spacious, modern kitchen combining pristine high-gloss white fronts with a distinct wood grain pattern. The centerpiece of the design is an extensive island that cleverly integrates a lowered dining table. Above the cooking zone hangs a designer, spherical white range hood, serving as a strong visual accent. The cabinetry features an asymmetrical layout of upper cabinets with open wooden modules and advanced internal systems, such as deep drawers equipped with wooden pegboards for safe tableware storage.',
    gallery: [
      'https://i.postimg.cc/8zJSBMxf/DSC-5694.jpg',
      'https://i.postimg.cc/PrqhJB4c/DSC-5687.jpg',
      'https://i.postimg.cc/wjypcLny/DSC-5705.jpg',
      'https://i.postimg.cc/K8y6Lw7w/DSC-5711.jpg'
    ],
    materials: [
      'Białe fronty lakierowane w wysokim połysku',
      'Blat oraz elementy korpusów w wyrazistym dekorze drewna',
      'Designerski okap wyspowy w kształcie kuli',
      'Szuflady wewnętrzne ze szklanymi boczkami i drewnianymi wkładami'
    ]
  },

  /* 2. GARDEROBY */
  {
    id: 'garderoba-walk-in',
    title: 'Garderoba master z przeszkleniami',
    titleEn: 'Master walk-in wardrobe with glass',
    category: 'Garderoby',
    categoryEn: 'Wardrobes',
    tag: 'INDYWIDUALNY PROJEKT',
    location: 'Bielany Wrocławskie',
    img: 'https://i.postimg.cc/T35CxTmH/1.jpg',
    description: 'Luksusowa garderoba typu walk-in z grafitowymi przeszkleniami w czarnych ramach ze szczotkowanego aluminium. Wnętrza wykończone naturalnym fornirem dębowym z frezowanym, bezcieniowym oświetleniem LED aktywowanym sensorowo przy otwarciu frontu.',
    descEn: 'Luxury walk-in closet with graphite glass in brushed black aluminum frames. Interiors lined with natural oak veneer and sensor-activated seamless LED strips.',
    gallery: [
      'https://i.postimg.cc/T35CxTmH/1.jpg',
      'https://i.postimg.cc/59vzfjkk/2.jpg',
      'https://i.postimg.cc/BnPM3JHq/3.jpg',
      'https://i.postimg.cc/SxYD4mCQ/4.jpg'
    ],
    materials: [
      'Szkło grafitowe hartowane Antisol',
      'Profile aluminiowe anodowane na czarny mat',
      'Frezowane profile LED 2700K (CRI > 95)',
      'Fornirowany dąb czarny szczotkowany'
    ]
  }
];