/* ============================================================
   AROMA OF JASMINE — MENU DATA
   v: true = vegetarian, false = non-vegetarian
============================================================ */

const MENU = [
  {
    id: "snacks",
    name: "Snacks",
    icon: "🥨",
    items: [
      { n: "Masala Kulcha", p: 99, v: true },
      { n: "French Fries", p: 209, v: true },
      { n: "Peri Peri Fries", p: 219, v: true },
      { n: "Gunpowder Fries", p: 229, v: true },
      { n: "Veg Nuggets (8 Pieces)", p: 249, v: true },
      { n: "Crispy Corn", p: 259, v: true },
      { n: "Onion Rings", p: 269, v: true },
      { n: "Veg Spring Roll", p: 269, v: true },
      { n: "Chicken Nuggets (8 Pieces)", p: 449, v: false }
    ]
  },
  {
    id: "fried-rice",
    name: "Fried Rice & Noodles",
    icon: "🍜",
    items: [
      { n: "Jeera Fried Rice", p: 179, v: true },
      { n: "Veg Fried Rice", p: 179, v: true },
      { n: "Egg Fried Rice", p: 189, v: false },
      { n: "Mushroom Fried Rice", p: 209, v: true },
      { n: "Paneer Fried Rice", p: 209, v: true },
      { n: "Schezwan Egg Fried Rice", p: 209, v: false },
      { n: "Chilli Garlic Veg Fried Rice", p: 209, v: true },
      { n: "Schezwan Veg Fried Rice", p: 219, v: true },
      { n: "Kaju Fried Rice", p: 229, v: true },
      { n: "Chicken Fried Rice", p: 100, v: false }
    ]
  },
  {
    id: "breads",
    name: "Breads",
    icon: "🫓",
    items: [
      { n: "Aloo Paratha", p: 59, v: true },
      { n: "Butter Naan", p: 69, v: true },
      { n: "Butter Roti", p: 39, v: true },
      { n: "Chilli Garlic Naan", p: 89, v: true },
      { n: "Garlic Naan", p: 89, v: true },
      { n: "Gobi Paratha", p: 89, v: true },
      { n: "Paneer Kulcha", p: 89, v: true },
      { n: "Phulka", p: 29, v: true },
      { n: "Plain Naan", p: 49, v: true },
      { n: "Tandoori Roti", p: 29, v: true }
    ]
  },
  {
    id: "biryani",
    name: "Rice & Biryani Specials",
    icon: "🍚",
    items: [
      { n: "Bagara Rice", p: 209, v: true },
      { n: "Curd Rice", p: 139, v: true },
      { n: "Ghee Rice", p: 149, v: true },
      { n: "Muddapappu Avakaya Annam", p: 179, v: true },
      { n: "Pudina Rice", p: 139, v: true },
      { n: "Pulihora", p: 139, v: true },
      { n: "Ragi Sangati with Veg Curry", p: 139, v: true },
      { n: "Steamed Rice", p: 169, v: true },
      { n: "Veg Pulao", p: 139, v: true },
      { n: "Ragi Sangati with Chicken Curry", p: 209, v: false },
      { n: "Veg Biryani", p: 209, v: true },
      { n: "Egg Biryani (2-3 Eggs)", p: 219, v: false },
      { n: "Chicken Dum Biryani", p: 249, v: false },
      { n: "Mutton Biryani", p: 309, v: false },
      { n: "Paneer Biryani", p: 309, v: true },
      { n: "Chicken Mughlai Biryani", p: 339, v: false },
      { n: "Fish Biryani", p: 339, v: false },
      { n: "Kaju Biryani", p: 349, v: true },
      { n: "Mushroom Biryani", p: 349, v: true },
      { n: "Prawns Biryani", p: 369, v: false },
      { n: "Chicken Fried Piece Biryani", p: 379, v: false },
      { n: "Chicken Keema Biryani", p: 409, v: false },
      { n: "Mutton Keema Biryani", p: 409, v: false }
    ]
  },
  {
    id: "nonveg-starters",
    name: "Non-Veg Starters",
    icon: "🍗",
    items: [
      { n: "Chilli Egg", p: 249, v: false },
      { n: "Egg Manchurian", p: 249, v: false },
      { n: "Butter Garlic Chicken", p: 439, v: false },
      { n: "Chicken 65", p: 339, v: false },
      { n: "Chicken Fry", p: 519, v: false },
      { n: "Chicken Manchurian", p: 339, v: false },
      { n: "Chicken Tikka Masala", p: 479, v: false },
      { n: "Crispy Chilli Wings", p: 379, v: false },
      { n: "Ginger Chicken", p: 409, v: false },
      { n: "Jasmine Fried Chicken", p: 449, v: false },
      { n: "Achari Chicken Tikka", p: 449, v: false },
      { n: "Juicy Tandoori", p: 409, v: false },
      { n: "Kaju Nuts Chicken", p: 409, v: false },
      { n: "Chicken Chips", p: 379, v: false },
      { n: "Afghani Chicken", p: 339, v: false },
      { n: "Murg Angara Chicken Tikka", p: 409, v: false },
      { n: "Chilli Chicken", p: 339, v: false },
      { n: "Chicken Tikka", p: 249, v: false },
      { n: "Chicken Lollipop", p: 409, v: false },
      { n: "Pachi Mirchi Chicken Tikka", p: 409, v: false },
      { n: "Chicken 555", p: 379, v: false },
      { n: "Pepper Chicken", p: 339, v: false },
      { n: "Kaju Chicken", p: 449, v: false },
      { n: "Tangdi Kebab", p: 269, v: false },
      { n: "Mutton Fried", p: 539, v: false },
      { n: "Apollo Fish", p: 449, v: false },
      { n: "Chilli Fish", p: 459, v: false },
      { n: "Fish Tikka", p: 409, v: false },
      { n: "Fish Roast", p: 459, v: false },
      { n: "Fish Fried", p: 449, v: false },
      { n: "Loose Prawns", p: 479, v: false },
      { n: "Chilli Prawns", p: 489, v: false }
    ]
  },
  {
    id: "veg-starters",
    name: "Veg Starters",
    icon: "🥬",
    items: [
      { n: "Baby Corn 65", p: 249, v: true },
      { n: "Chilli Baby Corn", p: 249, v: true },
      { n: "Chilli Gobi", p: 219, v: true },
      { n: "Chilli Paneer", p: 259, v: true },
      { n: "Gobi 65", p: 209, v: true },
      { n: "Gobi Manchurian", p: 209, v: true },
      { n: "Golden Fried Baby Corn", p: 269, v: true },
      { n: "Paneer Kurkure", p: 269, v: true },
      { n: "Baby Corn Manchurian", p: 219, v: true },
      { n: "Malai Paneer Tikka", p: 479, v: true },
      { n: "Mushroom Tikka", p: 409, v: true },
      { n: "Paneer Tikka", p: 219, v: true },
      { n: "Veg 65", p: 209, v: true },
      { n: "Veg Manchurian", p: 209, v: true }
    ]
  },
  {
    id: "nonveg-soups",
    name: "Non-Veg Soups",
    icon: "🍲",
    items: [
      { n: "Chicken Sweet Corn Soup", p: 189, v: false },
      { n: "Chicken Hot And Sour Soup", p: 189, v: false },
      { n: "Chicken Manchow Soup", p: 189, v: false },
      { n: "Chicken Lemon Coriander Soup", p: 189, v: false },
      { n: "Chicken Clear Soup", p: 189, v: false },
      { n: "Mutton Paya Soup", p: 339, v: false },
      { n: "Meka Bokkala Shorba", p: 339, v: false }
    ]
  },
  {
    id: "veg-soups",
    name: "Veg Soups",
    icon: "🥣",
    items: [
      { n: "Hot And Sour Soup", p: 129, v: true },
      { n: "Pepper Clear Soup", p: 129, v: true },
      { n: "Sweet Corn Soup", p: 129, v: true },
      { n: "Tomato Soup", p: 129, v: true },
      { n: "Veg Clear Soup", p: 129, v: true },
      { n: "Veg Manchow Soup", p: 129, v: true },
      { n: "Miryala Chaaru Soup", p: 129, v: true }
    ]
  },
  {
    id: "combos",
    name: "Combos",
    icon: "🍱",
    items: [
      { n: "Bagara Rice With Telangana Chicken Curry", p: 479, v: false },
      { n: "Chapati (2 Pieces) With Chicken Curry", p: 209, v: false },
      { n: "Jowar Roti (2 Pieces) With Telangana Chicken Curry", p: 219, v: false },
      { n: "Jowar Roti (2 Pieces) With Boti Curry", p: 189, v: false }
    ]
  },
  {
    id: "breakfast",
    name: "Breakfast",
    icon: "🌅",
    items: [
      { n: "Idli (2 Pieces) With Vada (1 Piece)", p: 99, v: true },
      { n: "Butter Masala Dosa", p: 109, v: true },
      { n: "Ghee Idli (4 Pieces)", p: 99, v: true },
      { n: "Ghee Karam Dosa", p: 99, v: true },
      { n: "Ghee Karam Idli (4 Pieces)", p: 109, v: true },
      { n: "Masala Dosa", p: 79, v: true },
      { n: "Millet Dosa", p: 99, v: true },
      { n: "Mysore Bajji Bonda", p: 49, v: true },
      { n: "Onion Dosa", p: 89, v: true },
      { n: "Paneer Dosa", p: 109, v: true },
      { n: "Onion Pesarattu Dosa", p: 99, v: true },
      { n: "Plain Pesarattu Dosa", p: 99, v: true },
      { n: "Upma Pesarattu Dosa", p: 99, v: true },
      { n: "Plain Dosa", p: 69, v: true },
      { n: "Plain Idli (2 Pieces)", p: 59, v: true },
      { n: "Plain Idli (3 Pieces)", p: 79, v: true },
      { n: "Poori (4 Pieces)", p: 89, v: true },
      { n: "Ragi Dosa", p: 89, v: true },
      { n: "Sambhar Idli", p: 89, v: true },
      { n: "Sambhar Vada (4 Pieces)", p: 99, v: true },
      { n: "Set Dosa", p: 99, v: true },
      { n: "Single Poori (2 Pieces)", p: 59, v: true },
      { n: "Single Vada With Sambhar", p: 69, v: true },
      { n: "Upma", p: 69, v: true },
      { n: "Upma Dosa", p: 89, v: true },
      { n: "Uttapam", p: 89, v: true },
      { n: "Vada (2 Pieces)", p: 89, v: true },
      { n: "Vada Single", p: 49, v: true },
      { n: "Egg Dosa", p: 99, v: false },
      { n: "Chicken Keema Dosa", p: 189, v: false },
      { n: "Mutton Keema Dosa", p: 219, v: false },
      { n: "Poori With Chicken Curry", p: 189, v: false }
    ]
  },
  {
    id: "main-course",
    name: "Main Course",
    icon: "🍛",
    items: [
      { n: "Paneer Manchurian", p: 259, v: true },
      { n: "Egg Masala (2-3 Eggs)", p: 209, v: false },
      { n: "Andhra Chicken Curry", p: 309, v: false },
      { n: "Butter Chicken", p: 409, v: false },
      { n: "Butter Garlic Prawns", p: 499, v: false },
      { n: "Chicken Masala", p: 409, v: false },
      { n: "Dragon Chicken", p: 379, v: false },
      { n: "Dum Ka Chicken", p: 449, v: false },
      { n: "Fish Curry", p: 519, v: false },
      { n: "Kadai Chicken", p: 399, v: false },
      { n: "Malai Chicken", p: 439, v: false },
      { n: "Telangana Chicken Curry", p: 339, v: false },
      { n: "Mutton Chops Masala", p: 529, v: false },
      { n: "Boti Curry", p: 339, v: false },
      { n: "Mutton Masala", p: 519, v: false },
      { n: "Mutton Rogan Josh", p: 519, v: false },
      { n: "Patiala Chicken", p: 479, v: false },
      { n: "Prawns Curry", p: 539, v: false }
    ]
  }
];

/* Give every item a stable unique id: "<categoryId>-<index>" */
MENU.forEach(cat => {
  cat.items.forEach((item, i) => {
    item.id = `${cat.id}-${i}`;
    item.cat = cat.id;
  });
});

/* Flat lookup map: id -> item */
const MENU_BY_ID = {};
MENU.forEach(cat => cat.items.forEach(item => { MENU_BY_ID[item.id] = item; }));
