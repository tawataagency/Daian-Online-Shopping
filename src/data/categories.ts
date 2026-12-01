export type CategoryId =
  | 'all'
  | 'apparel'
  | 'shoes'
  | 'accessories'
  | 'consumer';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای منتخب وارداتی از ترکیه و دبی در فروشگاه نمونه دبی ترکیش آنلاین',
  },
  {
    id: 'apparel',
    title: 'پوشاک وارداتی',
    shortTitle: 'پوشاک',
    description: 'ترنچ‌کت، پیراهن کتان و بافت‌های پاییزی و بهاره منتخب ترکیه',
  },
  {
    id: 'shoes',
    title: 'کفش و کتانی',
    shortTitle: 'کفش',
    description: 'کتانی‌های روزمره، اسنیکرز چرم و لوفرهای کلاسیک وارداتی',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های چرمی، عینک آفتابی، ساعت مچی و شال ابریشم',
  },
  {
    id: 'consumer',
    title: 'عطر و محصولات مصرفی',
    shortTitle: 'مصرفی',
    description: 'ادوپرفیوم‌های منتخب دبی و منسوجات پنبه‌ای مصرفی خانه',
  },
];
