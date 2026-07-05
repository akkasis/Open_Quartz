export type Product = {
  title: string;
  description: string;
  material: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export const contactLinks = {
  phone: '+7 925 263-92-21',
  phoneHref: 'tel:+79252639221',
  whatsapp:
    'https://api.whatsapp.com/send?phone=79252639221&text=%D0%94%D0%BE%D0%B1%D1%80%D1%8B%D0%B9%20%D0%B4%D0%B5%D0%BD%D1%8C%2C%20%D1%85%D0%BE%D1%87%D1%83%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%BF%D1%80%D0%BE%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%8B%D0%B9%20%D0%BF%D0%BE%D0%BA%D0%B0%D0%B7',
  telegram: 'https://t.me/stoleshnica_zakaz',
  vk: 'https://vk.com/club211316544',
  instagram: 'https://instagram.com/stoleshnica_zakaz',
};

export const products: Product[] = [
  {
    title: 'Столешницы',
    description: 'Кухонные и островные поверхности с точной подгонкой под мойку, варочную панель и стены.',
    material: 'Кварц / гранит',
  },
  {
    title: 'Подоконники',
    description: 'Тонкие и массивные подоконники, которые выглядят как часть архитектуры интерьера.',
    material: 'Мрамор / кварц',
  },
  {
    title: 'Камины',
    description: 'Облицовка каминных порталов, декоративные панели и акцентные каменные плоскости.',
    material: 'Натуральный камень',
  },
  {
    title: 'Раковины',
    description: 'Интегрированные решения для ванной, кухни и коммерческих пространств.',
    material: 'Кварцевый агломерат',
  },
  {
    title: 'Стеновые панели',
    description: 'Большие каменные поверхности для кухонных фартуков, ТВ-зон и входных групп.',
    material: 'Керамогранит / кварц',
  },
  {
    title: 'Детали на заказ',
    description: 'Полки, ступени, столы, консоли и сложные элементы по размерам объекта.',
    material: 'Под проект',
  },
];

export const advantages = [
  'Бесплатный показ материалов и консультация по фактурам',
  'Работаем по Москве и Московской области',
  'Изготовление под размер, с замером и монтажом',
  'Помогаем подобрать камень под интерьер, свет и сценарий использования',
];

export const process: ProcessStep[] = [
  {
    title: 'Задача',
    description: 'Обсуждаем изделие, размеры, стиль интерьера и ограничения помещения.',
  },
  {
    title: 'Материал',
    description: 'Показываем образцы, сравниваем рисунок, оттенок, толщину и практичность.',
  },
  {
    title: 'Замер',
    description: 'Фиксируем точную геометрию, примыкания, вырезы и монтажные нюансы.',
  },
  {
    title: 'Изготовление',
    description: 'Режем, обрабатываем кромки, полируем и готовим изделие к установке.',
  },
  {
    title: 'Монтаж',
    description: 'Привозим, устанавливаем и передаем готовую поверхность в пользование.',
  },
];

export const gallery = [
  {
    title: 'Calacatta Light',
    note: 'Светлая поверхность с мягкой серой прожилкой для кухонь и островов.',
    className: 'slab-calacatta',
  },
  {
    title: 'Forest Green',
    note: 'Глубокий зеленый камень для акцентных зон и каминных порталов.',
    className: 'slab-forest',
  },
  {
    title: 'Warm Travertine',
    note: 'Теплая минеральная гамма для подоконников, столов и ванных комнат.',
    className: 'slab-travertine',
  },
];
