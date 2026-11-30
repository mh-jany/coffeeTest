  export const formatPriceToman = (amount) => {
  return `${new Intl.NumberFormat('fa-IR').format(amount)} تومان`
}

export const COFFEE_SLIDES = [
  {
    id: 'craft-hero',
    isHero: true,
    badge: 'رُستری تخصصی بُن',
    title: 'قهوه خودت رو بساز!',
    subtitle:
      'از انتخاب دانه و درجه رُست تا نوع آسیاب؛ قهوه‌ای دقیقاً متناسب با ذائقه و لحظه‌های خودت.',
    image: '${import.meta.env.BASE_URL}/images/hero-beans.jpg',
    imagePosition: 'object-center',
    accentColor: '#C89B6E',
    ctaLabel: 'شروع ساخت قهوه',
    ctaAction: 'builder',
    specs: ['تازه‌رُست روزانه', 'ارسال سریع', 'تضمین کیفیت دانه'],
  },
  {
    id: 'espresso-classic',
    isHero: false,
    badge: 'لاین ۰۱ • اسپرسو کلاسیک',
    title: 'اسپرسو رُست مدیوم-دارک',
    subtitle:
      'کرمای غلیظ و مخملی با نت‌های شکلات تلخ، فندق برشته و کارامل سوخته؛ مناسب دستگاه اسپرسو و موکاپات.',
    image: '${import.meta.env.BASE_URL}/images/espresso-line.jpg',
    imagePosition: 'object-center',
    gradientOverlay:
      'radial-gradient(circle at 30% 25%, rgba(200, 130, 62, 0.28), transparent 60%)',
    accentColor: '#D4A373',
    price: 480000,
    unit: '۲۵۰ گرم',
    ctaLabel: 'افزودن به سبد خرید',
    ctaAction: 'add',
    specs: ['۸۰٪ عربیکا • ۲۰٪ روبوستا', 'رُست مدیوم-دارک', 'بادی سنگین'],
  },
  {
    id: 'single-origin',
    isHero: false,
    badge: 'لاین ۰۲ • دمی و تک‌خاستگاه',
    title: 'اتیوپی یرگاچف — V60',
    subtitle:
      'عطر ظریف گل‌های یاس، ترنج و عسل وحشی با اسیدیته متعادل؛ ایده‌آل برای دم‌آوری دستی و کمکس.',
    image: null,
    bgStyle:
      'radial-gradient(circle at 70% 22%, #6E3B23 0%, #321A10 48%, #140D09 100%)',
    accentColor: '#E09F67',
    price: 590000,
    unit: '۲۵۰ گرم',
    ctaLabel: 'افزودن به سبد خرید',
    ctaAction: 'add',
    specs: ['۱۰۰٪ عربیکا', 'رُست لایت', 'ارتفاع ۲۰۰۰ متر'],
  },
  {
    id: 'cold-brew',
    isHero: false,
    badge: 'لاین ۰۳ • کُلد برو و آیسد',
    title: 'کُلد برو ۱۸ ساعته',
    subtitle:
      'عصاره‌گیری سرد و آهسته برای طعمی فوق‌العاده نرم، کم‌اسیدیته و کاراملی؛ آماده سرو با یخ.',
    image: '${import.meta.env.BASE_URL}/images/coldbrew-line.jpg',
    imagePosition: 'object-center',
    accentColor: '#C89B6E',
    price: 360000,
    unit: '۵۰۰ میلی‌لیتر',
    ctaLabel: 'افزودن به سبد خرید',
    ctaAction: 'add',
    specs: ['عصاره‌گیری سرد', 'کافئین متعادل', 'بدون شکر افزوده'],
  },
  {
    id: 'custom-blend',
    isHero: false,
    badge: 'لاین ۰۴ • میکس اختصاصی',
    title: 'ترکیب شخصی‌سازی‌شده تو',
    subtitle:
      'نسبت عربیکا و روبوستا، میزان تلخی و درجه آسیاب رو خودت انتخاب کن تا همون‌طور که دوست داری رُست بشه.',
    image: null,
    bgStyle:
      'radial-gradient(circle at 30% 25%, #4A2C1D 0%, #24150E 52%, #120B08 100%)',
    accentColor: '#DDB892',
    price: 450000,
    pricePrefix: 'شروع از',
    unit: '۲۵۰ گرم',
    ctaLabel: 'طراحی ترکیب اختصاصی',
    ctaAction: 'builder',
    specs: ['ترکیب دلخواه', '۴ نوع آسیاب', 'بسته‌بندی وکیوم سوپاپ‌دار'],
  },
]
