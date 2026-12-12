import type { Category } from './treatments';

export interface CategoryPage {
  slug: string;
  key: Category;
  label: string;
  blurb: string;
  title: string;
  accent: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
}

export const categoryPages: CategoryPage[] = [
  {
    slug: 'panchakarma',
    key: 'panchakarma',
    label: 'Panchakarma Therapies',
    blurb: 'Raktha Mokshana, Nasya, Vamana, Virechana, Basti',
    title: 'Panchakarma',
    accent: 'therapies',
    intro: 'The classical Ayurvedic cleansing therapies, planned individually and supervised by the doctor.',
    seoTitle: 'Panchakarma Therapies in Bengaluru | Esha Ayur Care',
    seoDescription: 'Raktha Mokshana, Nasya, Vamana, Virechana and Basti Panchakarma therapies at Esha Ayur Care, Byatarayanapura, Bengaluru.',
  },
  {
    slug: 'skin-care',
    key: 'skin',
    label: 'Skin Care',
    blurb: 'Face packs, Varnya, massages',
    title: 'Ayurvedic',
    accent: 'skin care',
    intro: 'Herbal face packs, Varnya therapies and gentle massages for skin that feels soft, calm and refreshed.',
    seoTitle: 'Ayurvedic Skin Care & Facials in Bengaluru | Esha Ayur Care',
    seoDescription: 'Herbal face packs, Varnya therapy, Navara and Kunkumadi facials at Esha Ayur Care, Bengaluru.',
  },
  {
    slug: 'pain-management',
    key: 'pain',
    label: 'Pain Management',
    blurb: 'Prishta Vasti, Dhara, Pinda Sweda',
    title: 'Pain management',
    accent: 'therapies',
    intro: 'Local Basti (Prishta Vasti), Dhara, Pinda Sweda and more, for back, neck, joint and muscle comfort.',
    seoTitle: 'Ayurvedic Pain Management in Bengaluru | Esha Ayur Care',
    seoDescription: 'Prishta Vasti, Janu Basti, Dhara, Pinda Sweda and Swedana for back, neck and joint pain at Esha Ayur Care, Bengaluru.',
  },
  {
    slug: 'weight-management',
    key: 'weight',
    label: 'Weight Management',
    blurb: 'Udwarthana and guided programmes',
    title: 'Ayurvedic',
    accent: 'weight management',
    intro: 'Herbal powder massage and doctor-guided programmes, planned around your body and goals.',
    seoTitle: 'Ayurvedic Weight Management in Bengaluru | Esha Ayur Care',
    seoDescription: 'Udwarthana and doctor-guided Ayurvedic weight management at Esha Ayur Care, Bengaluru.',
  },
  {
    slug: 'stress-management',
    key: 'stress',
    label: 'Stress Management',
    blurb: 'Shirodhara, Shirobasti, Netra Tarpana',
    title: 'Stress',
    accent: 'management',
    intro: 'Calming head and eye therapies to quiet the mind, ease tension and support deeper sleep.',
    seoTitle: 'Ayurvedic Stress Management in Bengaluru | Esha Ayur Care',
    seoDescription: 'Shirodhara, Shirobasti and Netra Tarpana for stress and sleep at Esha Ayur Care, Bengaluru.',
  },
  {
    slug: 'wellness-lifestyle',
    key: 'wellness',
    label: 'Wellness & Lifestyle',
    blurb: 'Abhyanga, routine and diet guidance',
    title: 'Wellness &',
    accent: 'lifestyle',
    intro: 'Rejuvenating massages and personal lifestyle guidance to keep you balanced through every season.',
    seoTitle: 'Ayurvedic Wellness & Lifestyle in Bengaluru | Esha Ayur Care',
    seoDescription: 'Abhyanga, daily routine and diet guidance for everyday wellness at Esha Ayur Care, Bengaluru.',
  },
];
