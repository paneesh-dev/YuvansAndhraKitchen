/**
 * Yuvan's Andhra Kitchen — Official Product Catalogue & INR Pricing
 *
 * Prices updated directly from Yuvan's Andhra Kitchen Price Sheet (250g, 500g, 1kg in INR).
 * Edit any product's `prices` object below to adjust rates anytime.
 */

export const WEIGHT_OPTIONS = ['250g', '500g', '1kg'];

export const BRAND_INFO = {
  name: "Yuvan's Andhra Kitchen",
  tagline: 'Traditional Taste. Homemade Love.',
  secondaryTagline: 'Hot Rice + Ghee + Our Podi = Heaven!',
  phoneDisplay: '+91-8431477902',
  whatsappNumber: '918431477902',
  email: 'yuvansandhrakitchen@gmail.com',
  location: 'Bengaluru',
};

export const COLLECTIONS = [
  {
    id: 'pickles',
    title: 'Traditional Pickles',
    subtitle: 'Sun-Cured Heritage Pachadis',
    description:
      'Authentic vegetarian Andhra pickles handcrafted in small batches using sun-dried Guntur chillies, cold-pressed sesame oil, and heirloom family recipes.',
  },
  {
    id: 'podis',
    title: 'Traditional Podis',
    subtitle: 'Hot Rice + Ghee + Our Podi = Heaven!',
    description:
      'Slow-roasted lentil, nut, sesame, and aromatic leaf powders coarsely ground for everyday comfort with steaming hot rice, idli, and dosa.',
  },
  {
    id: 'non-veg',
    title: 'Non-Veg Specials',
    subtitle: 'Konaseema Tastes • Fiery Andhra Spice',
    description:
      'Fiery Andhra Spice • Tender Meat • Homemade Masala. Made fresh on your order and delivered within 2 days with zero preservatives.',
  },
];

export const PRODUCTS = [
  // =========================================================================
  // COLLECTION A: TRADITIONAL VEG PICKLES (12)
  // =========================================================================
  {
    id: 'mango-avakaya',
    slug: 'mango-pickle-avakaya',
    name: 'Mango Pickle',
    teluguName: 'Avakaya',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Medium-Hot',
    shortDescription:
      'Crisp raw mango cubes cured in mustard powder, Guntur red chilli, fenugreek, and pure gingelly oil.',
    description:
      'Our signature Andhra Avakaya is prepared with hand-cut farm-fresh raw mangoes, freshly ground mustard flour, sun-cured Guntur chilli powder, whole garlic pods, and cold-pressed sesame oil. Aged naturally for deep, tangy-spicy richness.',
    ingredients: [
      'Raw Sour Mangoes',
      'Guntur Red Chilli Powder',
      'Mustard Powder (Avapindi)',
      'Cold-Pressed Sesame Oil',
      'Fenugreek Seeds',
      'Whole Garlic Pods',
      'Crystal Sea Salt',
    ],
    pairingNote: 'Best enjoyed with steaming hot white rice and a spoonful of pure cow ghee, or alongside curd rice.',
    storageInstructions:
      'Store in a clean, dry ceramic bharani or airtight glass jar away from moisture. Always use a dry spoon.',
    deliveryInfo: 'Freshly packed in leak-proof food-grade jars. Dispatched from Bengaluru across India.',
    image: '/images/pickles/mango-avakaya.jpg',
    gallery: [
      '/images/pickles/mango-avakaya.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/hero-andhra-feast.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 245, '500g': 445, '1kg': 830 },
  },
  {
    id: 'gongura-pickle',
    slug: 'gongura-pickle',
    name: 'Gongura Pickle',
    teluguName: 'Gongura Pachadi',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Hot',
    shortDescription:
      'Tangy red-stemmed Andhra sorrel leaves slow-cooked and tempered with roasted garlic, chillies, and sesame oil.',
    description:
      'Known as the pride of Andhra cuisine, our Gongura Pickle blends tender sun-wilted sorrel leaves with roasted red chillies, coriander, cumin, and generous garlic tempering in pure sesame oil for an unmistakable tangy punch.',
    ingredients: [
      'Fresh Red-Stemmed Gongura Leaves',
      'Dried Guntur Red Chillies',
      'Garlic Cloves',
      'Mustard & Cumin Seeds',
      'Fenugreek Powder',
      'Cold-Pressed Sesame Oil',
      'Sea Salt',
    ],
    pairingNote: 'Mix into hot steamed rice with ghee and finely chopped raw onions, or pair with ragi sangati.',
    storageInstructions:
      'Keep tightly sealed in a cool, dry place. Always scoop with a completely dry spoon.',
    deliveryInfo: 'Prepared in small homemade batches and securely sealed for transit.',
    image: '/images/pickles/gongura-pickle.jpg',
    gallery: [
      '/images/pickles/gongura-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 205, '500g': 379, '1kg': 699 },
  },
  {
    id: 'tomato-pickle',
    slug: 'tomato-pickle',
    name: 'Tomato Pickle',
    teluguName: 'Tomato Nilava Pachadi',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Medium',
    shortDescription:
      'Sun-ripened country tomatoes slow-simmered with tamarind, roasted mustard, curry leaves, and garlic tempering.',
    description:
      'Ripe country tomatoes are sun-dried and slow-cooked with seedless tamarind, fiery chilli spice, and fragrant garlic-curry leaf tempering until rich, jammy, and deeply aromatic.',
    ingredients: [
      'Country Tomatoes',
      'Aged Tamarind',
      'Guntur Red Chilli Powder',
      'Garlic & Curry Leaves',
      'Mustard & Fenugreek Seeds',
      'Sesame Oil',
      'Turmeric & Salt',
    ],
    pairingNote: 'Versatile everyday favourite — pairs wonderfully with hot rice, dosa, idli, chapati, and upma.',
    storageInstructions:
      'Store in an airtight glass or ceramic jar. Refrigerate after opening for extended freshness.',
    deliveryInfo: 'Sealed fresh without artificial preservatives. Dispatched from Bengaluru.',
    image: '/images/pickles/tomato-pickle.jpg',
    gallery: [
      '/images/pickles/tomato-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 185, '500g': 349, '1kg': 649 },
  },
  {
    id: 'lemon-pickle',
    slug: 'lemon-nimmakaya-pickle',
    name: 'Lemon Pickle',
    teluguName: 'Nimmakaya Pachadi',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Medium',
    shortDescription:
      'Juicy sun-matured country lemons cured in rock salt, turmeric, Guntur red chilli, and fenugreek tempering.',
    description:
      'Handpicked thin-skinned country lemons are sun-cured naturally in sea salt until tender, then tossed with vibrant red chilli powder, turmeric, and aromatic mustard-fenugreek tempering.',
    ingredients: [
      'Fresh Country Lemons',
      'Guntur Red Chilli Powder',
      'Turmeric Powder',
      'Fenugreek & Mustard Seeds',
      'Cold-Pressed Sesame Oil',
      'Crystal Sea Salt',
    ],
    pairingNote: 'Refreshing with curd rice, khichdi, steamed rice & dal, or parathas.',
    storageInstructions:
      'Keep in a clean, dry glass or ceramic jar away from moisture.',
    deliveryInfo: 'Naturally sun-cured with zero synthetic preservatives.',
    image: '/images/pickles/lemon-pickle.jpg',
    gallery: [
      '/images/pickles/lemon-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 185, '500g': 349, '1kg': 649 },
  },
  {
    id: 'ginger-pickle',
    slug: 'ginger-pickle-allam',
    name: 'Ginger Pickle',
    teluguName: 'Allam Pachadi',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Medium',
    shortDescription:
      'Aromatic fresh ginger balanced with aged tamarind, organic jaggery, roasted urad dal, and red chillies.',
    description:
      'Zesty, sweet, spicy, and tangy all at once — authentic Andhra Allam Pachadi pairs freshly sautéed ginger root with caramelised jaggery, tamarind, roasted dals, and crispy curry leaf tempering.',
    ingredients: [
      'Fresh Young Ginger',
      'Tamarind',
      'Pure Cane Jaggery',
      'Dried Red Chillies',
      'Urad Dal & Chana Dal',
      'Mustard Seeds & Curry Leaves',
      'Sesame Oil',
    ],
    pairingNote: 'The quintessential accompaniment for pesarattu, idli, vada, dosa, and hot rice with ghee.',
    storageInstructions:
      'Store in an airtight container; refrigerate for best flavour retention up to 4 months.',
    deliveryInfo: 'Prepared fresh in small batches and shipped in sealed food-grade jars.',
    image: '/images/pickles/ginger-pickle.jpg',
    gallery: [
      '/images/pickles/ginger-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 185, '500g': 349, '1kg': 649 },
  },
  {
    id: 'amla-pickle',
    slug: 'usirikaya-amla-pickle',
    name: 'Amla Pickle',
    teluguName: 'Usirikaya Pachadi',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Medium-Hot',
    shortDescription:
      'Wholesome Indian gooseberries cured with mustard flour, Guntur chilli, fenugreek, and sesame oil.',
    description:
      'Rich in natural goodness, wild and farm-fresh Usirikaya (amla) are lightly steamed in sesame oil and steeped in traditional avakaya spices, turmeric, garlic, and roasted fenugreek.',
    ingredients: [
      'Fresh Indian Gooseberry (Usirikaya)',
      'Guntur Red Chilli Powder',
      'Mustard & Fenugreek Powder',
      'Garlic Cloves',
      'Turmeric & Sea Salt',
      'Cold-Pressed Sesame Oil',
    ],
    pairingNote: 'Savour with steamed rice and ghee or alongside curd rice for an immunity-rich meal.',
    storageInstructions:
      'Store in a cool, dry jar; use only a dry spoon.',
    deliveryInfo: 'Made in small seasonal batches without artificial preservatives.',
    image: '/images/pickles/amla-pickle.jpg',
    gallery: [
      '/images/pickles/amla-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 195, '500g': 359, '1kg': 669 },
  },
  {
    id: 'dosakaya-pickle',
    slug: 'dosakaya-pickle',
    name: 'Dosakaya Pickle',
    teluguName: 'Sambar Cucumber Avakaya',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Medium',
    shortDescription:
      'Crisp yellow Andhra cucumber cubes pickled with mustard paste, turmeric, red chillies, and sesame oil.',
    description:
      'A refreshing coastal Andhra staple made from firm, mildly tart yellow dosakaya cubes combined with freshly ground mustard, Guntur chilli, turmeric, and pure gingelly oil.',
    ingredients: [
      'Yellow Dosakaya (Sambar Cucumber)',
      'Guntur Red Chilli Powder',
      'Mustard Powder',
      'Turmeric & Fenugreek',
      'Garlic Cloves',
      'Cold-Pressed Sesame Oil',
      'Sea Salt',
    ],
    pairingNote: 'A comforting match with steaming rice, mudda pappu (plain dal), and ghee.',
    storageInstructions:
      'Store refrigerated in an airtight glass jar for best crunch and freshness.',
    deliveryInfo: 'Freshly prepared and hygienically packed for quick delivery.',
    image: '/images/pickles/dosakaya-pickle.jpg',
    gallery: [
      '/images/pickles/dosakaya-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 185, '500g': 349, '1kg': 649 },
  },
  {
    id: 'cauliflower-pickle',
    slug: 'cauliflower-pickle',
    name: 'Cauliflower Pickle',
    teluguName: 'Gobi Avakaya',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Medium-Hot',
    shortDescription:
      'Crunchy sun-dried cauliflower florets tossed in tangy lemon, mustard flour, Guntur chilli, and sesame oil.',
    description:
      'Firm white cauliflower florets are blanched, sun-dried to preserve their signature crunch, and coated with bright lemon juice, mustard powder, garlic, and aromatic Andhra chilli masala.',
    ingredients: [
      'Fresh Cauliflower Florets',
      'Fresh Lemon Juice',
      'Guntur Red Chilli Powder',
      'Mustard Flour',
      'Turmeric & Fenugreek',
      'Garlic Cloves',
      'Cold-Pressed Sesame Oil',
    ],
    pairingNote: 'Great with pappu annam (dal rice), curd rice, or khichdi.',
    storageInstructions:
      'Keep in a cool dry place or refrigerate in an airtight jar for prolonged crunch.',
    deliveryInfo: 'Made in crisp seasonal batches. Dispatched from Bengaluru.',
    image: '/images/pickles/cauliflower-pickle.jpg',
    gallery: [
      '/images/pickles/cauliflower-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 195, '500g': 359, '1kg': 669 },
  },
  {
    id: 'drumstick-pickle',
    slug: 'drumstick-pickle',
    name: 'Drumstick Pickle',
    teluguName: 'Munakkaya Pachadi',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Medium-Hot',
    shortDescription:
      'Tender fleshy drumstick pieces marinated in traditional Andhra avakaya spices, garlic, and pure sesame oil.',
    description:
      'Young, tender drumsticks are cut into bite-sized batons, gently sautéed in sesame oil, and marinated in a bold blend of mustard powder, red chilli, tamarind extract, and crushed garlic.',
    ingredients: [
      'Tender Green Drumsticks',
      'Guntur Chilli Powder',
      'Mustard Flour',
      'Tamarind Extract',
      'Garlic Cloves',
      'Fenugreek & Turmeric',
      'Sesame Oil',
    ],
    pairingNote: 'Delicious folded into warm rice with melted ghee or paired with crispy plain dosa.',
    storageInstructions:
      'Keep in a dry, airtight jar away from sunlight. Use a dry spoon only.',
    deliveryInfo: 'Made in small home-kitchen batches and packed securely for delivery.',
    image: '/images/pickles/drumstick-pickle.jpg',
    gallery: [
      '/images/pickles/drumstick-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 215, '500g': 420, '1kg': 749 },
  },
  {
    id: 'garlic-pickle',
    slug: 'garlic-pickle',
    name: 'Garlic Pickle',
    teluguName: 'Vellulli Avakaya',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Hot',
    shortDescription:
      'Plump whole peeled garlic cloves steeped in fiery Guntur chilli, mustard, fenugreek, and golden sesame oil.',
    description:
      'A classic delicacy from Andhra homes — whole peeled garlic cloves mellowed in tangy lemon-tamarind notes and bold mustard-chilli masala until tender and deeply flavourful.',
    ingredients: [
      'Whole Peeled Garlic Cloves',
      'Guntur Red Chilli Powder',
      'Mustard Powder',
      'Lemon Juice / Tamarind',
      'Roasted Fenugreek Powder',
      'Cold-Pressed Sesame Oil',
      'Sea Salt',
    ],
    pairingNote: 'Savour with steamed rice and ghee, curd rice, or stuffed parathas.',
    storageInstructions:
      'Keep cloves submerged in oil inside a clean airtight glass jar at cool room temperature.',
    deliveryInfo: 'Freshly jarred without synthetic preservatives. Ships from Bengaluru.',
    image: '/images/pickles/garlic-pickle.jpg',
    gallery: [
      '/images/pickles/garlic-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 215, '500g': 399, '1kg': 749 },
  },
  {
    id: 'red-chilli-pickle',
    slug: 'ripe-red-chilli-pickle-pandu-mirapakaya',
    name: 'Ripe Red Chilli Pickle',
    teluguName: 'Pandu Mirapakaya Pachadi',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Fiery',
    shortDescription:
      'Sun-cured plump ripe red chillies coarsely ground with aged tamarind, garlic, fenugreek, and sesame oil.',
    description:
      'Crafted when plump Guntur ripe red chillies are at peak sweetness and heat. Coarsely stone-ground with tamarind, turmeric, roasted fenugreek, and generous garlic tempering.',
    ingredients: [
      'Fresh Ripe Red Chillies',
      'Aged Seedless Tamarind',
      'Whole Garlic Cloves',
      'Mustard & Fenugreek Seeds',
      'Turmeric & Curry Leaves',
      'Cold-Pressed Sesame Oil',
      'Crystal Salt',
    ],
    pairingNote: 'Vibrant stirred into hot rice with ghee, or served with gongura pappu and curd rice.',
    storageInstructions:
      'Store in a dry glass or ceramic jar. Keep oil layer intact on top.',
    deliveryInfo: 'Prepared without artificial colours or preservatives.',
    image: '/images/pickles/red-chilli-pickle.jpg',
    gallery: [
      '/images/pickles/red-chilli-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 185, '500g': 349, '1kg': 649 },
  },
  {
    id: 'green-chilli-pickle',
    slug: 'green-chilli-pickle',
    name: 'Green Chilli Pickle',
    teluguName: 'Pachimirchi Pachadi',
    category: 'pickles',
    collectionName: 'Traditional Pickles',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Fiery',
    shortDescription:
      'Crisp spicy green chillies balanced with tangy tamarind, roasted mustard, fenugreek, and cold-pressed sesame oil.',
    description:
      'Fresh, glossy green chillies are sun-wilted and blended with aged tamarind, roasted fenugreek, mustard powder, turmeric, and aromatic sesame oil tempering for a bright, zesty kick.',
    ingredients: [
      'Fresh Spicy Green Chillies',
      'Aged Tamarind',
      'Mustard & Fenugreek Seeds',
      'Turmeric & Garlic',
      'Cold-Pressed Sesame Oil',
      'Sea Salt',
    ],
    pairingNote: 'Add a small spoonful to hot rice with ghee, pesarattu, or jowar roti.',
    storageInstructions:
      'Keep sealed in a cool dry place or refrigerate after opening.',
    deliveryInfo: 'Prepared fresh in small batches without preservatives.',
    image: '/images/pickles/green-chilli-pickle.jpg',
    gallery: [
      '/images/pickles/green-chilli-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 185, '500g': 349, '1kg': 649 },
  },

  // =========================================================================
  // COLLECTION B: TRADITIONAL PODIS (10)
  // =========================================================================
  {
    id: 'kandi-podi',
    slug: 'toor-dal-powder-kandi-podi',
    name: 'Toor Dal Powder',
    teluguName: 'Kandi Podi',
    category: 'podis',
    collectionName: 'Traditional Podis',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Mild-Medium',
    shortDescription:
      'Classic Andhra roasted lentil gunpowder made with golden toor dal, chana dal, cumin, and red chillies.',
    description:
      'The soul of every Telugu meal — slow-roasted toor dal, chana dal, moong dal, cumin, and dried red chillies ground into a warm, nutty, aromatic powder. Hot Rice + Ghee + Kandi Podi = Pure Heaven.',
    ingredients: [
      'Roasted Toor Dal',
      'Chana Dal & Moong Dal',
      'Guntur Dried Red Chillies',
      'Cumin Seeds',
      'Asafoetida (Hing)',
      'Sea Salt',
    ],
    pairingNote: 'Sprinkle generously over steaming hot rice and drizzle with melted pure cow ghee.',
    storageInstructions:
      'Keep in an airtight jar in a cool, dry cupboard. Best consumed within 4 months for peak aroma.',
    deliveryInfo: 'Freshly roasted and ground to order in small batches.',
    image: '/images/podis/kandi-podi.jpg',
    gallery: [
      '/images/podis/kandi-podi.jpg',
      '/images/gallery/rice-ghee-podi.jpg',
      '/images/hero-andhra-feast.jpg',
    ],
    prices: { '250g': 195, '500g': 355, '1kg': 679 },
  },
  {
    id: 'palli-podi',
    slug: 'peanut-powder-palli-podi',
    name: 'Peanut Powder',
    teluguName: 'Palli Podi',
    category: 'podis',
    collectionName: 'Traditional Podis',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Medium',
    shortDescription:
      'Dry-roasted crunchy peanuts blended with cumin, garlic, dried red chillies, and fragrant curry leaves.',
    description:
      'Rich, nutty roasted groundnuts pounded with red chillies, garlic cloves, cumin, and crisp curry leaves. Adds instant protein-rich crunch and Rayalaseema-Andhra depth to everyday meals.',
    ingredients: [
      'Dry-Roasted Peanuts',
      'Dried Red Chillies',
      'Roasted Garlic',
      'Cumin Seeds',
      'Curry Leaves',
      'Sea Salt',
    ],
    pairingNote: 'Toss with hot rice and ghee, sprinkle over stir-fried veggies, or serve with dosa and idli.',
    storageInstructions:
      'Store in an airtight container away from humidity to preserve roasted peanut crunch.',
    deliveryInfo: 'Freshly dry-roasted with zero added oil or preservatives.',
    image: '/images/podis/palli-podi.jpg',
    gallery: [
      '/images/podis/palli-podi.jpg',
      '/images/gallery/rice-ghee-podi.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 195, '500g': 355, '1kg': 679 },
  },
  {
    id: 'idli-karam-podi',
    slug: 'idli-chilli-powder-idli-karam-podi',
    name: 'Idli Chilli Powder',
    teluguName: 'Karam Podi / Idli Podi',
    category: 'podis',
    collectionName: 'Traditional Podis',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Medium-Hot',
    shortDescription:
      'Coarsely ground roasted urad dal, chana dal, sesame seeds, and red chillies — essential for fluffy idlis & dosas.',
    description:
      'Our classic breakfast gunpowder blends golden roasted lentils, toasted sesame seeds, asafoetida, and Guntur chillies for a crunchy, savoury-spicy finish on soft idlis and crispy dosas.',
    ingredients: [
      'Roasted Urad Dal',
      'Chana Dal',
      'Toasted Sesame Seeds',
      'Guntur Red Chillies',
      'Curry Leaves & Hing',
      'Sea Salt',
    ],
    pairingNote: 'Mix into a thick paste with melted ghee or cold-pressed gingelly oil alongside soft idlis.',
    storageInstructions:
      'Store in an airtight container in a cool, dry place.',
    deliveryInfo: 'Roasted fresh weekly for unmatched breakfast aroma.',
    image: '/images/podis/idli-karam-podi.jpg',
    gallery: [
      '/images/podis/idli-karam-podi.jpg',
      '/images/gallery/rice-ghee-podi.jpg',
      '/images/hero-andhra-feast.jpg',
    ],
    prices: { '250g': 185, '500g': 345, '1kg': 659 },
  },
  {
    id: 'karivepaku-podi',
    slug: 'curry-leaves-powder-karivepaku-podi',
    name: 'Curry Leaves Powder',
    teluguName: 'Karivepaku Podi',
    category: 'podis',
    collectionName: 'Traditional Podis',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Medium',
    shortDescription:
      'Aromatic shade-dried fresh curry leaves slow-roasted with urad dal, coriander, tamarind, and red chillies.',
    description:
      'Nutrient-dense, deeply fragrant Karivepaku Podi made from handpicked curry leaves dried carefully to lock in colour and aroma, roasted alongside lentils, tamarind, and cumin.',
    ingredients: [
      'Fresh Curry Leaves',
      'Urad Dal & Chana Dal',
      'Coriander & Cumin Seeds',
      'Dried Red Chillies',
      'Tamarind & Garlic',
      'Sea Salt',
    ],
    pairingNote: 'Mix the first two bites of hot rice with ghee and Karivepaku Podi, or dust over crispy dosa.',
    storageInstructions:
      'Store in an airtight jar away from direct light to keep its deep emerald aroma fresh.',
    deliveryInfo: 'Prepared in small batches with zero artificial flavours.',
    image: '/images/podis/karivepaku-podi.jpg',
    gallery: [
      '/images/podis/karivepaku-podi.jpg',
      '/images/gallery/rice-ghee-podi.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 195, '500g': 369, '1kg': 709 },
  },
  {
    id: 'vellulli-karam-podi',
    slug: 'garlic-chilli-powder-vellulli-karam-podi',
    name: 'Garlic Chilli Powder',
    teluguName: 'Vellulli / Garlic Podi',
    category: 'podis',
    collectionName: 'Traditional Podis',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Fiery',
    shortDescription:
      'Bold Guntur red chillies pounded with generous roasted garlic, cumin, and curry leaves for pure spice lovers.',
    description:
      'An iconic fiery Andhra table condiment — sun-dried red chillies ground coarsely with fragrant roasted garlic, cumin, and a whisper of coriander for an irresistible smoky kick.',
    ingredients: [
      'Guntur Red Chillies',
      'Fresh Roasted Garlic',
      'Cumin Seeds',
      'Coriander Seeds',
      'Curry Leaves',
      'Crystal Salt',
    ],
    pairingNote: 'Incredible with hot rice & ghee, crisp dosas, uttapam, or roasted baby potatoes.',
    storageInstructions:
      'Keep tightly sealed in a dry glass jar; keep away from moisture.',
    deliveryInfo: 'Freshly pounded to order and packed in airtight pouches/jars.',
    image: '/images/podis/vellulli-karam-podi.jpg',
    gallery: [
      '/images/podis/vellulli-karam-podi.jpg',
      '/images/gallery/rice-ghee-podi.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 205, '500g': 385, '1kg': 739 },
  },
  {
    id: 'nuvvula-podi',
    slug: 'sesame-powder-nuvvula-podi',
    name: 'Sesame Powder',
    teluguName: 'Nuvvula Podi',
    category: 'podis',
    collectionName: 'Traditional Podis',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Mild-Medium',
    shortDescription:
      'Toasted white & black sesame seeds ground with roasted cumin, garlic, and Guntur red chillies.',
    description:
      'Rich in natural calcium and deep nutty aroma, our Nuvvula Podi features slow-toasted sesame seeds pounded gently with roasted urad dal, red chillies, and cumin.',
    ingredients: [
      'Toasted Sesame Seeds (Nuvvulu)',
      'Dried Red Chillies',
      'Cumin Seeds',
      'Roasted Urad Dal',
      'Garlic Cloves',
      'Sea Salt',
    ],
    pairingNote: 'Delicious mixed into hot steamed rice with ghee, or tossed over steamed vegetables.',
    storageInstructions:
      'Store in a cool, airtight jar away from sunlight.',
    deliveryInfo: 'Freshly ground in small batches without added oils or preservatives.',
    image: '/images/podis/sesame-podi.jpg',
    gallery: [
      '/images/podis/sesame-podi.jpg',
      '/images/gallery/rice-ghee-podi.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 195, '500g': 355, '1kg': 679 },
  },
  {
    id: 'kobbari-podi',
    slug: 'coconut-powder-kobbari-podi',
    name: 'Coconut Powder',
    teluguName: 'Kobbari Podi',
    category: 'podis',
    collectionName: 'Traditional Podis',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Mild-Medium',
    shortDescription:
      'Golden toasted dry coconut grated and spiced with roasted chana dal, garlic, cumin, and red chillies.',
    description:
      'Fragrant dry copra roasted to a delicate golden hue and stone-ground with roasted gram, garlic, and red chillies. Mild, comforting, and rich in natural sweetness.',
    ingredients: [
      'Toasted Dry Coconut (Endu Kobbari)',
      'Roasted Gram (Putnalu)',
      'Dried Red Chillies',
      'Garlic & Cumin',
      'Curry Leaves',
      'Sea Salt',
    ],
    pairingNote: 'Mix with hot steamed rice and ghee, or sprinkle over sautéed beans and okra.',
    storageInstructions:
      'Keep sealed in a cool dry place or refrigerate for longer shelf life.',
    deliveryInfo: 'Zero artificial additives; freshly ground in small batches.',
    image: '/images/podis/kobbari-podi.jpg',
    gallery: [
      '/images/podis/kobbari-podi.jpg',
      '/images/gallery/rice-ghee-podi.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 185, '500g': 345, '1kg': 659 },
  },
  {
    id: 'munagaku-podi',
    slug: 'drumstick-leaves-powder-munagaku-podi',
    name: 'Drumstick Leaves Powder',
    teluguName: 'Munagaku Podi',
    category: 'podis',
    collectionName: 'Traditional Podis',
    isVeg: true,
    isBestseller: false,
    spiceLevel: 'Mild-Medium',
    shortDescription:
      'Wholesome shade-dried moringa (drumstick) leaves roasted with urad dal, cumin, garlic, and pepper.',
    description:
      'Traditional nourishment meets homemade taste — fresh drumstick leaves are shade-dried to preserve iron and vitamins, then roasted gently with lentils, black pepper, cumin, and mild red chillies.',
    ingredients: [
      'Shade-Dried Drumstick (Moringa) Leaves',
      'Urad Dal & Chana Dal',
      'Cumin & Black Pepper',
      'Garlic Cloves',
      'Dried Red Chillies',
      'Sea Salt',
    ],
    pairingNote: 'Ideal as a wholesome first-bite rice mix with warm ghee for kids and adults alike.',
    storageInstructions:
      'Store tightly sealed in a cool, dark cabinet away from moisture.',
    deliveryInfo: 'Homemade with farm-fresh moringa leaves and zero preservatives.',
    image: '/images/podis/munagaku-podi.jpg',
    gallery: [
      '/images/podis/munagaku-podi.jpg',
      '/images/gallery/rice-ghee-podi.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 205, '500g': 385, '1kg': 729 },
  },
  {
    id: 'gongura-karam-podi',
    slug: 'gongura-karam-podi',
    name: 'Gongura Karam Podi',
    teluguName: 'Gongura Karam Podi',
    category: 'podis',
    collectionName: 'Traditional Podis',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Hot',
    shortDescription:
      'Sun-dried tangy red gongura leaves pounded with roasted Guntur chillies, urad dal, garlic, and cumin.',
    description:
      'All the signature tang of Andhra Gongura in a convenient dry podi! Fresh sorrel leaves are shade-dried crisp and ground with roasted lentils, garlic, coriander, and fiery Guntur red chillies.',
    ingredients: [
      'Shade-Dried Gongura Leaves',
      'Guntur Red Chillies',
      'Urad Dal & Chana Dal',
      'Roasted Garlic & Cumin',
      'Coriander Seeds',
      'Sea Salt',
    ],
    pairingNote: 'Mix into steaming hot rice with pure ghee or sprinkle over crispy ghee dosa.',
    storageInstructions:
      'Keep in an airtight container away from moisture for lasting tang and aroma.',
    deliveryInfo: 'Freshly prepared in small batches without preservatives.',
    image: '/images/pickles/gongura-pickle.jpg',
    gallery: [
      '/images/pickles/gongura-pickle.jpg',
      '/images/gallery/rice-ghee-podi.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 215, '500g': 399, '1kg': 749 },
  },
  {
    id: 'prawns-podi',
    slug: 'dried-prawns-powder-non-veg-special',
    name: 'Dried Prawns Powder',
    teluguName: 'Dry Prawns Podi Special (Non-Veg)',
    category: 'podis',
    collectionName: 'Traditional Podis',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Hot',
    shortDescription:
      'Coastal Andhra delicacy — sun-dried baby prawns roasted crisp with garlic, Guntur chillies, and spices.',
    description:
      'A prized coastal Andhra specialty! Cleaned, sun-dried prawns are dry-roasted slowly until crisp and aromatic, then pounded coarsely with garlic, Guntur chillies, coriander, and curry leaves.',
    ingredients: [
      'Cleaned Sun-Dried Prawns',
      'Guntur Red Chillies',
      'Roasted Garlic Cloves',
      'Coriander & Cumin Seeds',
      'Curry Leaves & Turmeric',
      'Sea Salt',
    ],
    pairingNote: 'Savour with steaming hot rice and a touch of sesame oil or ghee.',
    storageInstructions:
      'Store tightly sealed in a refrigerator for maximum freshness and umami aroma.',
    deliveryInfo: 'Made fresh on order and delivered cleanly sealed within 2 days in Bengaluru.',
    image: '/images/podis/prawns-podi.jpg',
    gallery: [
      '/images/podis/prawns-podi.jpg',
      '/images/nonveg/prawns-pickle.jpg',
      '/images/gallery/rice-ghee-podi.jpg',
    ],
    prices: { '250g': 319, '500g': 599, '1kg': 1129 },
  },

  // =========================================================================
  // COLLECTION C: NON-VEG SPECIAL PICKLES (7)
  // =========================================================================
  {
    id: 'chicken-pickle-bone',
    slug: 'chicken-pickle-bone',
    name: 'Chicken Pickle (Bone)',
    teluguName: 'Konaseema Kodi Pachadi (With Bone)',
    category: 'non-veg',
    collectionName: 'Non-Veg Special Pickles',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Hot',
    shortDescription:
      'Traditional bone-in chicken cuts slow-seared and marinated in fiery Konaseema masala, garlic, and lemon.',
    description:
      'For purists who love rich marrow-infused flavour — fresh bone-in chicken pieces are fried crisp and coated in freshly ground Andhra spices, ginger-garlic, fiery red chilli, and tangy lemon.',
    ingredients: [
      'Fresh Bone-In Chicken',
      'Homemade Spice Blend',
      'Guntur Red Chilli Powder',
      'Fresh Ginger & Garlic',
      'Lemon Juice',
      'Curry Leaves & Mustard',
      'Pure Cooking Oil',
    ],
    pairingNote: 'Pairs effortlessly with hot steamed rice, dal rice, or crispy dosas.',
    storageInstructions:
      'Store refrigerated in a clean, dry airtight jar. Always use a dry spoon.',
    deliveryInfo: 'Made fresh on your order • Delivered within 2 days • 100% Homemade • No Preservatives.',
    image: '/images/nonveg/chicken-pickle.jpg',
    gallery: [
      '/images/nonveg/chicken-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 449, '500g': 789, '1kg': 1379 },
  },
  {
    id: 'chicken-boneless-pickle',
    slug: 'chicken-boneless-pickle',
    name: 'Chicken Boneless Pickle',
    teluguName: 'Konaseema Boneless Kodi Pachadi',
    category: 'non-veg',
    collectionName: 'Non-Veg Special Pickles',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Hot',
    shortDescription:
      'Juicy boneless chicken bites seared golden and coated in authentic spicy Andhra pickle masala & lemon.',
    description:
      'Bite-sized boneless chicken pieces slow-cooked to tender perfection, then coated in freshly roasted spices, ginger-garlic, red chilli, tangy lemon juice, and aromatic curry leaves.',
    ingredients: [
      'Fresh Boneless Chicken',
      'Homemade Spice Blend',
      'Guntur Red Chilli Powder',
      'Fresh Ginger & Garlic',
      'Lemon Juice',
      'Curry Leaves & Mustard',
      'Pure Cooking Oil',
    ],
    pairingNote: 'A crowd-pleaser with steamed rice, dal rice, fried rice, or parathas.',
    storageInstructions:
      'Store refrigerated in a clean, dry airtight jar. Always use a dry spoon.',
    deliveryInfo: 'Made fresh on your order • Delivered within 2 days • 100% Homemade • No Preservatives.',
    image: '/images/nonveg/chicken-pickle.jpg',
    gallery: [
      '/images/nonveg/chicken-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 499, '500g': 849, '1kg': 1479 },
  },
  {
    id: 'gongura-chicken-pickle',
    slug: 'gongura-chicken-pickle',
    name: 'Gongura Chicken Pickle',
    teluguName: 'Gongura Kodi Pachadi',
    category: 'non-veg',
    collectionName: 'Non-Veg Special Pickles',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Hot',
    shortDescription:
      'Succulent chicken bites folded into tangy Andhra gongura sorrel paste, garlic, and fiery red chilli masala.',
    description:
      'Two Andhra icons unite — tender spiced chicken slow-tossed with freshly ground tangy gongura leaves, roasted garlic, curry leaves, and bold Guntur masala.',
    ingredients: [
      'Tender Chicken Pieces',
      'Fresh Red-Stemmed Gongura Leaves',
      'Guntur Red Chilli & Garlic',
      'Homemade Garam Masala',
      'Curry Leaves & Mustard',
      'Cold-Pressed Oil',
    ],
    pairingNote: 'Extraordinary mixed straight into steaming hot rice or paired with biryanis & pulao.',
    storageInstructions:
      'Keep refrigerated in an airtight glass jar; always scoop with a clean dry spoon.',
    deliveryInfo: 'Made fresh on your order • Delivered within 2 days • 100% Homemade • No Preservatives.',
    image: '/images/nonveg/chicken-pickle.jpg',
    gallery: [
      '/images/nonveg/chicken-pickle.jpg',
      '/images/pickles/gongura-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
    ],
    prices: { '250g': 549, '500g': 899, '1kg': 1579 },
  },
  {
    id: 'mutton-pickle-bone',
    slug: 'mutton-pickle-bone',
    name: 'Mutton Pickle (Bone)',
    teluguName: 'Konaseema Mamsam Pachadi (With Bone)',
    category: 'non-veg',
    collectionName: 'Non-Veg Special Pickles',
    isVeg: false,
    isBestseller: false,
    spiceLevel: 'Fiery',
    shortDescription:
      'Traditional bone-in goat cuts slow-cooked and steeped in fiery Konaseema masala, garlic, and pure oil.',
    description:
      'Prepared fresh on order with tender bone-in goat cuts braised with ginger-garlic, roasted spices, fiery Guntur red chillies, lemon juice, and crisp curry leaf tempering.',
    ingredients: [
      'Fresh Bone-In Mutton',
      'Homemade Andhra Garam Masala',
      'Guntur Red Chilli Powder',
      'Ginger-Garlic Paste & Cloves',
      'Fresh Lemon Juice',
      'Curry Leaves & Black Pepper',
      'Cold-Pressed Oil',
    ],
    pairingNote: 'Unforgettable with hot white rice, mudda pappu, or crispy dosas.',
    storageInstructions:
      'Always keep pieces submerged in oil inside an airtight glass jar; refrigerate for up to 2 months.',
    deliveryInfo: 'Made fresh on your order • Delivered within 2 days • 100% Homemade • No Preservatives.',
    image: '/images/nonveg/mutton-pickle.jpg',
    gallery: [
      '/images/nonveg/mutton-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 599, '500g': 1069, '1kg': 2029 },
  },
  {
    id: 'mutton-boneless-pickle',
    slug: 'mutton-boneless-pickle',
    name: 'Mutton Boneless Pickle',
    teluguName: 'Konaseema Boneless Mamsam Pachadi',
    category: 'non-veg',
    collectionName: 'Non-Veg Special Pickles',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Fiery',
    shortDescription:
      'Tender boneless mutton cubes slow-fried and steeped in fiery Konaseema masala, garlic, and pure oil.',
    description:
      'Prepared fresh on order using tender, hand-trimmed boneless goat meat marinated in ginger-garlic, roasted garam masala, fiery Guntur red chillies, lemon juice, and crisp curry leaf tempering.',
    ingredients: [
      'Tender Boneless Mutton',
      'Homemade Andhra Garam Masala',
      'Guntur Red Chilli Powder',
      'Ginger-Garlic Paste & Cloves',
      'Fresh Lemon Juice',
      'Curry Leaves & Black Pepper',
      'Cold-Pressed Oil',
    ],
    pairingNote: 'Unforgettable with hot white rice, pappu, or crispy dosas.',
    storageInstructions:
      'Always keep meat pieces submerged in oil inside an airtight glass jar; refrigerate for up to 2 months.',
    deliveryInfo: 'Made fresh on your order • Delivered within 2 days • 100% Homemade • No Preservatives.',
    image: '/images/nonveg/mutton-pickle.jpg',
    gallery: [
      '/images/nonveg/mutton-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 699, '500g': 1219, '1kg': 2329 },
  },
  {
    id: 'prawns-pickle',
    slug: 'prawns-pickle',
    name: 'Prawns Pickle',
    teluguName: 'Konaseema Royyalu Pachadi',
    category: 'non-veg',
    collectionName: 'Non-Veg Special Pickles',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Hot',
    shortDescription:
      'Succulent deveined prawns slow-tossed in fiery Andhra red chilli, roasted spices, garlic, and lemon zest.',
    description:
      'Our coastal delicacy features plump cleaned prawns pan-roasted until flavourful and folded into freshly ground Konaseema spices, whole garlic, curry leaves, and tangy lemon.',
    ingredients: [
      'Fresh Cleaned Prawns',
      'Homemade Andhra Masala',
      'Guntur Red Chillies',
      'Garlic & Ginger',
      'Fresh Lemon Juice',
      'Curry Leaves & Peppercorns',
      'Cold-Pressed Oil',
    ],
    pairingNote: 'Serve alongside hot steamed rice with ghee or coconut rice.',
    storageInstructions:
      'Refrigerate in a tightly sealed glass jar for up to 6 weeks. Use a dry spoon only.',
    deliveryInfo: 'Made fresh on your order • Delivered within 2 days • 100% Homemade • No Preservatives.',
    image: '/images/nonveg/prawns-pickle.jpg',
    gallery: [
      '/images/nonveg/prawns-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 549, '500g': 919, '1kg': 1729 },
  },
  {
    id: 'fish-pickle',
    slug: 'fish-pickle',
    name: 'Fish Pickle',
    teluguName: 'Konaseema Chepa Pachadi',
    category: 'non-veg',
    collectionName: 'Non-Veg Special Pickles',
    isVeg: false,
    isBestseller: false,
    spiceLevel: 'Hot',
    shortDescription:
      'Firm boneless coastal fish fillets fried crisp and marinated in tangy tamarind-lemon Andhra masala.',
    description:
      'Inspired by coastal Konaseema kitchens — firm fresh fish pieces seared golden with turmeric and marinated in bold mustard, fenugreek, garlic, curry leaves, and vibrant red chilli masala.',
    ingredients: [
      'Fresh Firm Fish Fillets',
      'Guntur Red Chilli Powder',
      'Mustard & Fenugreek Masala',
      'Garlic & Curry Leaves',
      'Lemon & Tamarind',
      'Turmeric & Sea Salt',
      'Pure Sesame / Groundnut Oil',
    ],
    pairingNote: 'Pairs wonderfully with plain steamed rice, rasam rice, or curd rice.',
    storageInstructions:
      'Keep tightly sealed in a cool dry place or refrigerator; always use a dry spoon.',
    deliveryInfo: 'Made fresh on your order • Delivered within 2 days • 100% Homemade • No Preservatives.',
    image: '/images/nonveg/fish-pickle.jpg',
    gallery: [
      '/images/nonveg/fish-pickle.jpg',
      '/images/gallery/ceramic-jar.jpg',
      '/images/our-story-kitchen.jpg',
    ],
    prices: { '250g': 499, '500g': 869, '1kg': 1629 },
  },
];

export function formatINR(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return 'Price on Request';
  }
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category) {
  if (!category || category === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}
