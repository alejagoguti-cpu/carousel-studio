import { THEME_PRESETS } from '../data/presets';

function cleanTopic(raw) {
  return (raw || '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^[¡!¿?]+|[.]+$/g, '');
}

function detectCategory(text) {
  const t = text.toLowerCase();
  if (/(base|corrector|piel|cuartea|poros|skin prep|hidrat|primer|polvo)/.test(t)) {
    return 'skin';
  }
  if (/(delineado|ojos|sombra|pestañ|ceja|rímel|mascara|foxy)/.test(t)) {
    return 'eyes';
  }
  if (/(rubor|blush|contorno|iluminador|glow|labio|gloss|lip)/.test(t)) {
    return 'glow';
  }
  if (/(kit|brocha|esponja|producto|favorito|neceser|low cost|alta gama|comprar)/.test(t)) {
    return 'kit';
  }
  if (/(foto|luz|iluminación|cámara|celular|reel|contenido|portafolio|web|pdf)/.test(t)) {
    return 'photo';
  }
  if (/(historia|empecé|pasión|bailarina|folclore|sobre mí|quién soy|personal)/.test(t)) {
    return 'story';
  }
  return 'general';
}

function buildHashtags(category, topic) {
  const base = ['#alejitamakeup', '#maquillajecolombia', '#makeupartist', '#tipsmaquillaje', '#beautylatina'];
  const byCat = {
    skin: ['#pielperfecta', '#skinprep', '#baseperfecta', '#pielglow', '#ceroacartonado'],
    eyes: ['#delineado', '#maquillajedeojos', '#sombras', '#cejasorganicas', '#pestañas'],
    glow: ['#rubor', '#blush', '#lipcombo', '#softglam', '#maquillajenatural'],
    kit: ['#kitdemaquillaje', '#brochas', '#favoritosmakeup', '#maquillajeprincipiantes', '#reseñamakeup'],
    photo: ['#fotografiademaquillaje', '#creadoradecontenido', '#marcapersonal', '#tipsdefotografia', '#ugcbeauty'],
    story: ['#historiademakeup', '#maquillajecreativo', '#pasiónporelmaquillaje', '#scrapbookaesthetic', '#arteencolor'],
    general: ['#tutorialmakeup', '#amantesdelmaquillaje', '#cleanlook', '#maquillajefacil', '#glowup'],
  };
  const words = topic
    .toLowerCase()
    .replace(/[^a-záéíóúñ\s]/gi, '')
    .split(/\s+/)
    .filter((w) => w.length >= 5)
    .slice(0, 2)
    .map((w) => `#${w}`);

  return [...new Set([...base, ...(byCat[category] || byCat.general), ...words])].join(' ');
}

export function generateCarouselFromTopic({
  topic,
  styleId = 'collage',
  animated = true,
  handle = '@alejita_makeup',
  images = [],
  format = '4:5',
}) {
  const cleaned = cleanTopic(topic) || 'cómo lograr un maquillaje luminoso y natural';
  const category = detectCategory(cleaned);
  const isReel = format === '9:16';
  const isCollage = styleId === 'collage';
  const themeId = isReel && isCollage ? 'reel-scrapbook' : isCollage ? 'y2k-pink' : styleId;
  const theme = THEME_PRESETS.find((t) => t.id === themeId) || THEME_PRESETS[0];

  const shortTitle =
    cleaned.length > 56 ? `${cleaned.slice(0, 53).trim()}...` : cleaned;

  const contentMap = {
    skin: {
      pill: 'piel glow ✨',
      tag2: '[El secreto]',
      script2: 'menos producto, más piel',
      body2: `Para que ${cleaned.toLowerCase()} salga perfecto, el secreto está en preparar bien la piel con hidratación ligera antes de aplicar cualquier producto.`,
      img2: './images/alejita-2.jpg',
      label2: 'acabado real',
      cap2: 'Piel hidratada y luminosa',
      tag3: '[Paso a paso]',
      script3: '3 claves que funcionan',
      bullets3: [
        'Hidrata y espera 2 minutos antes de empezar',
        'Aplica capas finas difuminando desde el centro',
        'Sella solo la zona T con polvo translúcido fino',
      ],
      tag4: '[Comparativa]',
      script4: 'antes vs. después',
      img4a: './images/alejita-1.jpg',
      img4b: './images/alejita-3.jpg',
      label4a: 'Look suave',
      label4b: 'Acabado glow ✨',
      cap4: 'La técnica cambia todo el resultado',
      cta: 'Guarda este post para tu próxima rutina de piel',
      ctaPill: '¿lo vas a probar?',
    },
    eyes: {
      pill: 'mirada top ✨',
      tag2: '[La técnica]',
      script2: 'trazos suaves y precisos',
      body2: `Cuando trabajes en ${cleaned.toLowerCase()}, apoya el codo en una mesa y mira directo al espejo para mantener simetría sin esfuerzo.`,
      img2: './images/alejita-2.jpg',
      label2: 'detalle en ojos',
      cap2: 'Precisión sin estrés',
      tag3: '[3 tips clave]',
      script3: 'para no fallar',
      bullets3: [
        'Usa brochas pequeñas para tener mayor control',
        'Difumina los bordes antes de intensificar el tono',
        'Limpia el trazo final con un poco de corrector',
      ],
      tag4: '[2 estilos]',
      script4: 'tú eliges el mood',
      img4a: './images/alejita-1.jpg',
      img4b: './images/alejita-3.jpg',
      label4a: 'Soft diario',
      label4b: 'Más definido ✨',
      cap4: 'Misma base, distinta intensidad',
      cta: 'Guarda esta guía para practicar tu próximo look de ojos',
      ctaPill: '¿cuál prefieres?',
    },
    glow: {
      pill: 'toque glow ✨',
      tag2: '[El truco]',
      script2: 'color que da vida',
      body2: `En ${cleaned.toLowerCase()}, aplica el producto de menos a más sobre el pómulo alto para lograr un efecto lifting súper fresco.`,
      img2: './images/alejita-2.jpg',
      label2: 'rubor + gloss',
      cap2: 'Efecto buena cara al instante',
      tag3: '[Checklist]',
      script3: 'cómo combinarlo',
      bullets3: [
        'Productos en crema primero, polvo solo para fijar',
        'El mismo tono en mejillas y labios armoniza todo',
        'Ilumina puntos altos sin exagerar la textura',
      ],
      tag4: '[Inspiración]',
      script4: 'dos formas de llevarlo',
      img4a: './images/alejita-1.jpg',
      img4b: './images/alejita-3.jpg',
      label4a: 'Natural chill',
      label4b: 'Clean look ✨',
      cap4: 'Fresco, rápido y favorecedor',
      cta: 'Guarda este carrusel para recrearlo en 5 minutos',
      ctaPill: 'te leo abajo 👇',
    },
    kit: {
      pill: 'básicos reales ✨',
      tag2: '[Lo esencial]',
      script2: 'no compres de más',
      body2: `Si estás armando ${cleaned.toLowerCase()}, prioriza 4 o 5 productos versátiles que puedas usar tanto de día como de noche.`,
      img2: './images/folclore-makeup.jpg',
      label2: 'mis infaltables',
      cap2: 'Calidad sobre cantidad',
      tag3: '[Mi lista]',
      script3: 'lo que sí vale la pena',
      bullets3: [
        'Un buen hidratante + corrector de cobertura media',
        'Rubor cremoso multiuso (mejillas y labios)',
        'Gel de cejas, máscara de pestañas y un gloss',
      ],
      tag4: '[En acción]',
      script4: 'resultados reales',
      img4a: './images/alejita-1.jpg',
      img4b: './images/alejita-3.jpg',
      label4a: 'Con 4 básicos',
      label4b: 'Look completo ✨',
      cap4: 'Con poco haces muchísimo',
      cta: 'Guarda esta lista antes de tu próxima compra de makeup',
      ctaPill: '¿qué agregarías?',
    },
    photo: {
      pill: 'nivel pro ✨',
      tag2: '[El secreto]',
      script2: 'la luz lo es todo',
      body2: `Para destacar con ${cleaned.toLowerCase()}, cuida una sola fuente de luz frontal/45° y muestra tu trabajo con un enlace limpio y visual.`,
      img2: './images/studio-light.jpg',
      label2: 'setup simple',
      cap2: 'Limpio, nítido y profesional',
      tag3: '[Claves rápidas]',
      script3: 'para subir de nivel',
      bullets3: [
        'Limpia el lente antes de cada toma o video',
        'Usa luz consistente para respetar los colores reales',
        'Presenta tus looks en un formato fácil de ver en móvil',
      ],
      tag4: '[Comparativa]',
      script4: 'así cambia todo',
      img4a: './images/phone-portrait.jpg',
      img4b: './images/camera-portrait.jpg',
      label4a: 'Con celular',
      label4b: 'Con cámara',
      cap4: 'El resultado pro depende de tu técnica',
      cta: 'Guarda este post para tu próxima sesión de fotos',
      ctaPill: '¿te sirvió?',
    },
    story: {
      pill: 'mi historia ✨',
      tag2: '[El comienzo]',
      script2: 'de donde viene todo',
      body2: `Detrás de ${cleaned.toLowerCase()} hay mucha práctica, pasión por el color y ganas de compartir lo que he aprendido paso a paso.`,
      img2: './images/folclore-dancer.jpg',
      label2: 'mis inicios',
      cap2: 'Pasión, arte y constancia',
      tag3: '[Lo que aprendí]',
      script3: 'esencia que se queda',
      bullets3: [
        'Probar sin miedo es la mejor forma de encontrar tu estilo',
        'Cada look cuenta una historia distinta',
        'La constancia frente al espejo lo transforma todo',
      ],
      tag4: '[Evolución]',
      script4: 'dos etapas favoritas',
      img4a: './images/alejita-1.jpg',
      img4b: './images/alejita-3.jpg',
      label4a: 'Detrás de cámara',
      label4b: 'Hoy ✨',
      cap4: 'Gracias por acompañarme en cada paso',
      cta: '¿Qué recuerdo o hobby despertó tu amor por el makeup?',
      ctaPill: 'cuéntame abajo 👇',
    },
    general: {
      pill: 'guía express ✨',
      tag2: '[Paso 01]',
      script2: 'la base de todo',
      body2: `Sobre ${cleaned.toLowerCase()}: empieza con pasos simples y constantes. No necesitas complicarte para ver un cambio enorme en tus looks.`,
      img2: './images/alejita-2.jpg',
      label2: 'tip clave',
      cap2: 'Fácil de aplicar hoy mismo',
      tag3: '[3 claves]',
      script3: 'para lograrlo',
      bullets3: [
        'Menos cantidad de producto da un acabado más limpio',
        'Dedica tiempo a difuminar e integrar bien los bordes',
        'Adapta cada tendencia a tus facciones y comodidad',
      ],
      tag4: '[Comparativa]',
      script4: 'misma idea, dos looks',
      img4a: './images/alejita-1.jpg',
      img4b: './images/alejita-3.jpg',
      label4a: 'Versión suave',
      label4b: 'Versión glow ✨',
      cap4: 'Tú decides la intensidad',
      cta: 'Guarda este carrusel para tenerlo a la mano cuando te maquilles',
      ctaPill: '¿qué otro tema quieres?',
    },
  };

  const c = contentMap[category];
  const uid = Date.now().toString(36);

  const imgSlide2 = images[0] || c.img2;
  const imgSlide4a = images[1] || images[0] || c.img4a;
  const imgSlide4b = images[2] || images[0] || c.img4b;
  const slide2IsCutout = !images[0] && isCollage && category === 'story';

  const slides = isReel
    ? [
        {
          id: `gen-${uid}-1`,
          template: 'cover',
          animated: true,
          sceneBg: 'stripes',
          headline: shortTitle,
          scriptTitle: c.pill.replace(/[✨💄]/g, '').trim() || 'paso a paso',
          tag: 'ESCENA 01 • HOOK',
          pillLabel: c.pill,
          body: 'Quédate hasta el final ✨',
          handle,
          image1: images[0] || c.img2,
          image2: images[1] || c.img4a,
          showStars: true,
          showCamera: true,
        },
        {
          id: `gen-${uid}-2`,
          template: 'image-tip',
          animated: true,
          sceneBg: 'navy-bubble',
          headline: c.tag2.replace(/[[\]]/g, ''),
          scriptTitle: c.script2,
          tag: 'ESCENA 02 • CLAVE',
          pillLabel: c.label2,
          body: c.body2,
          handle,
          image1: images[1] || images[0] || c.img2,
          image2: images[2] || c.img4b,
          showStars: true,
        },
        {
          id: `gen-${uid}-3`,
          template: 'quote',
          animated: true,
          sceneBg: 'crimson-note',
          headline: c.tag3.replace(/[[\]]/g, ''),
          scriptTitle: c.script3,
          tag: 'ESCENA 03 • CHECKLIST',
          pillLabel: c.pill,
          bullets: c.bullets3,
          handle,
          image1: images[2] || images[0] || c.img4a,
          showStars: true,
        },
        {
          id: `gen-${uid}-4`,
          template: 'comparison',
          animated: true,
          sceneBg: 'lamp-spotlight',
          headline: c.tag4.replace(/[[\]]/g, ''),
          scriptTitle: c.script4,
          tag: 'ESCENA 04 • COMPARATIVA',
          label1: c.label4a,
          label2: c.label4b,
          body: c.cap4,
          handle,
          image1: imgSlide4a,
          image2: imgSlide4b,
          showStars: true,
        },
        {
          id: `gen-${uid}-5`,
          template: 'diagram',
          animated: true,
          sceneBg: 'emerald-grid',
          headline: 'El método',
          scriptTitle: 'en 3 pasos',
          tag: 'ESCENA 05 • ESQUEMA',
          diagramType: 'flowchart',
          diagramNodes: c.bullets3.slice(0, 3),
          body: c.cap2,
          handle,
          image1: images[3] || images[0] || c.img2,
          showStars: true,
        },
        {
          id: `gen-${uid}-6`,
          template: 'cover',
          animated: true,
          sceneBg: 'navy-stars',
          headline: c.cta,
          scriptTitle: c.ctaPill,
          tag: 'ESCENA 06 • CTA',
          pillLabel: `Sígueme ${handle} 🫶🏽`,
          body: 'Guarda este Reel para probarlo hoy.',
          handle,
          image1: images[0] || c.img4b,
          showStars: true,
        },
      ]
    : [
        {
          id: `gen-${uid}-1`,
          template: 'cover',
          collageStyle: isCollage,
          animated,
          headline: shortTitle.toLowerCase(),
          pillLabel: c.pill,
          tag: '',
          scriptTitle: '',
          body: '',
          caption: '',
          handle,
          image1: '',
          image2: '',
          label1: '',
          label2: '',
          bullets: [],
          showStars: true,
          showFolder: true,
          showCamera: true,
          showDiagram: false,
        },
        {
          id: `gen-${uid}-2`,
          template: slide2IsCutout ? 'full-collage' : 'image-tip',
          collageStyle: isCollage,
          animated,
          cutoutPrefix: slide2IsCutout ? 'dancer' : undefined,
          headline: '',
          pillLabel: isCollage ? 'TIP 01' : '',
          tag: c.tag2,
          scriptTitle: c.script2,
          body: c.body2,
          caption: c.cap2,
          handle,
          image1: imgSlide2,
          image2: '',
          label1: c.label2,
          label2: '',
          bullets: [],
          showStars: true,
          showFolder: false,
          showCamera: false,
          showDiagram: false,
        },
        {
          id: `gen-${uid}-3`,
          template: 'quote',
          collageStyle: isCollage,
          animated,
          headline: '',
          pillLabel: c.pill,
          tag: c.tag3,
          scriptTitle: c.script3,
          body: '',
          caption: '',
          handle,
          image1: '',
          image2: '',
          label1: '',
          label2: '',
          bullets: c.bullets3,
          showStars: true,
          showFolder: false,
          showCamera: false,
          showDiagram: false,
        },
        {
          id: `gen-${uid}-4`,
          template: 'comparison',
          collageStyle: isCollage,
          animated,
          headline: '',
          pillLabel: '',
          tag: c.tag4,
          scriptTitle: c.script4,
          body: '',
          caption: c.cap4,
          handle,
          image1: imgSlide4a,
          image2: imgSlide4b,
          label1: c.label4a,
          label2: c.label4b,
          bullets: [],
          showStars: false,
          showFolder: false,
          showCamera: false,
          showDiagram: false,
        },
        {
          id: `gen-${uid}-5`,
          template: 'cta',
          collageStyle: isCollage,
          animated,
          headline: c.cta,
          pillLabel: c.ctaPill,
          tag: '',
          scriptTitle: '',
          body: '',
          caption: '',
          handle,
          image1: '',
          image2: '',
          label1: '',
          label2: '',
          bullets: [],
          showStars: true,
          showFolder: false,
          showCamera: true,
          showDiagram: false,
        },
      ];

  const igCaption = `${shortTitle.charAt(0).toUpperCase() + shortTitle.slice(1)} ✨\n\n${c.body2}\n\nResumen rápido:\n• ${c.bullets3.join('\n• ')}\n\n💾 Guarda este ${isReel ? 'Reel' : 'post'} para tenerlo a la mano y cuéntame en comentarios qué te pareció 👇`;
  const igHashtags = buildHashtags(category, cleaned);

  return {
    id: `custom-${uid}`,
    name: `${isReel ? '🎬 ' : ''}${shortTitle.length > 24 ? `${shortTitle.slice(0, 22)}…` : shortTitle}`,
    aspect: isReel ? '9:16' : '4:5',
    slides,
    theme,
    igCaption,
    igHashtags,
  };
}

export function generateReelScript({ topic, handle = '@alejita_makeup' }) {
  const cleaned = cleanTopic(topic) || 'Mi historia en el maquillaje';
  const category = detectCategory(cleaned);
  const base = generateCarouselFromTopic({ topic: cleaned, styleId: 'reel-scrapbook', handle, format: '9:16' });

  const voiceovers = [
    `Holaa, hoy te cuento sobre ${cleaned.toLowerCase()}.`,
    base.slides[1]?.body || 'Este es el truco que lo cambia todo.',
    `Tres cosas clave: ${(base.slides[2]?.bullets || []).join(', ')}.`,
    `Mira la diferencia entre ${base.slides[3]?.label1 || 'antes'} y ${base.slides[3]?.label2 || 'después'}.`,
    `En resumen: ${(base.slides[4]?.diagramNodes || []).join(', luego ')}.`,
    `Guarda este Reel y sígueme en ${handle} para más tips.`,
  ];

  const scenes = base.slides.map((s, idx) => ({
    id: s.id,
    sceneNumber: idx + 1,
    label: s.tag || `ESCENA 0${idx + 1}`,
    template: s.template,
    sceneBg: s.sceneBg || 'stripes',
    headline: s.headline,
    scriptTitle: s.scriptTitle,
    body: s.body,
    bullets: s.bullets,
    label1: s.label1,
    label2: s.label2,
    diagramNodes: s.diagramNodes,
    pillLabel: s.pillLabel,
    voiceover: voiceovers[idx] || s.body || s.headline,
    durationMs: 1100,
  }));

  return {
    topic: cleaned,
    category,
    handle,
    hook: scenes[0].headline,
    voiceoverFull: scenes.map((sc) => sc.voiceover).join(' '),
    scenes,
    igCaption: base.igCaption,
    igHashtags: base.igHashtags,
  };
}

export function buildReelFromStoryboard({
  script,
  styleId = 'reel-scrapbook',
  handle = '@alejita_makeup',
  images = [],
  animated = true,
  sceneDurationMs = 1100,
}) {
  const uid = Date.now().toString(36);
  const theme = THEME_PRESETS.find((t) => t.id === styleId) || THEME_PRESETS.find((t) => t.id === 'reel-scrapbook') || THEME_PRESETS[0];
  const defaultImgs = ['./images/alejita-2.jpg', './images/alejita-1.jpg', './images/alejita-3.jpg', './images/folclore-1.jpg'];

  const defaultBodies = [
    './images/reel/body-sit-beige.png',
    './images/reel/body-stand-blue.png',
    './images/reel/body-jump-blue.png',
    './images/reel/body-stand-beige.png',
    './images/reel/body-sit-stripes.png',
    './images/reel/body-jump-stripes.png',
    './images/reel/body-stand-beige-front.png',
    './images/reel/body-stand-stripes-front.png',
    './images/reel/body-stand-blue-front.png',
    './images/reel/body-stand-beige-heels.png',
  ];
  const defaultHeads = [
    './images/reel/head-smile-big.png',
    './images/reel/head-smirk-1.png',
    './images/reel/head-laugh.png',
    './images/reel/head-calm.png',
    './images/reel/head-sideeye.png',
    './images/reel/head-grin.png',
    './images/reel/head-smile-soft.png',
    './images/reel/head-look-down.png',
    './images/reel/head-smirk-2.png',
    './images/reel/head-sweet.png',
  ];

  const slides = (script?.scenes || []).map((sc, idx) => ({
    id: `reel-${uid}-${idx + 1}`,
    template: sc.template || 'cover',
    animated,
    sceneBg: sc.sceneBg || 'stripes',
    headline: sc.headline || '',
    scriptTitle: sc.scriptTitle || '',
    tag: sc.label || `ESCENA 0${idx + 1}`,
    pillLabel: sc.pillLabel || 'makeup ✨',
    body: sc.body || sc.voiceover || '',
    bullets: sc.bullets || [],
    label1: sc.label1 || 'Antes',
    label2: sc.label2 || 'Después',
    diagramType: 'flowchart',
    diagramNodes: sc.diagramNodes || undefined,
    handle,
    reelBody: sc.reelBody || defaultBodies[idx % defaultBodies.length],
    reelHead: sc.reelHead || defaultHeads[idx % defaultHeads.length],
    image1: images[idx % Math.max(1, images.length)] || defaultImgs[idx % defaultImgs.length],
    image2: images[(idx + 1) % Math.max(1, images.length)] || defaultImgs[(idx + 1) % defaultImgs.length],
    showStars: true,
    showCamera: idx === 0,
  }));

  const short = (script?.topic || 'Reel').trim();
  return {
    id: `reel-${uid}`,
    name: `🎬 ${short.length > 22 ? `${short.slice(0, 20)}…` : short}`,
    aspect: '9:16',
    sceneDurationMs,
    slides,
    theme,
    igCaption: script?.igCaption || '',
    igHashtags: script?.igHashtags || '',
  };
}
