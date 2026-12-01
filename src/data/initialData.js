export const INITIAL_SITE_SETTINGS = {
  version: 13,
  restaurantName: 'Moon Light The Farm Retreat',
  tagline: "Let's be your host for exotic cuisines.",
  currency: '₹',
  heroBadge: 'Mango Orchard • 100+ Trees • Families & Kids',
  heroTitle: "Let's Be Your Host for Exotic Cuisines",
  heroSubtitle:
    'Ideal for families & kids with ample privacy — set inside a mango orchard of 100+ trees serving Indian, Chinese, Mughlai, Tandooris, and Sweets.',
  heroImage: '/WhatsApp%20Image%202026-11-28%20at%2012.15.38%20PM.jpeg',
  heroVideo: '/videos/hero.mp4',
  aboutTitle: 'Welcome to Moon Light The Farm Retreat',
  aboutDescription:
    'Moon Light The Farm Retreat is a beautiful eco-friendly destination where nature, comfort, and togetherness come together. Surrounded by a peaceful village atmosphere and natural greenery, it offers a refreshing escape from the hustle and bustle of everyday life.',
  aboutSecondary:
    'Whether you are planning a family outing, a birthday celebration, an anniversary, a picnic, or a special get-together, our retreat provides a welcoming space for memorable moments. Enjoy quality time with your loved ones in a calm and relaxing environment. From intimate gatherings to special occasions, we make every visit feel special. Come, unwind, celebrate, and create beautiful memories with us at Moon Light The Farm Retreat.',
  aboutImage: '/aboutus.png',
  stats: [
    { label: 'Mango Trees', value: '100+' },
    { label: 'Party & Farm Stay', value: 'All-in-1' },
    { label: 'Family Friendly', value: '4.9 ★' },
  ],
  phone: '+91 62079 52009',
  whatsappNumber: '916207952009',
  email: 'moonlightthefarmretreat@gmail.com',
  address: 'Lalokitta, Rampur, Via- Mathurapur, District- Bhagalpur (Bihar) Pin- 813222',
  openingHours: [
    { days: 'Mon – Thu', hours: '10:00 AM – 10:00 PM' },
    { days: 'Fri – Sun', hours: '10:00 AM – 11:00 PM' },
    { days: 'Events & Stay', hours: 'Open by Booking' },
  ],
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Moon+Light+The+Farm+Retreat,+Ram+Pur,+Nayachak,+Bihar+813222&z=15&output=embed',
  directionsUrl:
    'https://www.google.com/maps/place/Moon+Light+The+Farm+Retreat/@25.2774161,87.3043579,17z/data=!4m6!3m5!1s0x39f01395183d6075:0xff1361c6f20f654f!8m2!3d25.2811097!4d87.3132443!16s%2Fg%2F11lp0p_mth?hl=en',
  instagramUrl: 'https://instagram.com',
  facebookUrl: 'https://facebook.com',
};

export const MENU_CATEGORIES = [
  'Light Moments',
  'Truly Light',
  'Ready To Eat',
  'Main Course',
  'Indian Breads',
  'Desserts',
];

// Dish-specific food photography URLs
const IMG_ROLL =
  'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80';
const IMG_MOMO =
  'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80';
const IMG_CHICKEN_STARTER =
  'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80';
const IMG_CHICKEN_TIKKA =
  'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80';
const IMG_BURGER =
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80';
const IMG_FRIES =
  'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=800&q=80';
const IMG_SANDWICH =
  'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80';
const IMG_PAV_BHAJI =
  'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80';
const IMG_PANEER_TIKKA =
  'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80';
const IMG_WHITE_PASTA =
  'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80';
const IMG_NOODLES =
  'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80';
const IMG_DAL_RICE =
  'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80';
const IMG_CHICKEN_CURRY =
  'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80';
const IMG_MUTTON_CURRY =
  'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80';
const IMG_MIX_VEG =
  'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80';
const IMG_PANEER_CURRY =
  'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80';
const IMG_ROTI =
  'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80';
const IMG_GULAB_JAMUN = '/gulab-jamun.jpg';
const IMG_RASMALAI = '/rasmalai.jpg';
const IMG_RASGULLA = '/rasgulla.jpg';
const IMG_NONVEG =
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80';

export const INITIAL_MENU_ITEMS = [
  // Light Moments — Non-Veg
  { id: 'lm1', name: 'Egg Roll', category: 'Light Moments', price: 50, description: 'Classic flaky paratha wrap stuffed with spiced egg and crisp onions.', image: '/eggroll.webp', isVeg: false, featured: false, inStock: true },
  { id: 'lm2', name: 'Chicken Momo', category: 'Light Moments', price: 60, description: 'Steamed dumplings filled with juicy minced chicken, served with spicy chutney.', image: IMG_MOMO, isVeg: false, featured: false, inStock: true },
  { id: 'lm3', name: 'Chicken Roll', category: 'Light Moments', price: 90, description: 'Char-grilled chicken strips wrapped in warm paratha with mint sauce.', image: IMG_ROLL, isVeg: false, featured: false, inStock: true },
  { id: 'lm4', name: 'Chicken Chilly', category: 'Light Moments', price: 150, description: 'Crispy chicken tossed in fiery Indo-Chinese garlic, soy, and capsicum sauce.', image: '/maincourse/chicken-chili.webp', isVeg: false, featured: false, inStock: true },
  { id: 'lm5', name: 'Chicken Tikka', category: 'Light Moments', price: 150, description: 'Tender boneless chicken marinated in yogurt & spices, roasted in tandoor.', image: '/maincourse/chicken-tikka-kebab-recipe.webp', isVeg: false, featured: false, inStock: true },
  { id: 'lm6', name: 'Chicken Seek Kebab', category: 'Light Moments', price: 180, description: 'Skewered minced chicken kebabs seasoned with herbs and smoky spices.', image: IMG_CHICKEN_TIKKA, isVeg: false, featured: false, inStock: true },
  { id: 'lm7', name: 'Chicken Lolypop', category: 'Light Moments', price: 200, description: 'Crispy drumettes glazed in tangy Schezwan-garlic sauce.', image: IMG_CHICKEN_STARTER, isVeg: false, featured: false, inStock: true },
  { id: 'lm8', name: 'Tandoori Chicken', category: 'Light Moments', price: 300, description: 'Whole-spiced chicken roasted over charcoal embers with mint chutney.', image: IMG_NONVEG, isVeg: false, featured: true, inStock: true },

  // Light Moments — Veg
  { id: 'lm9', name: 'Momo', category: 'Light Moments', price: 30, description: 'Steamed vegetable dumplings served with fiery red chilli garlic dip.', image: '/dish.jpg', isVeg: true, featured: true, inStock: true },
  { id: 'lm10', name: 'Veg. Roll', category: 'Light Moments', price: 40, description: 'Spiced mixed-veggie stuffing rolled in a golden pan-tossed paratha.', image: '/vegroll.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm11', name: 'French Fry', category: 'Light Moments', price: 50, description: 'Golden crisp potato fries lightly dusted with house seasoning.', image: IMG_FRIES, isVeg: true, featured: false, inStock: true },
  { id: 'lm12', name: 'Pav Bhaji', category: 'Light Moments', price: 50, description: 'Buttery spiced vegetable mash served with toasted soft pav buns.', image: IMG_PAV_BHAJI, isVeg: true, featured: false, inStock: true },
  { id: 'lm13', name: 'Veg. Burger', category: 'Light Moments', price: 50, description: 'Crispy vegetable patty layered with lettuce, tomato, and creamy dressing.', image: IMG_BURGER, isVeg: true, featured: false, inStock: true },
  { id: 'lm14', name: 'Sandwich', category: 'Light Moments', price: 50, description: 'Freshly toasted sandwich filled with seasoned vegetables and chutney.', image: IMG_SANDWICH, isVeg: true, featured: false, inStock: true },
  { id: 'lm15', name: 'Paneer Roll', category: 'Light Moments', price: 60, description: 'Soft spiced paneer cubes wrapped in warm paratha with house sauces.', image: '/paneerroll.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm16', name: 'Cheese Burger', category: 'Light Moments', price: 60, description: 'Crispy patty topped with melted cheese slice and tangy house sauce.', image: IMG_BURGER, isVeg: true, featured: false, inStock: true },
  { id: 'lm17', name: 'Paneer Burger', category: 'Light Moments', price: 70, description: 'Grilled spiced paneer patty with crisp veggies in a toasted bun.', image: IMG_BURGER, isVeg: true, featured: false, inStock: true },
  { id: 'lm18', name: 'Chilly Potato', category: 'Light Moments', price: 80, description: 'Crispy potato fingers wok-tossed in spicy chilli-garlic sauce.', image: '/maincourse/chili-potato.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm19', name: 'Honey Chilly Potato', category: 'Light Moments', price: 80, description: 'Sweet and spicy crispy potatoes glazed with honey and sesame seeds.', image: '/maincourse/honey-chilli-potato.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm20', name: 'Onion Pakoda', category: 'Light Moments', price: 80, description: 'Crunchy gram-flour onion fritters served hot with green chutney.', image: '/maincourse/crispy-kanda-bhaji-bhajji-pyaj-pakode-fried-onion-pakora-delicious-street-food-from-india_466689-73024.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm21', name: 'Paneer Pakoda', category: 'Light Moments', price: 100, description: 'Golden batter-fried cottage cheese slices spiced with ajwain and chaat masala.', image: '/maincourse/paneerpakoda.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm22', name: 'Paneer Tikka', category: 'Light Moments', price: 150, description: 'Charcoal-grilled cottage cheese cubes marinated in hung curd and spices.', image: '/maincourse/peneertikka.webp', isVeg: true, featured: true, inStock: true },
  { id: 'lm23', name: 'Paneer Chilly', category: 'Light Moments', price: 150, description: 'Wok-tossed cottage cheese with bell peppers, onions, and spicy soy glaze.', image: '/maincourse/peneerchilli.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm24', name: 'Manchurian', category: 'Light Moments', price: 150, description: 'Crispy vegetable balls simmered in rich Indo-Chinese Manchurian gravy.', image: '/manchurian.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm25', name: 'White Sauce Pasta', category: 'Light Moments', price: 150, description: 'Creamy Alfredo-style pasta tossed with sweet corn, herbs, and cheese.', image: IMG_WHITE_PASTA, isVeg: true, featured: false, inStock: true },
  { id: 'lm26', name: 'Red Sauce Pasta', category: 'Light Moments', price: 150, description: 'Tangy tomato-basil arrabbiata pasta finished with oregano and parmesan.', image: '/redsaucepasta.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm27', name: 'Mushroom Chilly', category: 'Light Moments', price: 160, description: 'Crispy button mushrooms tossed in aromatic garlic-chilli sauce.', image: '/MushroomChilly.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm28', name: 'Baby Corn Chilly', category: 'Light Moments', price: 160, description: 'Crunchy golden baby corn stir-fried with peppers and spring onions.', image: '/BabyCornChilly.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm29', name: 'Paneer Finger Chilly', category: 'Light Moments', price: 160, description: 'Crisp paneer fingers tossed in signature spicy chilli-garlic glaze.', image: '/paneer-finger-chily.webp', isVeg: true, featured: false, inStock: true },
  { id: 'lm30', name: 'Sweet Corn Chilly', category: 'Light Moments', price: 160, description: 'Crispy fried golden sweet corn kernels tossed with chillies and herbs.', image: '/sweetcorn.webp', isVeg: true, featured: false, inStock: true },

  // Truly Light
  { id: 'tl1', name: 'Papdi Chaat', category: 'Truly Light', price: 30, description: 'Crisp wafers topped with spiced potatoes, chilled curd, and tangy chutneys.', image: '/maincourse/papdi-chaat-1.webp', isVeg: true, featured: false, inStock: true },
  { id: 'tl2', name: 'Dahi Vada', category: 'Truly Light', price: 40, description: 'Soft lentil dumplings soaked in creamy yogurt with tamarind & roasted cumin.', image: '/maincourse/dahiwada.webp', isVeg: true, featured: false, inStock: true },
  { id: 'tl3', name: 'Veg. Noodle', category: 'Truly Light', price: 40, description: 'Wok-tossed street-style noodles loaded with crunchy seasonal vegetables.', image: '/maincourse/vegnoodle.webp', isVeg: true, featured: false, inStock: true },
  { id: 'tl4', name: 'Poha', category: 'Truly Light', price: 50, description: 'Light flattened rice tempered with mustard seeds, curry leaves, and peanuts.', image: '/maincourse/poha.webp', isVeg: true, featured: false, inStock: true },
  { id: 'tl5', name: 'Paneer Noodle', category: 'Truly Light', price: 60, description: 'Stir-fried noodles tossed with soft spiced paneer cubes and veggies.', image: '/maincourse/paneernodle.webp', isVeg: true, featured: false, inStock: true },
  { id: 'tl6', name: 'Egg Noodle', category: 'Truly Light', price: 60, description: 'Savory wok-tossed noodles with scrambled egg and spring onions.', image: '/maincourse/eggnoodle.webp', isVeg: false, featured: false, inStock: true },
  { id: 'tl7', name: 'Chicken Noodle', category: 'Truly Light', price: 80, description: 'Smoky stir-fried noodles tossed with tender chicken strips and sauces.', image: '/maincourse/chicknNoodele.webp', isVeg: false, featured: false, inStock: true },
  { id: 'tl8', name: 'Hakka Noodle', category: 'Truly Light', price: 70, description: 'Stir-fried noodles with fresh veggies, flavourful spices & authentic taste.', image: IMG_NOODLES, isVeg: true, featured: false, inStock: true },

  // Ready To Eat
  { id: 'rte1', name: 'Rajma Chawal', category: 'Ready To Eat', price: 70, description: 'Homestyle slow-cooked red kidney beans curry served with steamed basmati rice.', image: '/maincourse/rajmachawal.webp', isVeg: true, featured: false, inStock: true },
  { id: 'rte2', name: 'Chhola Chawal', category: 'Ready To Eat', price: 70, description: 'Spiced Punjabi chickpea curry paired with fragrant steamed rice.', image: IMG_DAL_RICE, isVeg: true, featured: false, inStock: true },
  { id: 'rte3', name: 'Kadhi Chawal', category: 'Ready To Eat', price: 70, description: 'Tangy yogurt-besan curry with pakoras served over hot steamed rice.', image: '/maincourse/kdhichawal.webp', isVeg: true, featured: false, inStock: true },

  // Main Course — Non-Veg
  { id: 'mcn1', name: 'Chicken Curry', category: 'Main Course', price: 150, description: 'Homestyle spiced chicken simmered in rich onion-tomato gravy.', image: IMG_CHICKEN_CURRY, isVeg: false, featured: false, inStock: true },
  { id: 'mcn2', name: 'Chicken Masala', category: 'Main Course', price: 150, description: 'Succulent chicken pieces cooked in aromatic roasted masala.', image: IMG_NONVEG, isVeg: false, featured: false, inStock: true },
  { id: 'mcn3', name: 'Kadhai Chicken', category: 'Main Course', price: 150, description: 'Chicken tossed with bell peppers, onions, and crushed coriander seeds.', image: '/kadhai-chicken.jpg', isVeg: false, featured: false, inStock: true },
  { id: 'mcn4', name: 'Chicken Handi', category: 'Main Course', price: 150, description: 'Slow-cooked earthen pot chicken with rich Mughlai spices.', image: '/chicken-handi.jpg', isVeg: false, featured: false, inStock: true },
  { id: 'mcn5', name: 'Butter Chicken', category: 'Main Course', price: 150, description: 'Tandoori chicken simmered in velvety tomato-butter makhani gravy.', image: '/dish3.png', isVeg: false, featured: true, inStock: true },
  { id: 'mcn6', name: 'Chicken Dopyaja', category: 'Main Course', price: 150, description: 'Tender chicken cooked with double caramelized onions and whole spices.', image: '/maincourse/chicken-dopiaza.webp', isVeg: false, featured: false, inStock: true },
  { id: 'mcn7', name: 'Chicken Kolhapuri', category: 'Main Course', price: 150, description: 'Fiery Maharashtrian-style chicken curry with roasted red chillies.', image: '/maincourse/kolhapuri-chicken-curry-9.webp', isVeg: false, featured: false, inStock: true },
  { id: 'mcn8', name: 'Jungli Chicken', category: 'Main Course', price: 200, description: 'Rustic smoky chicken preparation with bold country-style spices.', image: '/maincourse/tajuglichika.webp', isVeg: false, featured: false, inStock: true },
  { id: 'mcn9', name: 'Mutton Curry', category: 'Main Course', price: 250, description: 'Slow-braised tender mutton in traditional spiced gravy.', image: IMG_MUTTON_CURRY, isVeg: false, featured: false, inStock: true },
  { id: 'mcn10', name: 'Mutton Masala', category: 'Main Course', price: 250, description: 'Rich, thick-gravy mutton cooked with freshly ground garam masala.', image: '/maincourse/muttonmasala.webp', isVeg: false, featured: false, inStock: true },
  { id: 'mcn11', name: 'Mutton Rogan Josh', category: 'Main Course', price: 250, description: 'Kashmiri-style braised mutton infused with aromatic spices.', image: '/dish2.jpg', isVeg: false, featured: true, inStock: true },
  { id: 'mcn12', name: 'Mutton Korma', category: 'Main Course', price: 250, description: 'Royal Mughlai mutton simmered in cashew, yogurt, and saffron gravy.', image: IMG_MUTTON_CURRY, isVeg: false, featured: false, inStock: true },
  { id: 'mcn13', name: 'Mutton Ishtu', category: 'Main Course', price: 250, description: 'Slow-cooked mutton stew with whole spices and caramelized onions.', image: '/chicken-handi.jpg', isVeg: false, featured: false, inStock: true },
  { id: 'mcn14', name: 'Jungli Mutton', category: 'Main Course', price: 300, description: 'Signature rustic mutton slow-cooked with smoky spices.', image: IMG_NONVEG, isVeg: false, featured: false, inStock: true },
  { id: 'mcn15', name: 'Handi Mutton', category: 'Main Course', price: 280, description: 'Slow-cooked earthen pot mutton simmered in rich aromatic spices.', image: '/handi-mutton.jpg', isVeg: false, featured: true, inStock: true },

  // Main Course — Veg
  { id: 'mcv1', name: 'Dal Tadka/Fry', category: 'Main Course', price: 80, description: 'Yellow lentils tempered with ghee, cumin, garlic, and red chilli.', image: IMG_DAL_RICE, isVeg: true, featured: false, inStock: true },
  { id: 'mcv2', name: 'Hot Punjabi Tadka', category: 'Main Course', price: 100, description: 'Spicy dhaba-style lentils finished with sizzling butter tadka.', image: '/dal-makhni.jpg', isVeg: true, featured: false, inStock: true },
  { id: 'mcv3', name: 'Veg Kofta', category: 'Main Course', price: 150, description: 'Crispy vegetable dumplings simmered in spiced onion-tomato gravy.', image: '/dum-aloo.jpg', isVeg: true, featured: false, inStock: true },
  { id: 'mcv4', name: 'Malai Kofta', category: 'Main Course', price: 150, description: 'Soft paneer-potato dumplings in a rich creamy cashew gravy.', image: '/malai-kofta.jpg', isVeg: true, featured: false, inStock: true },
  { id: 'mcv5', name: 'Mix Veg', category: 'Main Course', price: 150, description: 'Seasonal garden vegetables sautéed with aromatic Indian spices.', image: IMG_MIX_VEG, isVeg: true, featured: false, inStock: true },
  { id: 'mcv6', name: 'Dal Makhni', category: 'Main Course', price: 150, description: 'Slow-simmered black lentils enriched with butter and cream.', image: '/dal-makhni.jpg', isVeg: true, featured: false, inStock: true },
  { id: 'mcv7', name: 'Paneer Masala', category: 'Main Course', price: 150, description: 'Soft cottage cheese cubes cooked in classic spiced masala gravy.', image: IMG_PANEER_TIKKA, isVeg: true, featured: false, inStock: true },
  { id: 'mcv8', name: 'Butter Paneer Masala', category: 'Main Course', price: 150, description: 'Paneer cubes simmered in rich buttery tomato makhani sauce.', image: IMG_PANEER_CURRY, isVeg: true, featured: false, inStock: true },
  { id: 'mcv9', name: 'Paneer Dopyaja', category: 'Main Course', price: 150, description: 'Cottage cheese tossed with double onions and whole spices.', image: '/paneer-handi.jpg', isVeg: true, featured: false, inStock: true },
  { id: 'mcv10', name: 'Matar Paneer', category: 'Main Course', price: 150, description: 'Green peas and soft paneer in a homestyle spiced tomato gravy.', image: '/matar-paneer.jpg', isVeg: true, featured: false, inStock: true },
  { id: 'mcv11', name: 'Sahi Paneer', category: 'Main Course', price: 150, description: 'Royal Mughlai paneer in a silky cashew and saffron gravy.', image: '/malai-kofta.jpg', isVeg: true, featured: false, inStock: true },
  { id: 'mcv12', name: 'Kadhai Paneer', category: 'Main Course', price: 150, description: 'Paneer stir-fried with capsicum, onions, and kadhai spices.', image: '/kadhai-paneer.jpg', isVeg: true, featured: false, inStock: true },
  { id: 'mcv13', name: 'Paneer Handi', category: 'Main Course', price: 150, description: 'Creamy handi-cooked paneer infused with roasted spices.', image: '/paneer-handi.jpg', isVeg: true, featured: false, inStock: true },
  { id: 'mcv14', name: 'Paneer Kolhapuri', category: 'Main Course', price: 150, description: 'Spicy Kolhapuri-style paneer curry with roasted spices.', image: IMG_PANEER_CURRY, isVeg: true, featured: false, inStock: true },
  { id: 'mcv15', name: 'Mushroom Masala', category: 'Main Course', price: 160, description: 'Fresh button mushrooms cooked in rich onion-tomato masala.', image: '/MushroomChilly.webp', isVeg: true, featured: false, inStock: true },
  { id: 'mcv16', name: 'Mushroom Kadhai', category: 'Main Course', price: 160, description: 'Mushrooms tossed with bell peppers and freshly crushed kadhai masala.', image: IMG_MIX_VEG, isVeg: true, featured: false, inStock: true },
  { id: 'mcv17', name: 'Kashmiri Dum Aloo', category: 'Main Course', price: 170, description: 'Baby potatoes slow-cooked in aromatic Kashmiri spiced gravy.', image: '/dum-aloo.jpg', isVeg: true, featured: false, inStock: true },

  // Indian Breads
  { id: 'ib1', name: 'Tava Roti', category: 'Indian Breads', price: 7, description: 'Freshly puffed whole-wheat flatbread cooked on iron griddle.', image: IMG_ROTI, isVeg: true, featured: false, inStock: true },
  { id: 'ib2', name: 'Butter Tava Roti', category: 'Indian Breads', price: 10, description: 'Warm whole-wheat tava roti brushed with melted butter.', image: '/buttertavaroti.webp', isVeg: true, featured: false, inStock: true },
  { id: 'ib3', name: 'Tandoori Roti', category: 'Indian Breads', price: 10, description: 'Crisp clay-oven baked whole-wheat roti.', image: '/tadooriroti.webp', isVeg: true, featured: false, inStock: true },
  { id: 'ib4', name: 'Naan', category: 'Indian Breads', price: 20, description: 'Soft, pillowy leavened flatbread baked in tandoor.', image: '/naan.webp', isVeg: true, featured: false, inStock: true },
  { id: 'ib5', name: 'Butter Naan', category: 'Indian Breads', price: 25, description: 'Classic tandoori naan generously brushed with butter.', image: '/butternana.webp', isVeg: true, featured: false, inStock: true },
  { id: 'ib6', name: 'Garlic Naan', category: 'Indian Breads', price: 30, description: 'Tandoori naan topped with roasted garlic, coriander, and butter.', image: '/garlicnaan.webp', isVeg: true, featured: false, inStock: true },

  // Desserts
  { id: 'des1', name: 'Sponge Rasgulla', category: 'Desserts', price: 12, description: 'Soft, spongy cottage cheese dumplings in light sugar syrup.', image: IMG_RASGULLA, isVeg: true, featured: false, inStock: true },
  { id: 'des2', name: 'Hot Gulab Jamun', category: 'Desserts', price: 15, description: 'Warm golden khoya dumplings soaked in cardamom-rose syrup.', image: IMG_GULAB_JAMUN, isVeg: true, featured: false, inStock: true },
  { id: 'des3', name: 'Rasmalai', category: 'Desserts', price: 25, description: 'Chilled malai patties soaked in saffron-pistachio thickened milk.', image: IMG_RASMALAI, isVeg: true, featured: false, inStock: true },
];

export const INITIAL_OFFERS = [
  {
    id: 'o1',
    title: 'Family Orchard Feast',
    subtitle: '15% OFF Group Dining',
    badge: '15% OFF',
    promoCode: 'ORCHARD15',
    validUntil: 'Orders above ₹1,499',
    description:
      'Enjoy 15% off on family dining across Indian, Chinese, Mughlai & Tandoori platters amidst the mango orchard.',
    image: '/gal4.jpg',
    active: true,
  },
  {
    id: 'o2',
    title: 'Birthday & Anniversary Venue',
    subtitle: 'Custom Decor & Catering',
    badge: 'CELEBRATIONS',
    promoCode: 'CELEBRATE',
    validUntil: 'Advance Booking',
    description:
      'Dedicated private lawn & party spaces for Birthdays, Anniversaries, and Destination Marriages with custom menus.',
    image: '/gal19.jpeg',
    active: true,
  },
  {
    id: 'o3',
    title: 'Tandoori & Noodle Combo',
    subtitle: 'Prepaid Home Delivery',
    badge: 'UP TO 10 KM',
    promoCode: 'DELIVER10',
    validUntil: 'Prepaid Orders (T&C)',
    description:
      'Order your favourite Light Moments, Truly Light & Ready To Eat dishes delivered up to 10 km from the venue.',
    image: IMG_CHICKEN_TIKKA,
    active: true,
  },
  {
    id: 'o4',
    title: 'Buy 4 Get 1 Free — Noodles & Rolls',
    subtitle: 'Order 4, Get 5',
    badge: 'FREE OFFER',
    promoCode: 'GET5FREE',
    validUntil: 'Limited Period Offer',
    description:
      'Order 4 Veg Noodles & Get 5, or Order 4 Egg Rolls & Get 5 — more value for family & friends.',
    image: IMG_NOODLES,
    active: true,
  },
  {
    id: 'o5',
    title: 'Buy 3 Get 1 Free — Masala Specials',
    subtitle: 'Order 3, Get 4',
    badge: 'FREE OFFER',
    promoCode: 'MASALA4',
    validUntil: 'Limited Period Offer',
    description:
      'Order 3 Paneer Masala, Chicken Masala, or Mutton Masala & Get 4 plates at no extra cost.',
    image: IMG_NONVEG,
    active: true,
  },
];

export const INITIAL_GALLERY = [
  { id: 'g1', title: 'Moon Light Orchard Retreat', category: 'Ambience', image: '/gal1.jpg' },
  { id: 'g2', title: 'Evening Dining Lawn', category: 'Ambience', image: '/gal2.jpg' },
  { id: 'g3', title: 'Garden Seating Area', category: 'Ambience', image: '/gal3.jpg' },
  { id: 'g4', title: 'Signature Dish Spread', category: 'Food', image: '/gal4.jpg' },
  { id: 'g5', title: 'Celebration & Gathering Space', category: 'Events', image: '/gal5.jpg' },
  { id: 'g6', title: 'Mango Orchard View', category: 'Ambience', image: '/gal6.jpg' },
  { id: 'g7', title: 'Freshly Prepared Delicacies', category: 'Food', image: '/gal7.jpg' },
  { id: 'g8', title: 'Family Dining Experience', category: 'Events', image: '/gal8.jpg' },
  { id: 'g9', title: 'Moonlit Farm Ambience', category: 'Ambience', image: '/gal9.jpg' },
  { id: 'g10', title: 'Exotic Platter', category: 'Food', image: '/gal10.jpg' },
  { id: 'g11', title: 'Party & Event Lawn', category: 'Events', image: '/gal11.jpg' },
  { id: 'g12', title: 'Orchard Pathway', category: 'Ambience', image: '/gal12.jpg' },
  { id: 'g13', title: 'Tandoor & Curry Specials', category: 'Food', image: '/gal13.jpg' },
  { id: 'g14', title: 'Outdoor Celebration Setup', category: 'Events', image: '/gal14.jpg' },
  { id: 'g15', title: 'Evening Lights at Moon Light', category: 'Ambience', image: '/gal15.jpg' },
  { id: 'g16', title: 'Orchard Lawn Gathering', category: 'Events', image: '/gal16.jpeg' },
  { id: 'g17', title: 'Garden Dining Ambience', category: 'Ambience', image: '/gal17.jpeg' },
  { id: 'g18', title: 'Family Retreat Seating', category: 'Ambience', image: '/gal18.jpeg' },
  { id: 'g19', title: 'Celebration Night View', category: 'Events', image: '/gal19.jpeg' },
  { id: 'g20', title: 'Moon Light Farm Moments', category: 'Ambience', image: '/gal20.jpeg' },
];

export const GALLERY_VIDEOS = [
  { id: 'v1', title: 'Orchard Walkthrough', category: 'Ambience', src: '/videos/v1.mp4' },
  { id: 'v2', title: 'Evening Lights & Seating', category: 'Ambience', src: '/videos/v2.mp4' },
  { id: 'v3', title: 'Celebration Moments', category: 'Events', src: '/videos/v3.mp4' },
  { id: 'v4', title: 'Family Dining Lawn', category: 'Ambience', src: '/videos/v4.mp4' },
  { id: 'v5', title: 'Mango Orchard Breeze', category: 'Ambience', src: '/videos/v5.mp4' },
  { id: 'v6', title: 'Party & Event Setup', category: 'Events', src: '/videos/v6.mp4' },
  { id: 'v7', title: 'Kitchen & Platter Highlights', category: 'Food', src: '/videos/v7.mp4' },
  { id: 'v8', title: 'Night View at Moon Light', category: 'Ambience', src: '/videos/v8.mp4' },
  { id: 'v9', title: 'Birthday Celebration', category: 'Events', src: '/videos/v9.mp4' },
  { id: 'v10', title: 'Retreat Garden Tour', category: 'Ambience', src: '/videos/v10.mp4' },
  { id: 'v11', title: 'Family Gathering', category: 'Events', src: '/videos/v11.mp4' },
  { id: 'v12', title: 'Orchard Dining Experience', category: 'Ambience', src: '/videos/v12.mp4' },
  { id: 'v13', title: 'Evening Lanterns & Lawns', category: 'Ambience', src: '/videos/v13.mp4' },
  { id: 'v15', title: 'Weekend Vibes', category: 'Ambience', src: '/videos/v15.mp4' },
  { id: 'v16', title: 'Wedding & Reception Space', category: 'Events', src: '/videos/v16.mp4' },
  { id: 'v17', title: 'Moon Light Memories', category: 'Ambience', src: '/videos/v17.mp4' },
];

export const INITIAL_INQUIRIES = [
  {
    id: 'inq1',
    name: 'Sophia Bennett',
    phone: '+1 555-892-1104',
    guests: '4 Guests',
    date: '2026-12-05',
    message: 'Looking to book a corner table for an anniversary dinner around 7:30 PM.',
    status: 'Pending',
    createdAt: '2026-11-30T09:15:00.000Z',
  },
];

