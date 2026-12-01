import type { CategoryId } from './categories';

import trenchCoatImg from '../assets/images/product_turkish_trench_coat_1796141801961.jpg';
import sneakersImg from '../assets/images/product_imported_sneakers_1796141802100.jpg';
import handbagImg from '../assets/images/product_leather_handbag_1796141803254.jpg';
import perfumeOudImg from '../assets/images/product_dubai_perfume_oud_1796141802988.jpg';
import sunglassesImg from '../assets/images/product_polarized_sunglasses_1796141803268.jpg';
import linenShirtSvg from '../assets/images/product_linen_shirt.svg';
import classicLoaferSvg from '../assets/images/product_classic_loafer.svg';
import goldWatchSvg from '../assets/images/product_gold_wristwatch.svg';
import silkScarfSvg from '../assets/images/product_silk_scarf.svg';
import turkishTowelSvg from '../assets/images/product_turkish_towel_set.svg';
import knitPoloSvg from '../assets/images/product_knit_polo.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'turkish-trench-coat',
    title: 'بارانی ترنچ‌کت گاباردین وارداتی ترکیه مدل Bosporus',
    englishModel: 'Bosporus Gabardine Trench (Sample)',
    brandName: 'Istanbul Atelier',
    categoryId: 'apparel',
    categoryLabel: 'پوشاک وارداتی',
    image: trenchCoatImg,
    gallery: [trenchCoatImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'بارانی دو ردیف دکمه با پارچه کتان گاباردین تنفس‌پذیر، کمربند سگک‌دار و برش کلاسیک چهارفصل.',
    fullDescription:
      'این محصول نمونه برای نمایش انتخاب رنگ و سایز پوشاک وارداتی از ترکیه در فروشگاه دبی ترکیش آنلاین طراحی شده است. پارچه متراکم کتان گاباردین با آستر ساتن سبک، ایستایی مرتب روی شانه و مقاوم در برابر باد ملایم ارائه می‌دهد.',
    variants: [
      {
        id: 'trench-camel-m',
        label: 'شتري کلاسیک · سایز M',
        colorName: 'شتري کلاسیک',
        colorHex: '#b89468',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Size M (۳۸–۴۰)',
        price: 6850000,
        originalPrice: 7900000,
        stock: 7,
        image: trenchCoatImg,
      },
      {
        id: 'trench-camel-l',
        label: 'شتری کلاسیک · سایز L',
        colorName: 'شتری کلاسیک',
        colorHex: '#b89468',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Size L (۴۲–۴۴)',
        price: 6850000,
        originalPrice: 7900000,
        stock: 4,
        image: trenchCoatImg,
      },
      {
        id: 'trench-espresso-s',
        label: 'قهوه‌ای اسپرسو · سایز S',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4a3728',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Size S (۳۶)',
        price: 7100000,
        stock: 0,
        image: trenchCoatImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: '۷۸٪ کتان گاباردین + ۲۲٪ پلی‌استر مقاوم در برابر چروک' },
      { label: 'آستر داخلی', value: 'ویسکوز تنفس‌پذیر با دوخت تمیز' },
      { label: 'سبک برش', value: 'رگولار فیت همراه با کمربند قابل تنظیم' },
      { label: 'مبدأ نمونه', value: 'طراحی و دوخت پوشاک ترکیه' },
      { label: 'نحوه شستشو', value: 'خشکشویی یا شستشوی ملایم با آب سرد ۳۰ درجه' },
    ],
    faqs: [
      {
        question: 'فرم سایزبندی پوشاک وارداتی ترکیه در این مدل چگونه است؟',
        answer: 'قالب برش این مدل نمونه استاندارد اروپایی است؛ برای پوشیدن روی بافت ضخیم می‌توانید یک سایز بالاتر را انتخاب کنید.',
      },
      {
        question: 'آیا کمربند و بند مچ قابل جدا شدن هستند؟',
        answer: 'بله، کمربند اصلی و بندهای تنظیم سرآستین هر دو دارای سگک مجزا و قابل باز و بسته شدن هستند.',
      },
    ],
  },
  {
    id: 'dubai-leather-handbag',
    title: 'کیف دوشی و دستی چرم طبیعی وارداتی دبی مدل Almas',
    englishModel: 'Almas Grained Leather Bag (Sample)',
    brandName: 'Dubai Boutique',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: handbagImg,
    gallery: [handbagImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 2,
    shortDescription:
      'کیف دستی ساختارمند با بافت چرم سنگریزه‌ای، قفل فلزی طلایی مات و بند زنجیری جداشدنی.',
    fullDescription:
      'کیف نمونه Almas نماینده کالاهای لوکس چرمی منتخب از بازار دبی است. ساختار ایستاده، دو محفظه داخلی مجزا و یراق‌آلات برنجی با آبکاری مات، استفاده روزمره و مجلسی را هم‌زمان پوشش می‌دهد.',
    variants: [
      {
        id: 'bag-noir-std',
        label: 'مشکی مات · سایز استاندارد ۲۵ سانتی‌متر',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: 'Medium · 25 × 19 cm',
        price: 5450000,
        originalPrice: 6200000,
        stock: 9,
        image: handbagImg,
      },
      {
        id: 'bag-cognac-mini',
        label: 'قهوه‌ای کنیاکی · سایز مینی ۲۱ سانتی‌متر',
        colorName: 'قهوه‌ای کنیاکی',
        colorHex: '#7c4a2d',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: 'Mini · 21 × 16 cm',
        price: 4950000,
        stock: 5,
        image: handbagImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم دانه درشت با پوشش مقاوم در برابر خط‌وخش' },
      { label: 'نوع یراق‌آلات', value: 'قفل چرخشی فلزی به رنگ طلایی مات' },
      { label: 'نوع حمل', value: 'دسته بالایی + بند دوشی چرم و زنجیر قابل تنظیم' },
      { label: 'مبدأ نمونه', value: 'واردات منتخب دبی' },
    ],
    faqs: [
      {
        question: 'آیا بند زنجیری قابل جدا شدن از بدنه کیف است؟',
        answer: 'بله، بند دوشی دارای قلاب فلزی در دو طرف است و می‌توانید کیف را صرفاً به‌صورت دستی نیز استفاده کنید.',
      },
    ],
  },
  {
    id: 'imported-suede-sneakers',
    title: 'کتانی روزمره چرم و جیر وارداتی مدل Marina Walk',
    englishModel: 'Marina Walk Suede Sneaker (Sample)',
    brandName: 'Aegean Footwear',
    categoryId: 'shoes',
    categoryLabel: 'کفش و کتانی',
    image: sneakersImg,
    gallery: [sneakersImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کتانی سبک با رویه چرم عاجی و پنجه جیر شنی، زیره لاستیکی نرم و کفی طبی تنفس‌پذیر.',
    fullDescription:
      'مدل نمونه Marina Walk برای پیاده‌روی طولانی در شهر و ست‌شدن با استایل کژوال و اسمارت‌کژوال طراحی شده است. ترکیب رنگ خنثی و زیره انعطاف‌پذیر، راحتی پا را در طول روز حفظ می‌کند.',
    variants: [
      {
        id: 'snk-ivory-41',
        label: 'سفید عاجی / شنی · سایز ۴۱',
        colorName: 'سفید عاجی',
        colorHex: '#e5dfd3',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 41',
        price: 4380000,
        originalPrice: 4950000,
        stock: 8,
        image: sneakersImg,
      },
      {
        id: 'snk-ivory-42',
        label: 'سفید عاجی / شنی · سایز ۴۲',
        colorName: 'سفید عاجی',
        colorHex: '#e5dfd3',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 42',
        price: 4380000,
        originalPrice: 4950000,
        stock: 6,
        image: sneakersImg,
      },
      {
        id: 'snk-sand-43',
        label: 'بژ شنی · سایز ۴۳',
        colorName: 'بژ شنی',
        colorHex: '#c8b8a2',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 43',
        price: 4490000,
        stock: 3,
        image: sneakersImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم نرم مات و پنل جیر طبیعی در پنجه و پاشنه' },
      { label: 'جنس زیره', value: 'لاستیک طبیعی ضدلغزش با دوخت دور کامل' },
      { label: 'کفی داخلی', value: 'فوم حافظه‌دار قابل شستشو با پوشش کتان' },
      { label: 'کاربری', value: 'استفاده روزمره و پیاده‌روی شهری' },
    ],
    faqs: [
      {
        question: 'بخش جیر پنجه کفش را چگونه تمیز کنیم؟',
        answer: 'استفاده از برس نرم مخصوص جیر و اسپری محافظ رطوبت، بافت و رنگ طبیعی جیر را حفظ می‌کند.',
      },
    ],
  },
  {
    id: 'dubai-amber-perfume',
    title: 'ادوپرفیوم عنبر و چوب صندل دبی مدل Royal Ambré (۱۰۰ میل)',
    englishModel: 'Royal Ambré Eau de Parfum (Sample)',
    brandName: 'Emirates Scent',
    categoryId: 'consumer',
    categoryLabel: 'عطر و محصولات مصرفی',
    image: perfumeOudImg,
    gallery: [perfumeOudImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش دبی',
    bestSellerRank: 4,
    shortDescription:
      'عطر گرم و شرقی با نت‌های کهربا، زعفران و چوب صندل در شیشه کریستالی و درپوش فلزی.',
    fullDescription:
      'رایحه نمونه Royal Ambré الهام‌گرفته از عطرهای محبوب بوتیک‌های دبی است که تعادل دلنشینی میان گرمای عنبر، لطافت گل رز و ماندگاری چوب صندل ایجاد می‌کند.',
    variants: [
      {
        id: 'oud-100ml',
        label: 'نسخه ۱۰۰ میلی‌لیتر · EDP',
        colorName: 'طلایی کهربایی',
        colorHex: '#c68b2c',
        optionGroupLabel: 'حجم شیشه',
        optionValue: '100 ml · Eau de Parfum',
        price: 3950000,
        originalPrice: 4600000,
        stock: 15,
        image: perfumeOudImg,
      },
      {
        id: 'oud-50ml',
        label: 'نسخه ۵۰ میلی‌لیتر · سفری',
        colorName: 'طلایی روشن',
        colorHex: '#d9a84e',
        optionGroupLabel: 'حجم شیشه',
        optionValue: '50 ml · Travel Size',
        price: 2450000,
        stock: 9,
        image: perfumeOudImg,
      },
    ],
    specs: [
      { label: 'طبع و گروه بویایی (نمونه)', value: 'گرم و شیرین ملایم · شرقی چوبی' },
      { label: 'نت‌های آغازین', value: 'زعفران، ترنج و هل سبز' },
      { label: 'نت‌های میانی و پایه', value: 'رز دمشقی، عنبر طلایی و چوب صندل' },
      { label: 'غلظت', value: 'ادوپرفیوم (Eau de Parfum)' },
    ],
    faqs: [
      {
        question: 'این رایحه برای چه فصلی مناسب‌تر است؟',
        answer: 'به دلیل ترکیب کهربا و چوب، برای پاییز، زمستان و شب‌های خنک بسیار دلپذیر است.',
      },
    ],
  },
  {
    id: 'polarized-tortoise-sunglasses',
    title: 'عینک آفتابی استات لاک‌پشتی با لنز پلاریزه UV400',
    englishModel: 'Solis Tortoise UV400 (Sample)',
    brandName: 'Marmara Eyewear',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: sunglassesImg,
    gallery: [sunglassesImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'فریم استات دست‌تراش با پل بینی طلایی ظریف، لولاهای فلزی مقاوم و فیلتر کامل اشعه UV400.',
    fullDescription:
      'مدل نمونه Solis با طراحی کلاسیک گرد-مربع روی انواع فرم صورت به‌خوبی می‌نشیند و به لطف لنز قهوه‌ای پلاریزه، خیرگی نور آفتاب در رانندگی و فضای باز را کاهش می‌دهد.',
    variants: [
      {
        id: 'sun-tortoise-brown',
        label: 'لاک‌پشتی تیره / لنز قهوه‌ای',
        colorName: 'لاک‌پشتی تیره',
        colorHex: '#4f331e',
        optionGroupLabel: 'فریم و لنز',
        optionValue: '50mm · Polarized UV400',
        price: 2680000,
        originalPrice: 3150000,
        stock: 14,
        image: sunglassesImg,
      },
      {
        id: 'sun-onyx-smoke',
        label: 'مشکی پیانویی / لنز دودی',
        colorName: 'مشکی پیانویی',
        colorHex: '#18181b',
        optionGroupLabel: 'فریم و لنز',
        optionValue: '50mm · Polarized UV400',
        price: 2680000,
        stock: 10,
        image: sunglassesImg,
      },
    ],
    specs: [
      { label: 'جنس فریم (نمونه)', value: 'استات سلولز به همراه پل فلزی طلایی' },
      { label: 'استاندارد لنز', value: 'پلاریزه با محافظت UV400' },
      { label: 'عرض عدسی', value: '۵۰ میلی‌متر · پل ۲۱ میلی‌متر · دسته ۱۴۵ میلی‌متر' },
      { label: 'اقلام همراه', value: 'جعبه سخت محافظ و دستمال میکروفایبر' },
    ],
    faqs: [
      {
        question: 'آیا امکان تعویض عدسی به نمره‌دار وجود دارد؟',
        answer: 'بله، ساختار فریم استات این مدل نمونه برای نصب عدسی‌های طبی آفتابی مناسب است.',
      },
    ],
  },
  {
    id: 'turkish-linen-overshirt',
    title: 'پیراهن کتان تنفس‌پذیر وارداتی ترکیه مدل Izmir',
    englishModel: 'Izmir Pure Linen Shirt (Sample)',
    brandName: 'Istanbul Atelier',
    categoryId: 'apparel',
    categoryLabel: 'پوشاک وارداتی',
    image: linenShirtSvg,
    gallery: [linenShirtSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'پیراهن کتان خنک با بافت طبیعی، دکمه‌های صدفی طرح چوب و دوخت مرتب یقه کلاسیک.',
    fullDescription:
      'پیراهن نمونه Izmir گزینه‌ای ایده‌آل برای آب‌وهوای گرم و استایل لایه‌لایه بهاری است که با پارچه کتان-پنبه شسته‌شده لطافت بالایی روی پوست ایجاد می‌کند.',
    variants: [
      {
        id: 'linen-cream-m',
        label: 'کرم استخوانی · سایز M',
        colorName: 'کرم استخوانی',
        colorHex: '#e8e0cf',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Size M',
        price: 2350000,
        originalPrice: 2700000,
        stock: 12,
        image: linenShirtSvg,
      },
      {
        id: 'linen-sand-l',
        label: 'خاکی روشن · سایز L',
        colorName: 'خاکی روشن',
        colorHex: '#c7b89c',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Size L',
        price: 2350000,
        stock: 7,
        image: linenShirtSvg,
      },
    ],
    specs: [
      { label: 'ترکیب الیاف (نمونه)', value: '۶۵٪ لینن طبیعی + ۳۵٪ پنبه شسته‌شده' },
      { label: 'برش', value: 'ریلکس فیت با یقه کلاسیک' },
      { label: 'مناسب فصل', value: 'بهار و تابستان' },
    ],
    faqs: [],
  },
  {
    id: 'classic-suede-loafer',
    title: 'کفش لوفر جیر کلاسیک وارداتی مدل Velvet Step',
    englishModel: 'Velvet Step Suede Loafer (Sample)',
    brandName: 'Aegean Footwear',
    categoryId: 'shoes',
    categoryLabel: 'کفش و کتانی',
    image: classicLoaferSvg,
    gallery: [classicLoaferSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'کفش پنی‌لوفر جیر با سگک فلزی ظریف طلایی، دوخت تمیز و زیره چرم-لاستیک منعطف.',
    fullDescription:
      'لوفر نمونه Velvet Step برای مهمانی‌ها و پوشش نیمه‌رسمی طراحی شده و با کفی نرم چرمی راحتی طولانی‌مدت فراهم می‌کند.',
    variants: [
      {
        id: 'loafer-brown-41',
        label: 'قهوه‌ای فندقی · سایز ۴۱',
        colorName: 'قهوه‌ای فندقی',
        colorHex: '#6e4427',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 41',
        price: 4950000,
        stock: 6,
        image: classicLoaferSvg,
      },
      {
        id: 'loafer-brown-42',
        label: 'قهوه‌ای فندقی · سایز ۴۲',
        colorName: 'قهوه‌ای فندقی',
        colorHex: '#6e4427',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 42',
        price: 4950000,
        stock: 5,
        image: classicLoaferSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'جیر طبیعی نرم با یراق فلزی طلایی' },
      { label: 'آستر داخلی', value: 'چرم تنفس‌پذیر' },
      { label: 'زیره', value: 'ترکیب چرم فشرده و پاشنه ضدسایش' },
    ],
    faqs: [],
  },
  {
    id: 'gold-tone-wristwatch',
    title: 'ساعت مچی کلاسیک قاب طلایی و بند چرم مدل Horizon',
    englishModel: 'Horizon Classic Watch (Sample)',
    brandName: 'Dubai Horology',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: goldWatchSvg,
    gallery: [goldWatchSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ساعت عقربه‌ای مینیمال با صفحه مشکی، اندیس‌های طلایی و بند چرمی دوخته‌شده.',
    fullDescription:
      'ساعت نمونه Horizon با قطر قاب ۴۰ میلی‌متر و ضخامت باریک، به‌راحتی زیر سرآستین پیراهن و کت قرار می‌گیرد و جلوه‌ای کلاسیک به استایل روزمره می‌بخشد.',
    variants: [
      {
        id: 'watch-gold-black',
        label: 'قاب طلایی / صفحه مشکی',
        colorName: 'طلایی و مشکی',
        colorHex: '#b98427',
        optionGroupLabel: 'مشخصات قاب',
        optionValue: '40mm · Leather Strap',
        price: 5800000,
        originalPrice: 6450000,
        stock: 8,
        image: goldWatchSvg,
      },
    ],
    specs: [
      { label: 'قطر صفحه (نمونه)', value: '۴۰ میلی‌متر با ضخامت ۸.۵ میلی‌متر' },
      { label: 'موتور', value: 'کوارتز دقیق ژاپنی (نمونه)' },
      { label: 'مقاومت در برابر آب', value: '۳ATM مناسب شستشوی روزمره دست' },
    ],
    faqs: [],
  },
  {
    id: 'turkish-silk-scarf',
    title: 'شال و اسکارف ابریشم طرح کلاسیک استانبول (۹۰×۹۰)',
    englishModel: 'Bosphorus Silk Scarf (Sample)',
    brandName: 'Istanbul Silk',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: silkScarfSvg,
    gallery: [silkScarfSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'اسکارف ابریشمی با چاپ دو‌رو در طیف زرشکی و طلایی و حاشیه دست‌دوز ظریف.',
    fullDescription:
      'شال نمونه Bosphorus با لطافت ابریشم طبیعی و رنگ‌بندی غنی زرشکی و طلایی، تکمیل‌کننده استایل با بارانی، مانتو یا کیف دستی است.',
    variants: [
      {
        id: 'scarf-crimson-gold',
        label: 'زرشکی طلایی · ۹۰×۹۰ سانتی‌متر',
        colorName: 'زرشکی طلایی',
        colorHex: '#8b1e24',
        optionGroupLabel: 'ابعاد',
        optionValue: '90 × 90 cm · Pure Silk',
        price: 1850000,
        stock: 16,
        image: silkScarfSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ابریشم توییل با لطافت بالا' },
      { label: 'ابعاد', value: '۹۰ در ۹۰ سانتی‌متر' },
      { label: 'لبه دوزی', value: 'لوله‌دوزی ظریف حاشیه' },
    ],
    faqs: [],
  },
  {
    id: 'turkish-cotton-towel-set',
    title: 'ست حوله سه تکه پنبه ارگانیک اژه وارداتی ترکیه',
    englishModel: 'Aegean Cotton Bath Set (Sample)',
    brandName: 'Denizli Home',
    categoryId: 'consumer',
    categoryLabel: 'عطر و محصولات مصرفی',
    image: turkishTowelSvg,
    gallery: [turkishTowelSvg],
    hasVariants: false,
    shortDescription:
      'بسته سه‌تایی حوله حمام، دست و صورت با الیاف بلند پنبه ترک و جذب رطوبت سریع.',
    fullDescription:
      'ست حوله نمونه Denizli Home از کالاهای مصرفی پرطرفدار وارداتی ترکیه است که با تراکم ۵۵۰ گرم بر مترمربع، نرمی خود را پس از شستشوهای متعدد حفظ می‌کند.',
    variants: [
      {
        id: 'towel-ivory-3pc',
        label: 'ست ۳ تکه · عاجی و کرم',
        colorName: 'عاجی و کرم',
        colorHex: '#e5ddd0',
        optionGroupLabel: 'تعداد اقلام',
        optionValue: '3 Pieces (حمام + دست + صورت)',
        price: 2790000,
        originalPrice: 3200000,
        stock: 11,
        image: turkishTowelSvg,
      },
    ],
    specs: [
      { label: 'جنس الیاف (نمونه)', value: '۱۰۰٪ پنبه شانه شده اژه' },
      { label: 'گرماژ پارچه', value: '۵۵۰ گرم بر مترمربع' },
      { label: 'اقلام بسته', value: 'حوله حمام (۷۰×۱۴۰) + حوله دست (۵۰×۹۰) + حوله صورت (۳۰×۵۰)' },
    ],
    faqs: [],
  },
  {
    id: 'turkish-knit-polo',
    title: 'پولوشرت بافت ریز وارداتی ترکیه مدل Ankara',
    englishModel: 'Ankara Fine Knit Polo (Sample)',
    brandName: 'Istanbul Atelier',
    categoryId: 'apparel',
    categoryLabel: 'پوشاک وارداتی',
    image: knitPoloSvg,
    gallery: [knitPoloSvg],
    hasVariants: true,
    shortDescription:
      'پولوشرت بافت ظریف از نخ پنبه‌ای شانه‌شده، یقه انگلیسی و دکمه‌های طلایی مات.',
    fullDescription:
      'مدل نمونه Ankara بافت سبک و تنفس‌پذیری دارد که هم به‌تنهایی و هم زیر کت و ترنچ‌کت جلوه مرتبی می‌سازد.',
    variants: [
      {
        id: 'polo-emerald-m',
        label: 'سبز یشمی تیره · سایز M',
        colorName: 'سبز یشمی',
        colorHex: '#1e3a34',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Size M',
        price: 2150000,
        stock: 10,
        image: knitPoloSvg,
      },
      {
        id: 'polo-emerald-l',
        label: 'سبز یشمی تیره · سایز L',
        colorName: 'سبز یشمی',
        colorHex: '#1e3a34',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'Size L',
        price: 2150000,
        stock: 6,
        image: knitPoloSvg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: '۱۰۰٪ نخ پنبه مرسریزه ترک' },
      { label: 'فرم تن‌خور', value: 'اسلیم نرمال با کشباف نرم کمر و آستین' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
