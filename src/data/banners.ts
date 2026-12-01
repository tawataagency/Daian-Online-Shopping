import type { CategoryId } from './categories';

import heroFashionImg from '../assets/images/hero_dubai_turkish_fashion_1796141801714.jpg';
import trenchCoatImg from '../assets/images/product_turkish_trench_coat_1796141801961.jpg';
import sneakersImg from '../assets/images/product_imported_sneakers_1796141802100.jpg';
import handbagImg from '../assets/images/product_leather_handbag_1796141803254.jpg';
import perfumeOudImg from '../assets/images/product_dubai_perfume_oud_1796141802988.jpg';
import sunglassesImg from '../assets/images/product_polarized_sunglasses_1796141803268.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-dubai-turkish',
    eyebrow: 'کلکسیون منتخب ترکیه و دبی',
    title: 'استایل دبی و کیفیت ترکیه در یک قاب',
    subtitle:
      'پوشاک دوخت استانبول، کیف و اکسسوری‌های منتخب دبی و کالاهای مصرفی روزمره با نمایش شفاف رنگ و سایز',
    ctaLabel: 'مشاهده ترنچ‌کت ترک',
    targetProductId: 'turkish-trench-coat',
    image: heroFashionImg,
    gradientBg: 'from-[#121317] via-[#1c1a17] to-[#2e2415]',
  },
  {
    id: 'slide-accessories',
    eyebrow: 'کیف، عینک و عطرهای امارات',
    title: 'اکسسوری‌های چرمی و رایحه عنبر دبی',
    subtitle:
      'از کیف‌های چرم دانه‌درشت و عینک‌های UV400 تا ادوپرفیوم‌های گرم و ماندگار بازار دبی',
    ctaLabel: 'مرور کیف و اکسسوری',
    targetCategory: 'accessories',
    image: handbagImg,
    gradientBg: 'from-[#121317] via-[#261816] to-[#3a1f16]',
  },
  {
    id: 'slide-footwear',
    eyebrow: 'راحتی و طراحی مدرن',
    title: 'کتانی‌ها و کفش‌های روزمره وارداتی',
    subtitle:
      'رویه چرم و جیر طبیعی با رنگ‌بندی خنثی، زیره انعطاف‌پذیر و سایزبندی کامل مردانه و زنانه',
    ctaLabel: 'مشاهده کفش و کتانی',
    targetCategory: 'shoes',
    image: sneakersImg,
    gradientBg: 'from-[#121317] via-[#1e2226] to-[#2b261c]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-apparel',
    tag: 'پوشاک ترکیه',
    title: 'بارانی و پیراهن کتان',
    subtitle: 'دوخت تمیز و پارچه‌های تنفس‌پذیر',
    categoryId: 'apparel',
    image: trenchCoatImg,
    surfaceGradient: 'from-[#18181b] via-[#27241e] to-[#4a3719]',
  },
  {
    id: 'quad-shoes',
    tag: 'کفش و اسنیکرز',
    title: 'کتانی‌های جیر و چرم',
    subtitle: 'مناسب استایل شهری و روزمره',
    categoryId: 'shoes',
    image: sneakersImg,
    surfaceGradient: 'from-[#16181c] via-[#24272d] to-[#3c3222]',
  },
  {
    id: 'quad-accessories',
    tag: 'چرم و اپتیک',
    title: 'کیف، عینک و ساعت',
    subtitle: 'اکسسوری‌های تکمیل‌کننده استایل',
    categoryId: 'accessories',
    image: sunglassesImg,
    surfaceGradient: 'from-[#141519] via-[#291719] to-[#471b1e]',
  },
  {
    id: 'quad-consumer',
    tag: 'عطر و مصرفی',
    title: 'ادوپرفیوم دبی و منسوجات',
    subtitle: 'رایحه‌های گرم و پنبه ارگانیک ترک',
    categoryId: 'consumer',
    image: perfumeOudImg,
    surfaceGradient: 'from-[#171614] via-[#2b2214] to-[#523b16]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-zara', name: 'Zara', subtitle: 'پوشاک و کالکشن فصلی' },
  { id: 'b-mango', name: 'Mango', subtitle: 'استایل روزمره و رسمی' },
  { id: 'b-dutti', name: 'Massimo Dutti', subtitle: 'طراحی کلاسیک و پارچه طبیعی' },
  { id: 'b-lcw', name: 'LC Waikiki', subtitle: 'پوشاک خانواده و کژوال ترک' },
  { id: 'b-koton', name: 'Koton', subtitle: 'مد مدرن استانبول' },
  { id: 'b-mavi', name: 'Mavi', subtitle: 'جین و کتان باکیفیت ترکیه' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-aldo', name: 'Aldo', subtitle: 'کفش و کیف‌های فصلی' },
  { id: 'b-ck', name: 'Charles & Keith', subtitle: 'کیف و اکسسوری مدرن' },
  { id: 'b-ipekyol', name: 'İpekyol', subtitle: 'پوشاک مجلسی و اداری ترک' },
  { id: 'b-lattafa', name: 'Lattafa', subtitle: 'عطرهای شرقی و عنبری دبی' },
  { id: 'b-rasasi', name: 'Rasasi', subtitle: 'ادوپرفیوم‌های لوکس امارات' },
  { id: 'b-madame', name: 'Madame Coco', subtitle: 'منسوجات و کالای مصرفی خانه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-apparel',
    title: 'پوشاک منتخب ترکیه و چهارفصل',
    subtitle: 'بارانی گاباردین، پیراهن کتان و بافت‌های روزمره',
    categoryId: 'apparel',
    image: trenchCoatImg,
  },
  {
    id: 'spot-accessories',
    title: 'کیف چرمی، عینک و عطرهای دبی',
    subtitle: 'اکسسوری‌های خاص و رایحه‌های ماندگار',
    categoryId: 'accessories',
    image: handbagImg,
  },
];
