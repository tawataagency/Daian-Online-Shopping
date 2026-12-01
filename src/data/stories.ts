import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'footprints'
  | 'shoppingbag'
  | 'sparkles'
  | 'glasses'
  | 'watch'
  | 'gem'
  | 'home';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-trench',
    title: 'بارانی ترک',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'بارانی ترنچ‌کت گاباردین Bosporus',
        caption: 'دوخت کلاسیک دو ردیف دکمه با آستر تنفس‌پذیر و کمربند سگک‌دار.',
        accentLabel: 'پوشاک ترکیه',
        targetProductId: 'turkish-trench-coat',
        gradientClass: 'from-[#121317] via-[#2b2215] to-[#121317]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز استاندارد',
        caption: 'مشاهده وضعیت سایزهای M و L و بررسی ترکیب پارچه در صفحه محصول.',
        accentLabel: 'کالکشن پاییز و بهار',
        targetProductId: 'turkish-trench-coat',
        gradientClass: 'from-[#141519] via-[#3a2815] to-[#141519]',
      },
    ],
  },
  {
    id: 'story-handbag',
    title: 'کیف چرمی',
    icon: 'shoppingbag',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کیف دستی ساختارمند Almas',
        caption: 'بافت چرم دانه‌درشت با یراق طلایی مات و بند زنجیری جداشدنی.',
        accentLabel: 'منتخب دبی',
        targetProductId: 'dubai-leather-handbag',
        gradientClass: 'from-[#141519] via-[#2d1a19] to-[#121317]',
      },
    ],
  },
  {
    id: 'story-sneakers',
    title: 'کتانی روزمره',
    icon: 'footprints',
    slides: [
      {
        id: 'st-3-1',
        headline: 'اسنیکرز چرم و جیر Marina Walk',
        caption: 'ترکیب سفید عاجی و جیر شنی با زیره لاستیکی نرم برای پیاده‌روی روزانه.',
        accentLabel: 'کفش و کتانی',
        targetProductId: 'imported-suede-sneakers',
        gradientClass: 'from-[#121317] via-[#242320] to-[#121317]',
      },
    ],
  },
  {
    id: 'story-perfume',
    title: 'عطر دبی',
    icon: 'sparkles',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'رایحه گرم و ماندگار Royal Ambré',
        caption: 'ترکیب کهربا، زعفران و چوب صندل در دو حجم ۵۰ و ۱۰۰ میلی‌لیتر.',
        accentLabel: 'عطر و ادکلن',
        targetProductId: 'dubai-amber-perfume',
        gradientClass: 'from-[#17130d] via-[#473112] to-[#121317]',
      },
    ],
  },
  {
    id: 'story-sunglasses',
    title: 'عینک آفتابی',
    icon: 'glasses',
    slides: [
      {
        id: 'st-5-1',
        headline: 'فریم لاک‌پشتی با لنز پلاریزه UV400',
        caption: 'محافظت کامل در برابر نور آفتاب همراه با پل بینی طلایی.',
        accentLabel: 'اکسسوری اپتیک',
        targetProductId: 'polarized-tortoise-sunglasses',
        gradientClass: 'from-[#141519] via-[#2c2116] to-[#121317]',
      },
    ],
  },
  {
    id: 'story-watch',
    title: 'ساعت کلاسیک',
    icon: 'watch',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ساعت مچی Horizon با قاب طلایی',
        caption: 'صفحه مشکی مینیمال و بند چرم طبیعی مناسب استایل رسمی و کژوال.',
        accentLabel: 'ساعت مچی',
        targetProductId: 'gold-tone-wristwatch',
        gradientClass: 'from-[#121317] via-[#292214] to-[#121317]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'شال ابریشم',
    icon: 'gem',
    slides: [
      {
        id: 'st-7-1',
        headline: 'اسکارف ابریشم طرح استانبول',
        caption: 'رنگ‌بندی زرشکی و طلایی با حاشیه ظریف و بافت سبک.',
        accentLabel: 'استایل تکمیلی',
        targetProductId: 'turkish-silk-scarf',
        gradientClass: 'from-[#1a0e10] via-[#4a151b] to-[#121317]',
      },
    ],
  },
  {
    id: 'story-home',
    title: 'منسوجات ترک',
    icon: 'home',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست حوله ۳ تکه پنبه ارگانیک اژه',
        caption: 'الیاف بلند پنبه ترک با قدرت جذب بالا و لطافت ماندگار.',
        accentLabel: 'کالای مصرفی خانه',
        targetProductId: 'turkish-cotton-towel-set',
        gradientClass: 'from-[#141519] via-[#2b261e] to-[#121317]',
      },
    ],
  },
];
