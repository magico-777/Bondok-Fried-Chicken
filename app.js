/**
 * ============================================================
 * BONDOK FRIED CHICKEN — MAIN APPLICATION
 * Vanilla JS | Cart | Branch Selection | Checkout
 * Laravel-ready: all form fields use name attributes
 * ============================================================
 */

'use strict';

/* ============================================================
   MENU DATA
   (In Laravel: this data is injected via Blade / API endpoint)
   ============================================================ */
const MENU_DATA = [

  // ── SPECIAL NEW ITEMS (from menu images) ──────────────────
  {
    id: 1, category: 'special',
    name: 'تشيكن شيدر هالوبينو',
    nameEn: 'Chicken Jalapeno',
    desc: 'شريحة تشيكن فيليه سبايسي + مايونيز سوس + لحس + طماطم + شريحة جبنة أمريكي + شريحة تركي + قطعة أصابع شيدر هالوبينو',
    price: 190, comboPrice: 270,
    badge: 'new', emoji: '🌶️🍗'
  },
  {
    id: 2, category: 'special',
    name: 'تشيكن موتزاريلا',
    nameEn: 'Chicken Mozzarella',
    desc: 'شريحة تشيكن فيليه عادي + مايونيز سوس + لحس + شريحة جبنة أمريكي + شريحة تركي + قطعة أصابع موتزاريلا',
    price: 190, comboPrice: 270,
    badge: 'new', emoji: '🧀🍗'
  },
  {
    id: 3, category: 'special',
    name: 'تشيكن مشروم',
    nameEn: 'Chicken Mushroom',
    desc: 'شريحة تشيكن فيليه عادي + مايونيز سوس + ماشروم 20 + شريحة جبنة أمريكي',
    price: 175, comboPrice: 255,
    badge: 'new', emoji: '🍄🍗'
  },
  {
    id: 4, category: 'special',
    name: 'تشيكن مشروم هالوبينو',
    nameEn: 'Chicken Mushroom Jalapeno',
    desc: 'شريحة تشيكن فيليه عادي + مايونيز سوس + ماشروم + شريحة جبنة أمريكي + فلفل هالوبينو',
    price: 175, comboPrice: 255,
    badge: 'new', emoji: '🌶️🍄'
  },
  {
    id: 5, category: 'special',
    name: 'بيف روز بيف',
    nameEn: 'Beef Roast Beef',
    desc: 'قطعة بيف برجر وزن 170جم + مايونيز سوس + لحس + طماطم + خيار مخلل + شريحة جبنة أمريكي + شريحة روست بيف',
    price: 190, comboPrice: 270,
    badge: 'new', emoji: '🥩🍔'
  },
  {
    id: 6, category: 'special',
    name: 'سويت شيلي برجر',
    nameEn: 'Sweet Chili Burger',
    desc: 'قطعة بيف برجر وزن 170جم + سويت شيلي سوس + مايونيز سوس + لحس + طماطم + خيار مخلل + شريحة جبنة أمريكي',
    price: 180, comboPrice: 260,
    badge: 'new', emoji: '🌶️🍔'
  },
  {
    id: 7, category: 'special',
    name: 'تشيكن شيلي فاير',
    nameEn: 'Chicken Chili Fire',
    desc: 'شريحة تشيكن فيليه سبايسي + مايونيز سوس + لحس + طماطم + شريحة جبنة أمريكي + شريحة تركي + قطعة أصابع شيدر + سويت شيلي سوس',
    price: 180, comboPrice: 260,
    badge: 'new', emoji: '🔥🍗'
  },

  // ── CHICKEN SANDWICHES ────────────────────────────────────
  {
    id: 10, category: 'sandwiches',
    name: 'تشيكن فيليه',
    nameEn: 'Chicken Fillet',
    desc: 'شريحة تشيكن فيليه كرسبي + شريحة جبنة + لحس + مايونيز',
    price: 155, comboPrice: 235,
    badge: null, emoji: '🍗'
  },
  {
    id: 11, category: 'sandwiches',
    name: 'تشيكن فيليه سبايسي',
    nameEn: 'Chicken Fillet Spicy',
    desc: 'شريحة تشيكن فيليه كرسبي حارة + شريحة جبنة + طماطم + لحس + مايونيز',
    price: 155, comboPrice: 235,
    badge: 'hot', emoji: '🌶️🍗'
  },
  {
    id: 12, category: 'sandwiches',
    name: 'تشيكن فيليه اكسترا سبايسي',
    nameEn: 'Chicken Fillet Extra Spicy',
    desc: 'شريحة تشيكن فيليه كرسبي اكسترا حار + شريحة جبنة + طماطم + لحس + مايونيز + فلفل هالوبينو',
    price: 155, comboPrice: 235,
    badge: 'hot', emoji: '🔥🍗'
  },
  {
    id: 13, category: 'sandwiches',
    name: 'دبل تشيكن فيليه',
    nameEn: 'Double Chicken Fillet',
    desc: '2 شريحة تشيكن فيليه كرسبي + 2 شريحة جبنة + لحس + مايونيز',
    price: 245, comboPrice: 325,
    badge: null, emoji: '🍗🍗'
  },
  {
    id: 14, category: 'sandwiches',
    name: 'تريبل تشيكن فيليه',
    nameEn: 'Triple Chicken Fillet',
    desc: '3 شريحة تشيكن فيليه كرسبي + 3 شريحة جبنة + لحس + مايونيز',
    price: 310, comboPrice: 390,
    badge: null, emoji: '🏆🍗'
  },
  {
    id: 15, category: 'sandwiches',
    name: 'جريلد تشيكن',
    nameEn: 'Grilled Chicken',
    desc: 'شريحة فيليه مشوي + شريحة جبنة + ببر سوس + لحس + طماطم',
    price: 155, comboPrice: 235,
    badge: null, emoji: '🔥🍗'
  },
  {
    id: 16, category: 'sandwiches',
    name: 'تركي تشيكن',
    nameEn: 'Turkey Chicken',
    desc: 'شريحة تشيكن فيليه كرسبي + شريحة جبنة + شريحة تركي مدخن + لحس + مايونيز',
    price: 165, comboPrice: 245,
    badge: null, emoji: '🦃🍗'
  },
  {
    id: 17, category: 'sandwiches',
    name: 'تركي تشيكن سبايسي',
    nameEn: 'Turkey Chicken Spicy',
    desc: 'شريحة تشيكن فيليه كرسبي حارة + شريحة جبنة + شريحة تركي مدخن + لحس + مايونيز',
    price: 165, comboPrice: 245,
    badge: 'hot', emoji: '🌶️🦃'
  },

  // ── BURGERS ───────────────────────────────────────────────
  {
    id: 20, category: 'burgers',
    name: 'تكساس برجر',
    nameEn: 'Texas Burger',
    desc: 'قطعة برجر 170جم + تكساس سوس + شريحة جبنة + لحس + طماطم + خيار مخلل',
    price: 175, comboPrice: 255,
    badge: 'new', emoji: '🤠🍔'
  },
  {
    id: 21, category: 'burgers',
    name: 'دبل تكساس برجر',
    nameEn: 'Double Texas Burger',
    desc: '2 قطعة برجر 170جم + 2 شريحة جبنة + تكساس سوس + لحس + طماطم + خيار مخلل',
    price: 280, comboPrice: 360,
    badge: 'new', emoji: '🤠🍔🍔'
  },
  {
    id: 22, category: 'burgers',
    name: 'تريبل تكساس برجر',
    nameEn: 'Triple Texas Burger',
    desc: '3 قطعة برجر + 3 شريحة جبنة + تكساس سوس + لحس + طماطم + خيار مخلل',
    price: 385, comboPrice: 465,
    badge: 'new', emoji: '👑🍔'
  },
  {
    id: 23, category: 'burgers',
    name: 'ويسترن باريكيو برجر',
    nameEn: 'Western BBQ Burger',
    desc: 'قطعة برجر 170جم + شريحة جبنة + باريكيو سوس + 3 حلقات بصل',
    price: 175, comboPrice: 255,
    badge: null, emoji: '🍖🍔'
  },
  {
    id: 24, category: 'burgers',
    name: 'بيف برجر',
    nameEn: 'Beef Burger',
    desc: 'قطعة برجر 170جم + شريحة جبنة + مايونيز + كاتشب + لحس + طماطم + خيار مخلل',
    price: 175, comboPrice: 255,
    badge: null, emoji: '🍔'
  },
  {
    id: 25, category: 'burgers',
    name: 'دبل بيف برجر',
    nameEn: 'Double Beef Burger',
    desc: '2 قطعة برجر 170جم + 2 شريحة جبنة + مايونيز + لحس + طماطم + خيار مخلل',
    price: 280, comboPrice: 360,
    badge: null, emoji: '🍔🍔'
  },
  {
    id: 26, category: 'burgers',
    name: 'مشروم بيف برجر',
    nameEn: 'Mushroom Beef Burger',
    desc: 'قطعة برجر 170جم + 2 شريحة جبنة + مشروم سوس + مايونيز',
    price: 175, comboPrice: 225,
    badge: null, emoji: '🍄🍔'
  },
  {
    id: 27, category: 'burgers',
    name: 'فايف ستار برجر',
    nameEn: 'Five Star Burger',
    desc: 'قطعة برجر من اللحم البقري الصافي 225 جرام',
    price: 215, comboPrice: 295,
    badge: null, emoji: '⭐🍔'
  },

  // ── ROLLS ─────────────────────────────────────────────────
  {
    id: 30, category: 'rolls',
    name: 'رول تشيكن فيليه',
    nameEn: 'Chicken Fillet Roll',
    desc: 'رول عادي',
    price: 155, comboPrice: 235,
    badge: null, emoji: '🌯'
  },
  {
    id: 31, category: 'rolls',
    name: 'رول تشيكن سبايسي',
    nameEn: 'Chicken Fillet Spicy Roll',
    desc: 'رول سبايسي',
    price: 155, comboPrice: 235,
    badge: 'hot', emoji: '🌶️🌯'
  },
  {
    id: 32, category: 'rolls',
    name: 'رول جريلد تشيكن',
    nameEn: 'Grilled Chicken Roll',
    desc: 'رول جريلد تشيكن',
    price: 155, comboPrice: 235,
    badge: null, emoji: '🔥🌯'
  },
  {
    id: 33, category: 'rolls',
    name: 'رول جمبري',
    nameEn: 'Shrimp Roll',
    desc: 'رول جمبري مقرمش',
    price: 190, comboPrice: 270,
    badge: null, emoji: '🦐🌯'
  },
  {
    id: 34, category: 'rolls',
    name: 'رول برجر',
    nameEn: 'Burger Roll',
    desc: 'رول برجر لحم بقري',
    price: 175, comboPrice: 255,
    badge: null, emoji: '🍔🌯'
  },
  {
    id: 35, category: 'rolls',
    name: 'رول بطاطس',
    nameEn: 'French Fries Roll',
    desc: 'رول بطاطس مايونيز / رول بطاطس كاتشب / رول بطاطس ثوميه / رول بطاطس ميكس',
    price: 60, comboPrice: null,
    badge: null, emoji: '🍟🌯'
  },
  {
    id: 36, category: 'rolls',
    name: 'جمبري مودرن',
    nameEn: 'Modern Shrimp',
    desc: 'فرايد شرمب المقرمش',
    price: 190, comboPrice: 270,
    badge: null, emoji: '🦐🍔'
  },

  // ── CHICKEN MEALS ─────────────────────────────────────────
  {
    id: 40, category: 'chicken-meals',
    name: 'وجبة بايت',
    nameEn: 'Bite Meal',
    desc: 'وجبة 2 قطعة + بطاطس + 2 كيزر + كاتشب',
    price: 165, comboPrice: null,
    badge: null, emoji: '🍗'
  },
  {
    id: 41, category: 'chicken-meals',
    name: 'وجبة كلاسيك',
    nameEn: 'Classic Meal',
    desc: 'وجبة 3 قطع + بطاطس + 2 كيزر + كاتشب',
    price: 255, comboPrice: null,
    badge: null, emoji: '🍗🍗'
  },
  {
    id: 42, category: 'chicken-meals',
    name: 'الوجبة الذهبية',
    nameEn: 'Golden Meal',
    desc: 'وجبة 4 قطع + بطاطس + 4 كيزر + كاتشب + كول سلو',
    price: 330, comboPrice: null,
    badge: null, emoji: '⭐🍗'
  },
  {
    id: 43, category: 'chicken-meals',
    name: 'وجبة ميجا',
    nameEn: 'Mega Meal',
    desc: 'وجبة 6 قطع + 2 بطاطس وسط + 1 كلوسلو + 6 كيزر + كاتشب',
    price: 500, comboPrice: null,
    badge: null, emoji: '🔥🍗'
  },
  {
    id: 44, category: 'chicken-meals',
    name: 'وجبة بندق',
    nameEn: 'Bondok Meal',
    desc: 'وجبة 8 قطع + بطاطس عالي + 2 كلوسلو + 6 كيزر + كاتشب',
    price: 660, comboPrice: null,
    badge: null, emoji: '🏆🍗'
  },

  // ── FAMILY MEALS ──────────────────────────────────────────
  {
    id: 50, category: 'family',
    name: 'وجبة عائلية 12 قطعة',
    nameEn: 'Family 12 Pieces',
    desc: 'بطاطس عالي + 10 كيزر + كاتشب + 2 كول سلو + لتر بيبسي',
    price: 950, comboPrice: null,
    badge: 'family', emoji: '👨‍👩‍👧‍👦🍗'
  },
  {
    id: 51, category: 'family',
    name: 'وجبة عائلية 16 قطعة',
    nameEn: 'Family 16 Pieces',
    desc: 'بطاطس عالي + 12 كيزر + كاتشب + 2 كول سلو + لتر بيبسي',
    price: 1225, comboPrice: null,
    badge: 'family', emoji: '👨‍👩‍👧‍👦🍗🍗'
  },
  {
    id: 52, category: 'family',
    name: 'وجبة عائلية 20 قطعة',
    nameEn: 'Family 20 Pieces',
    desc: '2 بطاطس عالي + 14 كيزر + كاتشب + 3 كول سلو + 2 لتر بيبسي',
    price: 1455, comboPrice: null,
    badge: 'family', emoji: '🎊🍗'
  },

  // ── TENDERS ───────────────────────────────────────────────
  {
    id: 60, category: 'tenders',
    name: 'وجبة تندر 4 قطع',
    nameEn: 'Tenders 4 Piece',
    desc: 'بطاطس + كاتشب + 2 كيزر + باريكيو',
    price: 225, comboPrice: null,
    badge: null, emoji: '🍗✨'
  },
  {
    id: 61, category: 'tenders',
    name: 'وجبة تندر 6 قطع',
    nameEn: 'Tenders 6 Piece',
    desc: 'بطاطس وسط + كاتشب + 4 كيزر + كول سلو + باريكيو',
    price: 315, comboPrice: null,
    badge: null, emoji: '🍗🍗✨'
  },
  {
    id: 62, category: 'tenders',
    name: 'وجبة تندر 12 قطعة',
    nameEn: 'Tenders 12 Piece',
    desc: 'بطاطس عالي + كاتشب + 6 كيزر + كول سلو + 2 باريكيو + لتر بيبسي',
    price: 655, comboPrice: null,
    badge: null, emoji: '🏆✨'
  },

  // ── KIDS MEALS ────────────────────────────────────────────
  {
    id: 70, category: 'kids',
    name: 'وجبة ناجتس',
    nameEn: 'Chicken Nuggets Meal',
    desc: '6 قطع ناجتس + بطاطس + كيزر + عصير + لعبة',
    price: 185, comboPrice: null,
    badge: null, emoji: '🧒🍗'
  },
  {
    id: 71, category: 'kids',
    name: 'وجبة فرايد تشيكن',
    nameEn: 'Fried Chicken Meal',
    desc: 'قطعة دبوس تشيكن + بطاطس + كيزر + عصير + لعبة',
    price: 130, comboPrice: null,
    badge: null, emoji: '🧒🍗'
  },
  {
    id: 72, category: 'kids',
    name: 'وجبة بيف برجر',
    nameEn: 'Kids Beef Burger Meal',
    desc: 'ساندوتش برجر + بطاطس + عصير + لعبة',
    price: 180, comboPrice: null,
    badge: null, emoji: '🧒🍔'
  },
  {
    id: 73, category: 'kids',
    name: 'وجبة فيليه',
    nameEn: 'Kids Chicken Fillet Meal',
    desc: 'ساندوتش فيليه + بطاطس + عصير + لعبة',
    price: 160, comboPrice: null,
    badge: null, emoji: '🧒🥪'
  },

  // ── RICE ─────────────────────────────────────────────────
  {
    id: 80, category: 'rice',
    name: 'أرز بسمتي سادة',
    nameEn: 'Plain Rizo',
    desc: 'أرز بسمتي سادة',
    price: 45, comboPrice: null,
    badge: null, emoji: '🍚'
  },
  {
    id: 81, category: 'rice',
    name: 'أرز بسمتي بالجمبري',
    nameEn: 'Shrimp Rizo',
    desc: 'أرز بسمتي مع جمبري',
    price: 175, comboPrice: null,
    badge: null, emoji: '🦐🍚'
  },
  {
    id: 82, category: 'rice',
    name: 'أرز بسمتي بقطع الدجاج',
    nameEn: 'Chicken Rizo',
    desc: 'أرز بسمتي مع قطع الدجاج',
    price: 125, comboPrice: null,
    badge: null, emoji: '🍗🍚'
  },
  {
    id: 83, category: 'rice',
    name: 'أرز بالدجاج المشوي',
    nameEn: 'Grilled Chicken Rizo',
    desc: 'أرز بسمتي مع قطع الدجاج المشوي',
    price: 140, comboPrice: null,
    badge: null, emoji: '🔥🍚'
  },

  // ── SIDE ITEMS ────────────────────────────────────────────
  {
    id: 90, category: 'sides',
    name: 'تشيز فرايز',
    nameEn: 'Cheesy Fries',
    desc: 'بطاطس مع شيدر تشيز',
    price: 90, comboPrice: null,
    badge: 'new', emoji: '🍟🧀'
  },
  {
    id: 91, category: 'sides',
    name: '4 أصابع جبنة موتزاريلا',
    nameEn: 'Mozzarella Sticks',
    desc: '4 أصابع جبنة موتزاريلا مقرمشة',
    price: 70, comboPrice: null,
    badge: 'new', emoji: '🧀'
  },
  {
    id: 92, category: 'sides',
    name: 'حلقات بصل',
    nameEn: 'Onion Rings',
    desc: 'حلقات بصل مقرمشة',
    price: 60, comboPrice: null,
    badge: 'new', emoji: '🧅'
  },
  {
    id: 93, category: 'sides',
    name: 'شيدر هالبينو',
    nameEn: 'Jalapeno Cheddar',
    desc: 'أصابع شيدر هالوبينو',
    price: 70, comboPrice: null,
    badge: 'new', emoji: '🌶️🧀'
  },
  {
    id: 94, category: 'sides',
    name: 'كول سلو',
    nameEn: 'Coleslaw',
    desc: 'سلطة كول سلو طازجة',
    price: 35, comboPrice: null,
    badge: null, emoji: '🥗'
  },
  {
    id: 95, category: 'sides',
    name: 'فرنش فرايز',
    nameEn: 'French Fries M',
    desc: 'بطاطس مقلية مقرمشة',
    price: 50, comboPrice: null,
    badge: null, emoji: '🍟'
  },
  {
    id: 96, category: 'sides',
    name: 'بيبسي كان',
    nameEn: 'Pepsi Can',
    desc: 'بيبسي علبة 330مل',
    price: 30, comboPrice: null,
    badge: null, emoji: '🥤'
  },
  {
    id: 97, category: 'sides',
    name: 'فلفل هالوبينو',
    nameEn: 'Jalapeno Pepper',
    desc: 'فلفل هالوبينو مخلل',
    price: 5, comboPrice: null,
    badge: null, emoji: '🌶️'
  },
  {
    id: 98, category: 'sides',
    name: 'شيدر تشيز صوص',
    nameEn: 'Cheddar Cheese Sauce',
    desc: 'صوص شيدر',
    price: 30, comboPrice: null,
    badge: null, emoji: '🧀'
  },
  {
    id: 99, category: 'sides',
    name: 'صوص اختيارك',
    nameEn: 'Dipping Sauce',
    desc: 'ثوميه / كاتشب / باربيكيو / مايونيز',
    price: 15, comboPrice: null,
    badge: null, emoji: '🫙'
  },
];

/* ============================================================
   CATEGORIES CONFIG
   ============================================================ */
const CATEGORIES = [
  { id: 'all',           label: 'الكل',           icon: '🍽️' },
  { id: 'special',       label: 'وجبات جديدة',     icon: '🔥' },
  { id: 'sandwiches',    label: 'ساندوتشات تشيكن', icon: '🍗' },
  { id: 'burgers',       label: 'برجر',            icon: '🍔' },
  { id: 'rolls',         label: 'رولات',           icon: '🌯' },
  { id: 'chicken-meals', label: 'وجبات فردية',     icon: '🍽️' },
  { id: 'family',        label: 'وجبات عائلية',    icon: '👨‍👩‍👧‍👦' },
  { id: 'tenders',       label: 'تندر',            icon: '✨' },
  { id: 'kids',          label: 'كيدز ميلز',       icon: '🧒' },
  { id: 'rice',          label: 'ريزو بندق',       icon: '🍚' },
  { id: 'sides',         label: 'إضافات',          icon: '🍟' },
];

/* ============================================================
   BRANCHES
   ============================================================ */
const BRANCHES = [
  { id: 1, name: 'حدائق الأهرام 1',       icon: '🏛️' },
  { id: 2, name: 'حدائق أكتوبر',          icon: '🌙' },
  { id: 3, name: 'الهرم',                  icon: '🔺' },
  { id: 4, name: 'حدائق المعادى',          icon: '🌿' },
  { id: 5, name: 'زهراء المعادي',          icon: '🌸' },
  { id: 6, name: 'العبور',                 icon: '🌉' },
  { id: 7, name: 'الشيخ زايد',            icon: '🏙️' },
  { id: 8, name: 'الرحاب',                 icon: '🌳' },
  { id: 9, name: 'التجمع الخامس',          icon: '🏢' },
  { id: 10, name: 'حدائق الاهرام 2 شيل آوت', icon: '🎪' },
  { id: 11, name: 'ميدان ألف مسكن',       icon: '🏠' },
];

/* ============================================================
   APPLICATION STATE
   ============================================================ */
const STATE = {
  cart: [],            // Array of { item, qty }
  selectedBranch: null,
  activeCategory: 'all',
};

/* ============================================================
   DOM REFERENCES
   ============================================================ */
const DOM = {
  topNav:              document.getElementById('topNav'),
  navToggle:           document.getElementById('navToggle'),
  navLinks:            document.getElementById('navLinks'),
  cartBtn:             document.getElementById('cartBtn'),
  cartBadge:           document.getElementById('cartBadge'),
  cartOverlay:         document.getElementById('cartOverlay'),
  cartDrawer:          document.getElementById('cartDrawer'),
  cartClose:           document.getElementById('cartClose'),
  cartItems:           document.getElementById('cartItems'),
  cartEmpty:           document.getElementById('cartEmpty'),
  cartFooter:          document.getElementById('cartFooter'),
  cartBranchName:      document.getElementById('cartBranchName'),
  cartSubtotal:        document.getElementById('cartSubtotal'),
  cartTotal:           document.getElementById('cartTotal'),
  btnCheckout:         document.getElementById('btnCheckout'),
  checkoutOverlay:     document.getElementById('checkoutOverlay'),
  checkoutClose:       document.getElementById('checkoutClose'),
  checkoutForm:        document.getElementById('checkoutForm'),
  checkoutBranch:      document.getElementById('checkoutBranch'),
  checkoutTotal:       document.getElementById('checkoutTotal'),
  orderSummary:        document.getElementById('orderSummary'),
  orderSuccess:        document.getElementById('orderSuccess'),
  btnBackHome:         document.getElementById('btnBackHome'),
  orderDataJson:       document.getElementById('orderDataJson'),
  branchesGrid:        document.getElementById('branchesGrid'),
  selectedBranchBar:   document.getElementById('selectedBranchBar'),
  selectedBranchName:  document.getElementById('selectedBranchName'),
  menuGrid:            document.getElementById('menuGrid'),
  categoryTabs:        document.getElementById('categoryTabs'),
  menuBranchReminder:  document.getElementById('menuBranchReminder'),
  toast:               document.getElementById('toast'),
};

/* ============================================================
   INIT
   ============================================================ */
function init() {
  loadFromStorage();
  renderBranches();
  renderCategoryTabs();
  renderMenuItems(STATE.activeCategory);
  bindEvents();
  updateCartUI();
  updateBranchUI();
}

/* ============================================================
   LOCAL STORAGE
   ============================================================ */
function saveToStorage() {
  try {
    localStorage.setItem('bondok_cart', JSON.stringify(STATE.cart));
    if (STATE.selectedBranch) {
      localStorage.setItem('bondok_branch', JSON.stringify(STATE.selectedBranch));
    }
  } catch (e) { /* silent */ }
}

function loadFromStorage() {
  try {
    const cart   = localStorage.getItem('bondok_cart');
    const branch = localStorage.getItem('bondok_branch');
    if (cart)   STATE.cart = JSON.parse(cart);
    if (branch) STATE.selectedBranch = JSON.parse(branch);
  } catch (e) { /* silent */ }
}

/* ============================================================
   BRANCHES
   ============================================================ */
function renderBranches() {
  DOM.branchesGrid.innerHTML = BRANCHES.map(b => `
    <div
      class="branch-card ${STATE.selectedBranch?.id === b.id ? 'selected' : ''}"
      data-branch-id="${b.id}"
      role="button"
      tabindex="0"
      aria-pressed="${STATE.selectedBranch?.id === b.id}"
      aria-label="اختيار فرع ${b.name}"
    >
      <span class="branch-check" aria-hidden="true">✓</span>
      <div class="branch-icon-wrap">${b.icon}</div>
      <div class="branch-name">${b.name}</div>
    </div>
  `).join('');

  DOM.branchesGrid.querySelectorAll('.branch-card').forEach(card => {
    card.addEventListener('click', () => selectBranch(parseInt(card.dataset.branchId)));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') selectBranch(parseInt(card.dataset.branchId));
    });
  });
}

function selectBranch(id) {
  STATE.selectedBranch = BRANCHES.find(b => b.id === id) || null;
  saveToStorage();
  renderBranches();
  updateBranchUI();
  showToast(`✅ تم اختيار فرع ${STATE.selectedBranch?.name}`, 'success');
}

window.clearBranch = function () {
  STATE.selectedBranch = null;
  try { localStorage.removeItem('bondok_branch'); } catch(e) {}
  renderBranches();
  updateBranchUI();
};

function updateBranchUI() {
  const branch = STATE.selectedBranch;

  // Branch bar
  if (branch) {
    DOM.selectedBranchBar.style.display = 'flex';
    DOM.selectedBranchName.textContent = branch.name;
  } else {
    DOM.selectedBranchBar.style.display = 'none';
  }

  // Cart branch
  DOM.cartBranchName.textContent = branch ? branch.name : 'لم يُختر فرع بعد';

  // Checkout branch
  if (DOM.checkoutBranch) {
    DOM.checkoutBranch.value = branch ? branch.name : '';
  }

  // Menu reminder
  if (branch) {
    DOM.menuBranchReminder.classList.add('hidden');
  } else {
    DOM.menuBranchReminder.classList.remove('hidden');
  }
}

/* ============================================================
   MENU
   ============================================================ */
function renderCategoryTabs() {
  DOM.categoryTabs.innerHTML = CATEGORIES.map(cat => `
    <button
      class="category-tab ${STATE.activeCategory === cat.id ? 'active' : ''}"
      data-category="${cat.id}"
      role="tab"
      aria-selected="${STATE.activeCategory === cat.id}"
    >
      <span class="tab-icon" aria-hidden="true">${cat.icon}</span>
      <span>${cat.label}</span>
    </button>
  `).join('');

  DOM.categoryTabs.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      STATE.activeCategory = tab.dataset.category;
      renderCategoryTabs();
      renderMenuItems(STATE.activeCategory);
    });
  });
}

function renderMenuItems(category) {
  const items = category === 'all'
    ? MENU_DATA
    : MENU_DATA.filter(i => i.category === category);

  if (!items.length) {
    DOM.menuGrid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-secondary);">
        لا توجد أصناف في هذه الفئة
      </div>`;
    return;
  }

  DOM.menuGrid.innerHTML = items.map((item, idx) => `
    <article
      class="product-card"
      style="animation-delay:${idx * 0.04}s"
      data-item-id="${item.id}"
    >
      ${item.badge ? `<span class="product-badge ${item.badge}">${getBadgeText(item.badge)}</span>` : ''}
      <div class="product-image-wrap">
        <div class="product-emoji-placeholder" aria-hidden="true">${item.emoji}</div>
      </div>
      <div class="product-info">
        <span class="product-category-tag">${getCategoryLabel(item.category)}</span>
        <h3 class="product-title">${item.name}</h3>
        ${item.nameEn ? `<p style="font-size:0.78rem;color:var(--color-mid);">${item.nameEn}</p>` : ''}
        <p class="product-desc">${item.desc}</p>
        <div class="product-footer">
          <div class="product-price">
            <span class="price-label">السعر</span>
            <span class="price-value">
              ${item.price}
              <span class="price-currency">ج.م</span>
            </span>
            ${item.comboPrice ? `<span class="combo-info">كومبو ${item.comboPrice} ج.م</span>` : ''}
          </div>
          <button
            class="btn-add-cart"
            data-item-id="${item.id}"
            aria-label="إضافة ${item.name} للسلة"
          >
            <span>+ إضافة</span>
          </button>
        </div>
      </div>
    </article>
  `).join('');

  // Bind add-to-cart buttons
  DOM.menuGrid.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.itemId);
      addToCart(id);
      animateAddBtn(btn);
    });
  });
}

function getBadgeText(badge) {
  const map = { new: 'جديد', hot: 'حار 🌶️', family: 'عائلي' };
  return map[badge] || badge;
}

function getCategoryLabel(catId) {
  return CATEGORIES.find(c => c.id === catId)?.label || catId;
}

function animateAddBtn(btn) {
  btn.classList.add('added');
  btn.innerHTML = '<span>✓ تم</span>';
  setTimeout(() => {
    btn.classList.remove('added');
    btn.innerHTML = '<span>+ إضافة</span>';
  }, 1200);
}

/* ============================================================
   CART
   ============================================================ */
function addToCart(itemId) {
  const item = MENU_DATA.find(i => i.id === itemId);
  if (!item) return;

  const existing = STATE.cart.find(e => e.item.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    STATE.cart.push({ item, qty: 1 });
  }

  saveToStorage();
  updateCartUI();
  showToast(`🛒 ${item.name} أُضيف للسلة`, 'info');
}

function removeFromCart(itemId) {
  STATE.cart = STATE.cart.filter(e => e.item.id !== itemId);
  saveToStorage();
  updateCartUI();
}

function changeQty(itemId, delta) {
  const entry = STATE.cart.find(e => e.item.id === itemId);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    removeFromCart(itemId);
  } else {
    saveToStorage();
    updateCartUI();
  }
}

function getCartTotal() {
  return STATE.cart.reduce((sum, e) => sum + e.item.price * e.qty, 0);
}

function getCartCount() {
  return STATE.cart.reduce((sum, e) => sum + e.qty, 0);
}

function updateCartUI() {
  const count = getCartCount();
  const total = getCartTotal();

  // Badge
  if (count > 0) {
    DOM.cartBadge.style.display = 'flex';
    DOM.cartBadge.textContent = count > 99 ? '99+' : count;
  } else {
    DOM.cartBadge.style.display = 'none';
  }

  // Cart items
  if (count === 0) {
    DOM.cartEmpty.style.display = 'flex';
    DOM.cartFooter.style.display = 'none';
    // Remove old cart items
    DOM.cartItems.querySelectorAll('.cart-item').forEach(el => el.remove());
  } else {
    DOM.cartEmpty.style.display = 'none';
    DOM.cartFooter.style.display = 'block';

    // Re-render items
    DOM.cartItems.querySelectorAll('.cart-item').forEach(el => el.remove());
    STATE.cart.forEach(entry => {
      const el = createCartItemEl(entry);
      DOM.cartItems.appendChild(el);
    });
  }

  // Totals
  DOM.cartSubtotal.textContent = `${total} ج.م`;
  DOM.cartTotal.textContent    = `${total} ج.م`;
}

function createCartItemEl({ item, qty }) {
  const el = document.createElement('div');
  el.className = 'cart-item';
  el.dataset.itemId = item.id;
  el.innerHTML = `
    <div class="cart-item-emoji" aria-hidden="true">${item.emoji}</div>
    <div class="cart-item-info">
      <div class="cart-item-name" title="${item.name}">${item.name}</div>
      <div class="cart-item-price">${item.price} ج.م</div>
    </div>
    <div class="cart-item-controls">
      <button class="qty-btn remove-btn" data-action="minus" aria-label="تقليل الكمية">−</button>
      <span class="qty-display">${qty}</span>
      <button class="qty-btn" data-action="plus" aria-label="زيادة الكمية">+</button>
    </div>
  `;

  el.querySelector('[data-action="minus"]').addEventListener('click', () => changeQty(item.id, -1));
  el.querySelector('[data-action="plus"]').addEventListener('click', () => changeQty(item.id, +1));

  return el;
}

/* ============================================================
   CART DRAWER OPEN/CLOSE
   ============================================================ */
function openCart() {
  DOM.cartDrawer.classList.add('open');
  DOM.cartOverlay.classList.add('active');
  DOM.cartDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  DOM.cartDrawer.classList.remove('open');
  DOM.cartOverlay.classList.remove('active');
  DOM.cartDrawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ============================================================
   CHECKOUT MODAL
   ============================================================ */
function openCheckout() {
  closeCart();
  populateOrderSummary();
  DOM.checkoutBranch.value = STATE.selectedBranch?.name || '';
  DOM.checkoutTotal.textContent = `${getCartTotal()} ج.م`;
  DOM.checkoutOverlay.classList.add('active');
  DOM.checkoutOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  // Reset form state
  DOM.checkoutForm.style.display = 'flex';
  DOM.orderSuccess.style.display = 'none';
  DOM.checkoutForm.reset();
  clearFormErrors();
}

function closeCheckout() {
  DOM.checkoutOverlay.classList.remove('active');
  DOM.checkoutOverlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function populateOrderSummary() {
  DOM.orderSummary.innerHTML = STATE.cart.map(({ item, qty }) => `
    <div class="summary-item">
      <span class="summary-item-emoji" aria-hidden="true">${item.emoji}</span>
      <span class="summary-item-name">${item.name}</span>
      <span class="summary-item-qty">×${qty}</span>
      <span class="summary-item-price">${item.price * qty} ج.م</span>
    </div>
  `).join('') + `
    <div class="summary-item" style="border-top:1px solid rgba(255,255,255,0.08);padding-top:8px;margin-top:4px;">
      <span style="flex:1;font-weight:800;color:var(--color-white);">الإجمالي</span>
      <span class="summary-item-price" style="font-size:1rem;">${getCartTotal()} ج.م</span>
    </div>
  `;
}

/* ============================================================
   FORM VALIDATION
   ============================================================ */
function validateCheckoutForm() {
  clearFormErrors();
  let valid = true;

  const name    = document.getElementById('customerName');
  const phone   = document.getElementById('customerPhone');
  const address = document.getElementById('customerAddress');

  if (!name.value.trim() || name.value.trim().length < 2) {
    showFieldError('nameError', name, 'من فضلك أدخل اسمك الكامل');
    valid = false;
  }

  const phoneVal = phone.value.trim().replace(/\s/g, '');
  if (!phoneVal || !/^(01)[0-9]{9}$/.test(phoneVal)) {
    showFieldError('phoneError', phone, 'رقم الموبايل يجب أن يبدأ بـ 01 ويتكون من 11 رقم');
    valid = false;
  }

  if (!address.value.trim() || address.value.trim().length < 10) {
    showFieldError('addressError', address, 'من فضلك أدخل عنوانك بالتفصيل');
    valid = false;
  }

  return valid;
}

function showFieldError(errorId, input, msg) {
  document.getElementById(errorId).textContent = msg;
  input.classList.add('error');
  input.focus();
}

function clearFormErrors() {
  ['nameError', 'phoneError', 'addressError'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  ['customerName', 'customerPhone', 'customerAddress'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('error');
  });
}

/* ============================================================
   ORDER SUBMISSION
   (Laravel-ready: serialize form + cart data)
   ============================================================ */
function handleOrderSubmit(e) {
  e.preventDefault();

  if (!validateCheckoutForm()) return;

  if (STATE.cart.length === 0) {
    showToast('سلتك فاضية! أضف بعض الأصناف أولاً', 'error');
    return;
  }

  const confirmBtn = document.querySelector('.btn-confirm');
  confirmBtn.disabled = true;
  document.getElementById('confirmBtnText').textContent = '⏳ جاري التأكيد...';

  // Build order payload (ready for Laravel backend)
  const orderPayload = {
    customer_name:    document.getElementById('customerName').value.trim(),
    customer_phone:   document.getElementById('customerPhone').value.trim(),
    delivery_address: document.getElementById('customerAddress').value.trim(),
    branch:           STATE.selectedBranch?.name || '',
    branch_id:        STATE.selectedBranch?.id || null,
    order_notes:      document.getElementById('orderNotes').value.trim(),
    items: STATE.cart.map(({ item, qty }) => ({
      id:        item.id,
      name:      item.name,
      price:     item.price,
      qty:       qty,
      subtotal:  item.price * qty,
    })),
    total_price: getCartTotal(),
    currency:    'EGP',
    created_at:  new Date().toISOString(),
  };

  // Inject JSON into hidden field (Laravel can read this)
  DOM.orderDataJson.value = JSON.stringify(orderPayload);

  // ── MOCK: Replace with actual fetch() to Laravel endpoint ──
  console.log('📦 ORDER PAYLOAD (ready for Laravel):', orderPayload);
  /*
    LARAVEL INTEGRATION EXAMPLE:
    ─────────────────────────────
    fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
      },
      body: JSON.stringify(orderPayload),
    })
    .then(res => res.json())
    .then(data => { handleOrderSuccess(); })
    .catch(err => { console.error(err); });
  */

  // Simulate async submission (remove in production)
  setTimeout(() => {
    handleOrderSuccess(orderPayload);
  }, 1500);
}

function handleOrderSuccess(payload) {
  // Hide form, show success
  DOM.checkoutForm.style.display = 'none';
  DOM.orderSuccess.style.display = 'block';

  // Clear cart
  STATE.cart = [];
  saveToStorage();
  updateCartUI();

  console.log('✅ Order confirmed! Payload was:', payload);
}

/* ============================================================
   EVENT BINDING
   ============================================================ */
function bindEvents() {
  // Nav scroll effect
  window.addEventListener('scroll', () => {
    DOM.topNav.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveNavLink();
  }, { passive: true });

  // Mobile nav toggle
  DOM.navToggle.addEventListener('click', () => {
    const open = DOM.navLinks.classList.toggle('open');
    DOM.navToggle.classList.toggle('open', open);
    DOM.navToggle.setAttribute('aria-expanded', open);
  });

  // Close mobile nav on link click
  DOM.navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      DOM.navLinks.classList.remove('open');
      DOM.navToggle.classList.remove('open');
    });
  });

  // Cart open/close
  DOM.cartBtn.addEventListener('click', openCart);
  DOM.cartClose.addEventListener('click', closeCart);
  DOM.cartOverlay.addEventListener('click', closeCart);

  // Checkout open
  DOM.btnCheckout.addEventListener('click', () => {
    if (STATE.cart.length === 0) {
      showToast('أضف بعض الأصناف للسلة أولاً 🍗', 'error');
      return;
    }
    openCheckout();
  });

  // Checkout close
  DOM.checkoutClose.addEventListener('click', closeCheckout);
  DOM.checkoutOverlay.addEventListener('click', e => {
    if (e.target === DOM.checkoutOverlay) closeCheckout();
  });

  // Checkout form submit
  DOM.checkoutForm.addEventListener('submit', handleOrderSubmit);

  // Back home from success
  DOM.btnBackHome.addEventListener('click', () => {
    closeCheckout();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Keyboard: close modals on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (DOM.checkoutOverlay.classList.contains('active')) closeCheckout();
      else if (DOM.cartDrawer.classList.contains('open')) closeCart();
    }
  });

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = DOM.topNav.offsetHeight + 16;
        window.scrollTo({
          top: target.offsetTop - offset,
          behavior: 'smooth',
        });
      }
    });
  });

  // Intersection Observer for nav active link
  setupScrollSpy();
}

/* ============================================================
   SCROLL SPY
   ============================================================ */
function setupScrollSpy() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          updateActiveNavLink(entry.target.id);
        }
      });
    },
    { rootMargin: `-${DOM.topNav.offsetHeight + 40}px 0px -60% 0px` }
  );
  sections.forEach(sec => observer.observe(sec));
}

function updateActiveNavLink(activeId) {
  DOM.navLinks.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href')?.replace('#', '');
    link.classList.toggle('active', href === activeId);
  });
}

/* ============================================================
   TOAST NOTIFICATIONS
   ============================================================ */
let toastTimer = null;

function showToast(message, type = 'info') {
  const toast = DOM.toast;
  toast.textContent = message;
  toast.className = `toast ${type} show`;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* ============================================================
   START
   ============================================================ */
document.addEventListener('DOMContentLoaded', init);
