/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  HB PREMIUM KULFI – EDITABLE WEBSITE CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  Change text, contact details and gallery images here. No other code needs
 *  to change. Flavours live separately in  public/data/products.json.
 *
 *  Image paths are relative to the  public/  folder, e.g. "images/logo.svg".
 *
 *  ⚠ Please only publish claims the brand can stand behind. Copy below has
 *    been written to avoid invented history, certifications or health claims.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const brand = {
  name: 'HB Premium Kulfi',
  shortName: 'HB',
  tagline: 'Premium Kulfi',
  logo: 'images/logo.svg',
  footerBlurb:
    'Authentic Indian kulfi, made with natural ingredients and love in every bite. A taste of tradition, crafted naturally.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'flavours', label: 'Our Flavours' },
  { id: 'story', label: 'Our Story' },
  { id: 'ingredients', label: 'Natural Ingredients' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact Us' },
];

export const hero = {
  eyebrow: 'Authentic Indian Kulfi',
  headline: ['A Taste of Tradition,', 'Crafted Naturally.'],
  description:
    'Experience the richness of authentic Indian kulfi, made with natural ingredients and love in every bite.',
  primaryCta: { label: 'Explore Our Flavours', href: '#flavours' },
  secondaryCta: { label: 'Our Story', href: '#story' },
  /**
   * Three product photos fanned in the hero: [left, centre, right].
   * `rotate` (degrees) turns each photo so its kulfi stands upright – it
   * depends on the angle the bar was shot at.
   */
  products: [
    { src: 'images/flavours/pista.webp', alt: 'Pista kulfi', rotate: -62 },
    { src: 'images/flavours/kesar-dry-fruit.webp', alt: 'Kesar Dry Fruit kulfi', rotate: 46 },
    { src: 'images/flavours/malai.webp', alt: 'Malai kulfi', rotate: -36 },
  ],
};

export const flavoursSection = {
  eyebrow: 'The Collection',
  title: 'Our Flavours',
  intro:
    'From our signature Kesar Dry Fruit to timeless classics, every HB kulfi is crafted to bring you the authentic taste of tradition.',
};

export const story = {
  eyebrow: 'Our Story',
  title: 'Kulfi, the way it is meant to be.',
  paragraphs: [
    'Kulfi is one of India’s most treasured desserts – dense, creamy and slow to melt, with a richness that has been enjoyed for generations. At HB Premium Kulfi, that tradition is at the heart of everything we make.',
    'We believe great kulfi starts with honest ingredients and authentic flavours. That is why we craft our kulfi with natural ingredients, staying true to the taste people know and love.',
    'From the golden warmth of our Kesar Dry Fruit to every new flavour we create, our promise is simple: quality and taste in every bite.',
  ],
  quote: 'Made with natural ingredients and love in every bite.',
  image: 'images/gallery/kesar-packaging.svg',
  imageAlt: 'HB Premium Kulfi Kesar Dry Fruit packaging',
  pillars: [
    { title: 'Traditional', text: 'Inspired by the classic Indian kulfi.' },
    { title: 'Authentic', text: 'Flavours that taste the way they should.' },
    { title: 'Natural', text: 'Crafted with natural ingredients.' },
  ],
};

/**
 * Ingredients celebrated in the "Natural Ingredients" section.
 * `image` is a path inside public/ – replace with real photos (square, ~800px).
 * Descriptions talk about the ingredient itself – edit freely, and only
 * mention ingredients that are actually used in HB products.
 */
export const ingredientsSection = {
  eyebrow: 'Natural Ingredients',
  title: 'Nature’s finest, in every kulfi.',
  intro:
    'Great kulfi begins with great ingredients. These are some of the classic flavours that make Indian kulfi so special.',
  items: [
    { image: 'images/ingredients/milk.webp', name: 'Milk', text: 'The creamy foundation of every traditional kulfi.' },
    { image: 'images/ingredients/saffron.webp', name: 'Saffron', text: 'Kesar – prized for its golden colour and warm aroma.' },
    { image: 'images/ingredients/pistachio.webp', name: 'Pistachios', text: 'A beloved classic with a gentle, nutty sweetness.' },
    { image: 'images/ingredients/almond.webp', name: 'Almonds', text: 'Badam – adds a delicate richness and satisfying bite.' },
    { image: 'images/ingredients/cashew.webp', name: 'Cashews', text: 'Buttery and mellow, a natural partner to kulfi.' },
    { image: 'images/ingredients/cardamom.webp', name: 'Cardamom', text: 'Elaichi – a fragrant touch of Indian tradition.' },
  ],
};

/** "Why Choose HB Premium Kulfi" – `icon`: crown, leaf, heart, sparkle, droplet */
export const whyChoose = {
  eyebrow: 'The HB Difference',
  title: 'Why Choose HB Premium Kulfi',
  items: [
    { icon: 'crown', title: 'Authentic Taste', text: 'The rich, traditional flavour of genuine Indian kulfi.' },
    { icon: 'leaf', title: 'Natural Ingredients', text: 'Crafted naturally, with ingredients you can recognise.' },
    { icon: 'droplet', title: 'Rich & Creamy', text: 'A dense, indulgent texture that melts slowly.' },
    { icon: 'heart', title: 'Made with Love', text: 'Care and attention go into every single kulfi.' },
  ],
};

/**
 * Gallery images. `size` controls the masonry shape: "tall", "wide" or "square".
 * `backdrop` (optional colour) puts a transparent product photo on a tinted
 * studio background, like the flavour cards.
 * Replace the illustrations with real photos (WebP recommended, ~1200px wide).
 */
export const gallery = {
  eyebrow: 'Gallery',
  title: 'A feast for the eyes',
  items: [
    { src: 'images/gallery/kesar-packaging.svg', alt: 'HB Premium Kulfi Kesar Dry Fruit pack', caption: 'Kesar Dry Fruit', size: 'tall' },
    { src: 'images/ingredients/saffron.webp', alt: 'Saffron strands spilling from a small brass bowl', caption: 'Saffron', size: 'wide' },
    { src: 'images/ingredients/milk.webp', alt: 'Creamy milk in a traditional clay matka with cardamom', caption: 'The Matka Tradition', size: 'square' },
    { src: 'images/ingredients/pistachio.webp', alt: 'Pistachios in their shells', caption: 'Pistachios', size: 'wide' },
    { src: 'images/flavours/rose.webp', alt: 'Rose kulfi with dried rose petals and almond slivers', caption: 'Delicate Rose', size: 'wide', backdrop: '#E596AB' },
    { src: 'images/flavours/kesar-dry-fruit.webp', alt: 'Kesar Dry Fruit kulfi with saffron, pistachio and cashew', caption: 'Our Signature', size: 'square', backdrop: '#E59F3A' },
    { src: 'images/ingredients/almond.webp', alt: 'Whole and split almonds', caption: 'Dry Fruits', size: 'wide' },
  ],
};

/**
 * CONTACT DETAILS – fill these in. Empty values show "Coming soon".
 *  phone:      "+91 98765 43210"
 *  whatsapp:   number with country code, digits only, e.g. "919876543210"
 *  email:      "hello@example.com"
 *  instagram:  handle without @, e.g. "hbpremiumkulfi"
 *  location:   "Shop name, Street, City, State"
 *  mapUrl:     optional Google Maps link for the location
 */
export const contact = {
  eyebrow: 'Get in Touch',
  title: 'Contact Us',
  intro: 'For enquiries, distribution or simply to say hello – we would love to hear from you.',
  phone: '',
  whatsapp: '',
  email: '',
  instagram: '',
  location: '',
  mapUrl: '',
};
