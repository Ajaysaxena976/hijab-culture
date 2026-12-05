import burkha1 from '../assets/images/burkha1.webp';
import burkha2 from '../assets/images/burkha2.webp';
import burkha3 from '../assets/images/burkha3.webp';
import burkha4 from '../assets/images/burkha4.webp';
import burkha5 from '../assets/images/burkha5.webp';
import burkha6 from '../assets/images/burkha6.webp';
import burkha7 from '../assets/images/burkha7.webp';
import burkha8 from '../assets/images/burkha8.webp';
import burkha9 from '../assets/images/burkha9.webp';

export const SIZES = ['S', 'M', 'L', 'XL'];
export const LENGTHS = ['52"', '54"', '56"', '58"', '60"'];

// Virtual sheet coordinates used for rail & detail rendering
export const SHEET_FRONT_W = 340;
export const SHEET_SIDE_W = 180;
export const TARGET_GARMENT_SHEET_H = 885;

// Twenty pieces arranged across the curved rail cycling through all 9 burkhas
export const RAIL_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 0, 2, 4, 6, 8, 1, 3, 5, 7, 0, 4];
export const TAG_ROTATIONS = [-5, 4, -3, 6, -4, 3, -6, 4, -3, 5];

export const PRODUCTS = [
  {
    k: 0,
    id: 'al-zahara-embroidered-burkha',
    sku: 'HC-01',
    name: 'Al-Zahara Embroidered Placket Burkha',
    category: 'Heritage Couture',
    color: 'Jet Black & Antique Gold',
    fabric: 'Nida Crepe · Gold Mosaic Trim',
    price: 790,
    drapeWidth: 64,
    src: burkha1,
    sizes: SIZES,
    lengths: LENGTHS,
    description:
      'Floor-length black Nida crepe burkha framed by an ornate gold and silver mosaic-embroidered front panel, matching geometric cuffs, and an ivory tassel collar tie.',
    details: [
      'Breathable heavyweight Korean Nida crepe with fluid A-line drape',
      'Full-length gold and silver geometric embroidery along front placket and cuffs',
      'Mandarin stand collar finished with an ivory silk tassel clasp',
      'Includes matching black chiffon Shayla wrap',
    ],
    care: 'Dry clean recommended to preserve metallic embroidery. Steam gently from the reverse side.',
  },
  {
    k: 1,
    id: 'safa-gold-button-burkha',
    sku: 'HC-02',
    name: 'Safa Gold-Button Piped Burkha',
    category: 'Signature Abaya',
    color: 'Obsidian Black',
    fabric: 'Medina Silk · Brushed Gold Buttons',
    price: 690,
    drapeWidth: 62,
    src: burkha2,
    sizes: SIZES,
    lengths: LENGTHS,
    description:
      'Tailored V-neck Medina silk burkha accented with twin beaded silver piping lines, brushed antique-gold dome buttons, and double-stripe sleeve cuffs.',
    details: [
      'Lustrous matte Medina silk with soft, opaque all-season coverage',
      'Six brushed gold dome buttons down the front placket',
      'Twin silver-beaded contrast lines framing neckline, front, and cuffs',
      'Includes matching obsidian chiffon Shayla wrap',
    ],
    care: 'Hand wash cold with neutral silk detergent or dry clean. Hang to dry.',
  },
  {
    k: 2,
    id: 'marwa-scallop-trim-burkha',
    sku: 'HC-03',
    name: 'Marwa Scallop-Trim Burkha',
    category: 'Everyday Modest',
    color: 'Black & Warm Ivory',
    fabric: 'French Crepe · Ivory Wave Trim',
    price: 640,
    drapeWidth: 64,
    src: burkha3,
    sizes: SIZES,
    lengths: LENGTHS,
    description:
      'Elongated French crepe burkha featuring crisp ivory ric-rac wave trim along the V-neckline, center seam, and cuffs, paired with vertical pinstripe tailoring.',
    details: [
      'Lightweight wrinkle-resistant French crepe ideal for daily wear',
      'Continuous ivory wave trim with slim vertical elongating seams',
      'Relaxed flared hem for effortless movement',
      'Includes matching warm black chiffon Shayla wrap',
    ],
    care: 'Gentle cold machine wash in garment bag or hand wash. Light steam.',
  },
  {
    k: 3,
    id: 'layla-filigree-lace-burkha',
    sku: 'HC-04',
    name: 'Layla Filigree Lace Burkha',
    category: 'Evening Couture',
    color: 'Noir & Ivory Lace',
    fabric: 'Soft Georgette · Scalloped Lace',
    price: 750,
    drapeWidth: 66,
    src: burkha4,
    sizes: SIZES,
    lengths: LENGTHS,
    description:
      'Round-neck evening burkha adorned with intricate ivory scalloped crochet lace down the full center placket, delicate lace cuffs, and an ornate neckline filigree clasp.',
    details: [
      'Double-layered soft georgette with breathable matte lining',
      'Ivory medallion lace trim along center placket and sleeve hems',
      'Statement antique filigree clasp at the round neckline',
      'Includes matching chiffon Shayla wrap',
    ],
    care: 'Specialist dry clean or gentle cold hand soak. Lay flat or hang on padded hanger.',
  },
  {
    k: 4,
    id: 'noor-minimalist-piped-burkha',
    sku: 'HC-05',
    name: 'Noor Minimalist Piped Burkha',
    category: 'Tailored Classic',
    color: 'Midnight Black',
    fabric: 'Italian Crepe · Minimalist Trim',
    price: 620,
    drapeWidth: 58,
    src: burkha5,
    sizes: SIZES,
    lengths: LENGTHS,
    description:
      'Clean architectural silhouette in midnight Italian crepe, traced with fine silver-ivory piping, brushed gold front buttons, and minimalist single-stripe cuffs.',
    details: [
      'Structured Italian crepe with crisp collar and tailored shoulder line',
      'Subtle single-needle contrast piping and brushed gold buttons',
      'Deep side-seam pockets for everyday practicality',
      'Includes matching chiffon Shayla wrap',
    ],
    care: 'Cold hand wash or dry clean. Steam on medium-low setting.',
  },
  {
    k: 5,
    id: 'amina-triple-wave-burkha',
    sku: 'HC-06',
    name: 'Amina Triple-Wave Tassel Burkha',
    category: 'Occasion Capsule',
    color: 'Black & Ivory Wave',
    fabric: 'Medina Silk · Braided Tassel Clasp',
    price: 720,
    drapeWidth: 64,
    src: burkha6,
    sizes: SIZES,
    lengths: LENGTHS,
    description:
      'Fluid Medina silk burkha accented with triple-wave ivory ribbon borders along the V-neck, placket, and sleeves, finished with a braided medallion and gold tassel.',
    details: [
      'Fluid heavyweight Medina silk with graceful drape',
      'Triple-row ivory wave border down the full front and cuffs',
      'Handcrafted braided chest medallion with gold-thread tassel drop',
      'Includes matching black chiffon Shayla wrap',
    ],
    care: 'Dry clean or gentle hand wash cold. Avoid twisting the tassel ornament.',
  },
  {
    k: 6,
    id: 'qamar-heritage-medallion-burkha',
    sku: 'HC-07',
    name: 'Qamar Heritage Medallion Burkha',
    category: 'Heritage Couture',
    color: 'Obsidian & Heritage Gold',
    fabric: 'Heavyweight Nida · Kilim Embroidery',
    price: 780,
    drapeWidth: 66,
    src: burkha7,
    sizes: SIZES,
    lengths: LENGTHS,
    description:
      'Mandarin-collar burkha featuring richly woven geometric heritage embroidery at the chest yoke and cuffs, anchored by a sculpted gold lotus pendant charm.',
    details: [
      'Dense opaque Nida fabric with tailored A-line flare',
      'Woven multi-tone geometric border on chest placket and sleeve cuffs',
      'Gold filigree lotus charm below the concealed chest opening',
      'Includes matching chiffon Shayla wrap',
    ],
    care: 'Dry clean recommended. Steam gently on reverse side.',
  },
  {
    k: 7,
    id: 'zaynab-midnight-crystal-burkha',
    sku: 'HC-08',
    name: 'Zaynab Midnight Crystal Burkha',
    category: 'Signature Abaya',
    color: 'Midnight Navy',
    fabric: 'Matte Satin Crepe · Crystal Buttons',
    price: 710,
    drapeWidth: 62,
    src: burkha8,
    sizes: SIZES,
    lengths: LENGTHS,
    description:
      'Deep midnight navy satin-crepe burkha with a clean V-neckline, concealed front placket, and six diamond-shaped crystal-set silver buttons.',
    details: [
      'Silky matte satin-crepe in rich midnight navy',
      'Six faceted diamond crystal buttons down the center front',
      'Wide modest sleeves and generous sweeping hemline',
      'Includes matching midnight navy chiffon Shayla wrap',
    ],
    care: 'Dry clean or cold delicate wash inside-out. Steam on low heat.',
  },
  {
    k: 8,
    id: 'hana-floral-cutwork-burkha',
    sku: 'HC-09',
    name: 'Hana Floral Cutwork Burkha',
    category: 'Evening Couture',
    color: 'Obsidian Black',
    fabric: 'Silk Crepe · Cutwork Embroidered Cuffs',
    price: 820,
    drapeWidth: 68,
    src: burkha9,
    sizes: SIZES,
    lengths: LENGTHS,
    description:
      'Stand-collar zip-front burkha with twin rows of fine tonal micro-studding along the center line and dramatic floral cutwork embroidered scalloped bell cuffs.',
    details: [
      'Smooth silk crepe with full concealed front zip closure',
      'Fine silver micro-stud lines framing the central zip placket',
      'Intricate ivory-outlined floral cutwork scalloped bell sleeves',
      'Includes matching obsidian chiffon Shayla wrap',
    ],
    care: 'Dry clean only to protect floral cutwork cuffs and micro-studding.',
  },
];

// Default catalog alias so API swap later is seamless
export const DEFAULT_CATALOG = PRODUCTS;

export const INITIAL_CART = [
  {
    id: 'init-1',
    k: 0,
    productId: PRODUCTS[0].id,
    name: PRODUCTS[0].name,
    fabric: PRODUCTS[0].fabric,
    size: 'M',
    length: '56"',
    price: PRODUCTS[0].price,
    qty: 1,
    isNew: false,
  },
  {
    id: 'init-2',
    k: 7,
    productId: PRODUCTS[7].id,
    name: PRODUCTS[7].name,
    fabric: PRODUCTS[7].fabric,
    size: 'S',
    length: '54"',
    price: PRODUCTS[7].price,
    qty: 1,
    isNew: false,
  },
  {
    id: 'init-3',
    k: 8,
    productId: PRODUCTS[8].id,
    name: PRODUCTS[8].name,
    fabric: PRODUCTS[8].fabric,
    size: 'M',
    length: '56"',
    price: PRODUCTS[8].price,
    qty: 1,
    isNew: false,
  },
];

/**
 * Look up a product by slug id or numeric catalog index `k`.
 */
export function getProductById(idOrIndex, catalog = PRODUCTS) {
  if (idOrIndex === undefined || idOrIndex === null) return null;
  const normalized = String(idOrIndex).trim();
  return (
    catalog.find(
      (item) => item.id === normalized || String(item.k) === normalized
    ) || null
  );
}
