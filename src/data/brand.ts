export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'dubai_turkish_online',
  persianName: 'دبی ترکیش آنلاین',
  latinName: 'Dubai Turkish Online',
  domainTitle: 'محصولات وارداتی از ترکیه و دبی',
  slogan: 'استایل دبی و کیفیت ترکیه، مستقیم در خانه شما',
  description:
    'پیش‌نمایش فروشگاه اینترنتی دبی ترکیش آنلاین — فروش آنلاین انواع پوشاک، کفش، کیف و اکسسوری و کالاهای منتخب مصرفی وارداتی از ترکیه و دبی با چیدمان شفاف و ریسپانسیو.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ محصولات، قیمت‌ها، مشخصات و موجودی در این نسخه صرفاً نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/771939438_17925590856396558_2761769033108130607_n_ad1def05.jpg`,
  palette: {
    primary: '#a36e12',
    primaryHover: '#85570a',
    primarySoft: 'rgba(163, 110, 18, 0.11)',
    secondary: '#0f766e',
    background: '#faf8f4',
    surface: '#ffffff',
    surfaceAlt: '#f3efe7',
    text: '#141519',
    muted: '#5f5b54',
    border: '#e6dfd3',
    dark: '#121317',
    darkElevated: '#1d1f25',
  },
  searchKeywords: [
    'بارانی ترک',
    'کتانی وارداتی',
    'کیف چرمی',
    'عطر دبی',
    'عینک آفتابی',
    'ساعت مچی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
