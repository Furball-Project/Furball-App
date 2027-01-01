const exchangeRate = {
  "eurToUah": 48.2905,
  "source": "Monobank",
  "updated": "2027-01-02"
};

const products = [
  {
    "id": "PV-0001",
    "sku": "P0001",
    "category": "PetBed",
    "brand": "Китай",
    "name": "Лежак для котів",
    "currency": "EUR",
    "price": 45,
    "sale": false,
    "featuredHome": true,
    "salePercent": "",
    "oldPrice": "",
    "status": "available",
    "dateAdded": "2026-12-12",
    "eraFrom": "",
    "eraTo": "",
    "description": "Це м'яке спальне місце овальної форми з високими м'якими бортиками та заниженим переднім порогом для зручного входу. Ця модель виготовлена повністю з міцної бавовняної (х/б) тканини, що робить її дихаючою та комфортною, особливо у теплу пору року.",
    "images": [
      "images/P0001/1.webp",
      "images/P0001/2.webp"
    ]
  },
  {
    "id": "PV-0002",
    "sku": "P0002",
    "category": "PetBed",
    "brand": "Китай",
    "name": "Подушка з бавовни",
    "currency": "EUR",
    "price": 55,
    "sale": false,
    "featuredHome": false,
    "salePercent": "",
    "oldPrice": "",
    "status": "available",
    "dateAdded": "2026-12-12",
    "eraFrom": "",
    "eraTo": "",
    "description": "Вона забезпечує м'які бортики та зручне дно, створюючи для улюбленця ідеальне місце для сну. Модель, позначена \"C\" або Cotton, виготовлена з міцної бавовняної тканини і зазвичай має коричневий колір.",
    "images": [
      "images/P0002/1.webp"
    ]
  },
  {
    "id": "PV-0003",
    "sku": "P0003",
    "category": "PetBed",
    "brand": "Китай",
    "name": "Лежак для котів та собак з велюру",
    "currency": "EUR",
    "price": 65,
    "sale": false,
    "featuredHome": false,
    "salePercent": "",
    "oldPrice": "",
    "status": "available",
    "dateAdded": "2026-12-12",
    "eraFrom": "",
    "eraTo": "",
    "description": "Сучасний дизайн, що поєднує високі бортики та пишне наповнення, робить QUEEN ідеальним місцем для глибокого сну.",
    "images": [
      "images/P0003/1.webp"
    ]
  },
  {
    "id": "PV-0004",
    "sku": "P0004",
    "category": "PetBed",
    "brand": "Китай",
    "name": "Лежанка для собак з ортопедичним матрацом із піни з ефектом пам'яті",
    "currency": "EUR",
    "price": 75,
    "sale": false,
    "featuredHome": false,
    "salePercent": "",
    "oldPrice": "",
    "status": "available",
    "dateAdded": "2026-12-12",
    "eraFrom": "",
    "eraTo": "",
    "description": "Лежанка оснащена товстим внутрішнім матрацом із піни з ефектом пам'яті (Memory Foam), який адаптується до форми тіла тварини, рівномірно розподіляє її вагу та ефективно знімає тиск із суглобів. Це ідеальне рішення для підтримки опорно-рухового апарату.",
    "images": [
      "images/P0004/1.webp"
    ]
  },
  {
    "id": "PV-0005",
    "sku": "T0001",
    "category": "PetToys",
    "brand": "MIAOQUANJI",
    "name": "Іграшка інтерактивна для котів №1",
    "currency": "EUR",
    "price": 10,
    "sale": false,
    "featuredHome": false,
    "salePercent": "",
    "oldPrice": "",
    "status": "available",
    "dateAdded": "2026-12-17",
    "eraFrom": "",
    "eraTo": "",
    "description": "Цілком автоматична сенсорна електрична миша-іграшка для кішок, інтерактивна іграшка для домашніх кішок!",
    "images": [
      "images/T0001/1.webp",
      "images/T0001/2.webp"
    ]
  },
  {
    "id": "PV-0006",
    "sku": "T0002",
    "category": "PetToys",
    "brand": "MIAOQUANJI",
    "name": "Іграшка інтерактивна для котів №2",
    "currency": "EUR",
    "price": 12,
    "sale": false,
    "featuredHome": true,
    "salePercent": "",
    "oldPrice": "",
    "status": "available",
    "dateAdded": "2026-12-18",
    "eraFrom": "",
    "eraTo": "",
    "description": "Іграшка для кішок для самостійної розваги, антинудна вудка з розумною кулькою, що котиться, автоматична кулька-дражнилка для кішок.",
    "images": [
      "images/T0002/1.webp",
      "images/T0002/2.webp"
    ]
  },
  {
    "id": "PV-0007",
    "sku": "B0001",
    "category": "PetBowls",
    "brand": "PETKIT",
    "name": "Миска PETKIT FRESH NANO-METAL",
    "currency": "EUR",
    "price": 30,
    "sale": false,
    "featuredHome": false,
    "salePercent": "",
    "oldPrice": "",
    "status": "available",
    "dateAdded": "",
    "eraFrom": "",
    "eraTo": "",
    "description": "У металевій подвійній мисці PETKIT Fresh Nano, що регулюється, розрахований оптимальний кут нахилу для домашніх улюбленців під час годування, що допомагає їм розвивати здорові харчові звички. Дві миски, підняті на потрібну висоту, дозволяють вашому коту/дрібному собаці сидіти прямо під час їжі, надаючи шлунку достатньо місця для належного перетравлення їжі. Кут нахилу 15° зручний для плоских котів.",
    "images": [
      "images/B0001/1.webp",
      "images/B0001/2.webp",
      "images/B0001/3.webp"
    ]
  }
];