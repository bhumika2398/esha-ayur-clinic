// Change this to 'jpg' or 'png' if your images use a different extension
const EXT = 'png';

export type Category = 'panchakarma' | 'skin' | 'pain' | 'weight' | 'stress' | 'wellness';

export interface Treatment {
  slug: string;
  name: string;
  categories: Category[];
  image: string;
  /** 'intestine' draws an illustration instead of a photo; 'none' shows a calm leaf placeholder. */
  icon?: 'intestine' | 'none';
  duration: string;
  description: string;
  includes: string[];
}

export const categoryLabels: Record<Category, string> = {
  panchakarma: 'Panchakarma Therapies',
  skin: 'Skin Care',
  pain: 'Pain Management Therapies',
  weight: 'Weight Management',
  stress: 'Stress Management',
  wellness: 'Wellness & Lifestyle',
};

const img = (folder: string, file: string) => `/images/${folder}/${file}.${EXT}`;

export const treatments: Treatment[] = [
  // ---------- PANCHAKARMA ----------
  {
    slug: 'raktha-mokshana',
    name: 'Raktha Mokshana',
    categories: ['panchakarma'],
    image: img('body-treatments', 'jaloukavacharana'),
    duration: 'About 1 hr',
    description:
      'A classical Panchakarma therapy for the blood, including Jaloukavacharana (leech therapy), performed in hygienic, doctor-supervised conditions. Used in Ayurveda for certain localised skin and joint concerns after a proper assessment.',
    includes: ['Doctor assessment first', 'Jaloukavacharana (leech therapy)', 'Sterile, single-use approach'],
  },
  {
    slug: 'nasya',
    name: 'Nasya',
    categories: ['panchakarma'],
    image: img('body-treatments', 'nasya-dhumapana'),
    duration: '30 min',
    description:
      'Medicated oil drops are applied through the nose, followed by herbal inhalation. Traditionally used to support clear breathing, the sinuses and the head and neck region.',
    includes: ['Nasya (nasal oil therapy)', 'Dhumapana (herbal inhalation)'],
  },
  {
    slug: 'vamana',
    name: 'Vamana',
    categories: ['panchakarma'],
    image: '/images/body-treatments/vamana.jpg',
    duration: 'Programme as advised',
    description:
      'A classical Panchakarma therapeutic cleansing, planned and supervised by the doctor after full assessment and preparation.',
    includes: ['Pre-treatment preparation', 'Doctor-supervised procedure', 'Post-treatment diet guidance'],
  },
  {
    slug: 'virechana',
    name: 'Virechana',
    categories: ['panchakarma'],
    image: '',
    icon: 'intestine',
    duration: 'Programme as advised',
    description:
      'A classical Panchakarma cleansing of the digestive tract through medicated purgation, performed under strict medical supervision after preparation and only once the doctor confirms your suitability.',
    includes: ['Pre-treatment preparation', 'Doctor-supervised procedure', 'Post-treatment diet guidance'],
  },
  {
    slug: 'basti',
    name: 'Basti',
    categories: ['panchakarma'],
    image: img('body-treatments', 'local-basti'),
    duration: 'Programme as advised',
    description:
      'Medicated oils and herbal decoctions given as a therapeutic enema, regarded in Ayurveda as one of the most important Panchakarma therapies. Always planned individually by the doctor.',
    includes: ['Matra Basti', 'Kashaya Basti', 'Doctor-supervised programme'],
  },

  // ---------- SKIN CARE ----------
  {
    slug: 'face-pack',
    name: 'Herbal Face Pack',
    categories: ['skin'],
    image: img('skin-treatments', 'navara-facial'),
    duration: 'Approx. 30 min',
    description:
      'A cooling pack made from traditional Ayurvedic herbs, chosen for your skin type. Traditionally used to leave the skin feeling fresh, clear and soft.',
    includes: ['Gentle cleansing', 'Herbal pack suited to your skin', 'Soothing finish'],
  },
  {
    slug: 'varnya',
    name: 'Varnya Therapy',
    categories: ['skin'],
    image: '/images/bg/saffron.jpg',
    duration: 'Approx. 1 hr',
    description:
      'Varnya treatments use classical complexion-supporting herbs and oils, including Kunkumadi Taila, to support an even-looking, naturally glowing skin.',
    includes: ['Kunkumadi Taila facial', 'Navara facial', 'Herbal finish'],
  },
  {
    slug: 'skin-massage',
    name: 'Skin & Face Massage',
    categories: ['skin', 'wellness'],
    image: img('body-treatments', 'abhyanga'),
    duration: '30 min to 1 hr',
    description:
      'Gentle massages with herbal oils for the face and body. Traditionally used to support soft, healthy-looking skin and a relaxed, rested face.',
    includes: ['Mukha abhyanga (face)', 'Shiro abhyanga (head)', 'Pada abhyanga (feet)'],
  },

  // ---------- PAIN MANAGEMENT ----------
  {
    slug: 'abhyanga',
    name: 'Abhyanga (Ayurvedic Oil Massage)',
    categories: ['pain', 'wellness'],
    image: img('body-treatments', 'abhyanga'),
    duration: '20 min to 1 hr 15 min',
    description:
      'A warm, medicated-oil massage with long, rhythmic strokes, one of the foundations of Ayurvedic care. Traditionally used to relax tired muscles, calm the nervous system and support restful sleep.',
    includes: ['Sarvanga (full body)', 'Ardhanga (half body)', 'Ekanga (single part)'],
  },
  {
    slug: 'pinda-sweda',
    name: 'Pinda Sweda (Herbal Bolus Massage)',
    categories: ['pain'],
    image: img('body-treatments', 'pinda-sweda'),
    duration: '30 min to 1 hr',
    description:
      'Warm bundles filled with herbs, powders or other traditional ingredients are gently pressed over the body after oil application. The deep, soothing heat is traditionally used to ease stiffness, joint and muscle discomfort.',
    includes: ['Patra Pinda Sweda', 'Choorna Pinda Sweda', 'Mamsa Pinda Sweda', 'Jambeera Sweda'],
  },
  {
    slug: 'local-basti',
    name: 'Local Basti (Prishta Vasti)',
    categories: ['pain'],
    image: img('body-treatments', 'local-basti'),
    duration: '45 min',
    description:
      'Warm medicated oil is held in a small reservoir of dough over the back, neck or knee. This focused treatment is traditionally used to support comfort and mobility in the spine and joints.',
    includes: ['Prishta / Kati Basti (back)', 'Greeva Basti (neck)', 'Janu Basti (knee)'],
  },
  {
    slug: 'body-dhara',
    name: 'Dhara (Full & Half Body Streams)',
    categories: ['pain'],
    image: img('body-treatments', 'body-dhara'),
    duration: '30 min to 1 hr',
    description:
      'A continuous, rhythmic stream of warm medicated milk, buttermilk, herbal decoction or fermented liquid is poured over the body. The liquid is chosen by the doctor to suit your needs.',
    includes: ['Ksheera Dhara', 'Takra Dhara', 'Kashaya Dhara', 'Dhanyamla Dhara'],
  },
  {
    slug: 'swedana',
    name: 'Swedana (Herbal Sudation)',
    categories: ['pain'],
    image: img('body-treatments', 'swedana'),
    duration: '30 to 45 min',
    description:
      'Gentle, controlled heat from warm sand or heated bricks is applied to the body. Traditionally used to relax stiff muscles, support circulation and prepare the body for other therapies.',
    includes: ['Valuka Sweda (warm sand)', 'Ishtika Sweda (heated brick)'],
  },
  {
    slug: 'navara-theppu',
    name: 'Navara Theppu',
    categories: ['pain'],
    image: img('body-treatments', 'navara-theppu'),
    duration: '45 min',
    description:
      'A warm paste made from Navara rice and herbs is applied over the body area. Traditionally used to nourish tissues and support strength and comfort.',
    includes: ['Navara rice and herbal paste application'],
  },

  // ---------- WEIGHT MANAGEMENT ----------
  {
    slug: 'udwarthana',
    name: 'Udwarthana (Herbal Powder Massage)',
    categories: ['weight'],
    image: img('weight-management', 'udwarthana'),
    duration: '45 min to 1 hr 15 min',
    description:
      'A vigorous, upward massage using dry herbal powders, followed by steam. Traditionally used to support healthy weight management, firmer-feeling skin and improved circulation.',
    includes: ['Sarvanga Udwarthana (full body)', 'Ardhanga Udwarthana (half body)', 'Herbal steam'],
  },

  // ---------- STRESS MANAGEMENT ----------
  {
    slug: 'shirodhara',
    name: 'Shirodhara & Shirobasti',
    categories: ['stress'],
    image: img('body-treatments', 'shirodhara'),
    duration: '45 min to 1 hr',
    description:
      'A steady stream of warm liquid flows over the forehead (Shirodhara), or the head is bathed in a soothing oil pool (Shirobasti). Traditionally chosen to quiet a busy mind, ease stress and support deeper sleep.',
    includes: ['Shiro Dhara', 'Shiro Basti', 'Takra Dhara (head)', 'Ksheera Dhara (head)'],
  },
  {
    slug: 'netra-tarpana',
    name: 'Netra Tarpana (Eye Care)',
    categories: ['stress', 'wellness'],
    image: img('body-treatments', 'netra-tarpana'),
    duration: '45 min',
    description:
      'Medicated ghee is held gently around the eyes in a dough ring. Traditionally used to refresh tired eyes, and popular with people who spend long hours on screens.',
    includes: ['Eye soothing and nourishing therapy'],
  },

  // ---------- WELLNESS & LIFESTYLE ----------
  {
    slug: 'lifestyle-guidance',
    name: 'Ayurvedic Lifestyle Guidance',
    categories: ['wellness'],
    image: img('therapy-centre', 'therapy-room'),
    duration: 'Part of your consultation',
    description:
      'Personal advice from the doctor on daily routine, diet, sleep and seasonal care, based on your body type, so that the benefits of your therapies carry into everyday life.',
    includes: ['Daily routine (dinacharya)', 'Diet guidance', 'Seasonal care (ritucharya)'],
  },
];
