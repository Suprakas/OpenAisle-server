// Demo catalogue: real products and brands, for a portfolio demo store.
// - Names and specs describe real products; descriptions are written for OpenAisle.
// - Prices are approximate demo values in INR, not live market prices.
// - Images come from seed-images.js (Cloudinary URLs + alt text, matched by title).
//   A product with no entry there shows the placeholder.
// Product names and trademarks belong to their owners; no affiliation is implied.

import { IMAGES } from './seed-images.js';

const p = (title, brand, category, price, mrp, stock, rating, numReviews, description, features) => ({
  title, brand, category, price, mrp, stock, rating, numReviews, description, features,
  image: IMAGES[title]?.image ?? '',
  alt: IMAGES[title]?.alt ?? '',
});

export const products = [
  // ---------- Headphones (5 brands) ----------
  p('Sony WH-1000XM5', 'Sony', 'Headphones', 26990, 34990, 18, 4.7, 412,
    'Wireless over-ear headphones with strong noise cancelling and clear call quality, built for long flights and busy offices.',
    ['Active noise cancellation', 'Up to 30-hour battery', 'Multipoint Bluetooth', 'Touch controls']),
  p('Bose QuietComfort Ultra Headphones', 'Bose', 'Headphones', 35900, 39900, 7, 4.6, 188,
    'Premium noise-cancelling headphones with plush ear cushions and an immersive spatial audio mode.',
    ['Active noise cancellation', 'Immersive spatial audio', 'Up to 24-hour battery', 'Physical buttons']),
  p('Sennheiser Momentum 4 Wireless', 'Sennheiser', 'Headphones', 24990, 34990, 9, 4.5, 143,
    'Detailed, balanced sound with one of the longest battery lives in its class.',
    ['Adaptive noise cancellation', 'Up to 60-hour battery', 'Customisable EQ in app']),
  p('JBL Tune 770NC', 'JBL', 'Headphones', 7999, 9999, 35, 4.3, 520,
    'Lightweight foldable headphones with noise cancelling and JBL’s bass-forward sound.',
    ['Adaptive noise cancellation', 'Up to 70-hour battery (ANC off)', 'Foldable design']),
  p('boAt Rockerz 450', 'boAt', 'Headphones', 1499, 3990, 120, 4.1, 2310,
    'Affordable on-ear wireless headphones with padded cushions and a long battery life.',
    ['40 mm drivers', 'Up to 15-hour battery', 'Built-in microphone', 'Wired AUX option']),

  // ---------- Earbuds (5 brands) ----------
  p('Apple AirPods Pro (2nd generation)', 'Apple', 'Earbuds', 24900, 26900, 22, 4.7, 865,
    'Noise-cancelling earbuds with Adaptive Audio and a USB-C charging case, made for iPhone users.',
    ['Active noise cancellation', 'Adaptive Audio and Transparency mode', 'USB-C MagSafe case', 'Hearing health features']),
  p('Samsung Galaxy Buds3 Pro', 'Samsung', 'Earbuds', 19999, 24999, 14, 4.4, 231,
    'Premium earbuds with noise cancelling and a sleek blade design, tuned for Galaxy phones.',
    ['Adaptive noise cancellation', 'Blade light design', 'IP57 water resistance']),
  p('OnePlus Buds 3', 'OnePlus', 'Earbuds', 5499, 6999, 40, 4.3, 610,
    'Great-value noise-cancelling earbuds with dual drivers for rich, clear sound.',
    ['Up to 49 dB noise cancellation', 'Dual drivers', 'Fast charging case']),
  p('Nothing Ear (a)', 'Nothing', 'Earbuds', 7999, 8999, 4, 4.4, 298,
    'Distinctive transparent design with noise cancelling and a compact charging case.',
    ['Active noise cancellation', 'Transparent design', 'IP54 earbuds']),
  p('boAt Airdopes 141', 'boAt', 'Earbuds', 1099, 4490, 200, 4.0, 5120,
    'Budget true wireless earbuds with low-latency mode for gaming and a long total playtime.',
    ['Up to 42-hour total playback', 'Low-latency mode', 'IPX4 sweat resistance']),

  // ---------- Speakers (5 brands) ----------
  p('JBL Flip 6', 'JBL', 'Speakers', 9999, 14999, 28, 4.6, 940,
    'Rugged portable speaker with punchy sound that survives the pool, beach and rain.',
    ['IP67 waterproof and dustproof', 'Up to 12-hour battery', 'PartyBoost pairing']),
  p('Bose SoundLink Flex', 'Bose', 'Speakers', 14900, 16900, 12, 4.6, 377,
    'Compact outdoor speaker with clear, balanced sound and a durable silicone body.',
    ['IP67 waterproof', 'Up to 12-hour battery', 'Floats in water', 'Large tactile buttons']),
  p('Sony SRS-XB100', 'Sony', 'Speakers', 4490, 5990, 45, 4.4, 512,
    'Pocket-size speaker with a strap, great for travel and hands-free calls.',
    ['IP67 waterproof', 'Up to 16-hour battery', 'Built-in microphone']),
  p('Marshall Emberton II', 'Marshall', 'Speakers', 14999, 16999, 6, 4.6, 205,
    'Classic Marshall styling with room-filling 360-degree sound and a very long battery.',
    ['True stereophonic 360° sound', '30+ hour battery', 'IP67 rated']),
  p('Ultimate Ears BOOM 4', 'Ultimate Ears', 'Speakers', 13999, 15999, 0, 4.5, 96,
    'Tough, loud and fully waterproof speaker with a bold, rounded design.',
    ['360° sound', 'IP67 waterproof and drop-proof', 'USB-C charging']),

  // ---------- Soundbars (4 brands) ----------
  p('Sony HT-S20R 5.1 Soundbar', 'Sony', 'Soundbars', 16990, 24990, 10, 4.3, 330,
    'Real 5.1 surround sound with rear speakers and a wired subwoofer for movie nights.',
    ['5.1 channel', '400 W total output', 'Rear speakers included', 'HDMI ARC and Bluetooth']),
  p('Samsung HW-Q600C', 'Samsung', 'Soundbars', 34990, 50990, 5, 4.4, 118,
    '3.1.2 channel soundbar with Dolby Atmos height effects and a wireless subwoofer.',
    ['Dolby Atmos', '3.1.2 channel', 'Wireless subwoofer', 'Q-Symphony with Samsung TVs']),
  p('JBL Bar 500', 'JBL', 'Soundbars', 49999, 59999, 3, 4.5, 74,
    'Powerful Dolby Atmos soundbar with a big wireless subwoofer and simple setup.',
    ['Dolby Atmos', '5.1 channel', 'Wireless subwoofer', 'Wi-Fi and AirPlay']),
  p('Bose Smart Soundbar', 'Bose', 'Soundbars', 59900, 64900, 4, 4.5, 61,
    'Compact Dolby Atmos soundbar with a dialogue mode that keeps voices clear.',
    ['Dolby Atmos', 'AI dialogue mode', 'Wi-Fi, Bluetooth and HDMI eARC']),

  // ---------- Smartwatches (5 brands) ----------
  p('Apple Watch Series 10 (GPS, 42 mm)', 'Apple', 'Smartwatches', 46900, 46900, 8, 4.7, 254,
    'Thin, bright smartwatch with advanced health features, made for iPhone users.',
    ['Wide-angle OLED display', 'ECG and heart-rate alerts', 'Crash and fall detection', 'Water resistant']),
  p('Samsung Galaxy Watch7 (44 mm)', 'Samsung', 'Smartwatches', 29999, 35999, 11, 4.4, 167,
    'Android smartwatch with detailed sleep and health tracking and Wear OS apps.',
    ['BioActive health sensor', 'Sleep coaching', 'Wear OS apps', 'Water resistant']),
  p('Garmin Venu 3', 'Garmin', 'Smartwatches', 44990, 49990, 2, 4.6, 89,
    'Fitness smartwatch with a bright AMOLED screen, built-in GPS and multi-day battery.',
    ['AMOLED display', 'Built-in GPS', 'Up to 14-day battery', 'Body Battery energy tracking']),
  p('Amazfit GTR 4', 'Amazfit', 'Smartwatches', 14999, 19999, 16, 4.3, 402,
    'Classic round smartwatch with accurate GPS and a battery that lasts about two weeks.',
    ['Dual-band GPS', 'Up to 14-day battery', '150+ sports modes']),
  p('Noise ColorFit Pro 6', 'Noise', 'Smartwatches', 4999, 7999, 55, 4.0, 1180,
    'Budget-friendly smartwatch with an AMOLED display and Bluetooth calling.',
    ['AMOLED display', 'Bluetooth calling', 'Health and sleep tracking']),

  // ---------- Keyboards & mice (4 brands) ----------
  p('Logitech MX Keys S', 'Logitech', 'Keyboards & mice', 12995, 14995, 20, 4.7, 356,
    'Quiet, backlit wireless keyboard that switches between three devices.',
    ['Smart backlighting', 'Connects to 3 devices', 'USB-C rechargeable']),
  p('Logitech MX Master 3S', 'Logitech', 'Keyboards & mice', 9995, 10995, 25, 4.8, 690,
    'Comfortable productivity mouse with near-silent clicks and a fast scroll wheel.',
    ['Quiet clicks', '8K DPI sensor', 'MagSpeed scroll wheel', 'Works on glass']),
  p('Keychron K2 Wireless Mechanical Keyboard', 'Keychron', 'Keyboards & mice', 8499, 9499, 13, 4.5, 212,
    'Compact 75% mechanical keyboard that works with both Mac and Windows.',
    ['75% layout', 'Bluetooth and wired', 'Mac and Windows keycaps']),
  p('Razer DeathAdder V3', 'Razer', 'Keyboards & mice', 6999, 8999, 17, 4.6, 148,
    'Ultra-light ergonomic gaming mouse with a precise optical sensor.',
    ['Ultra-lightweight', 'Focus Pro optical sensor', 'Ergonomic right-hand shape']),

  // ---------- Chargers & power (3 brands) ----------
  p('Anker 737 Power Bank (24,000 mAh)', 'Anker', 'Chargers & power', 9999, 12999, 30, 4.6, 275,
    'High-capacity power bank that can fast-charge a laptop, with a smart display.',
    ['24,000 mAh', 'Up to 140 W output', 'Smart digital display']),
  p('UGREEN Nexode 65W GaN Charger', 'UGREEN', 'Chargers & power', 3499, 4999, 60, 4.5, 430,
    'Small three-port charger that powers a laptop, phone and earbuds at once.',
    ['65 W GaN charger', '2 USB-C + 1 USB-A', 'Compact travel size']),
  p('Belkin BoostCharge Pro 3-in-1 with MagSafe', 'Belkin', 'Chargers & power', 12999, 14999, 5, 4.4, 97,
    'One stand to charge an iPhone, Apple Watch and AirPods together.',
    ['MagSafe fast charging', 'Charges 3 devices', 'Stable weighted base']),

  // ---------- Assistive tech (3 brands) ----------
  p('Logitech Lift Vertical Ergonomic Mouse', 'Logitech', 'Assistive tech', 6995, 7995, 19, 4.6, 233,
    'Vertical mouse that keeps the wrist in a natural handshake position, sized for small to medium hands.',
    ['57° vertical angle', 'Quiet clicks', 'Left-hand version available']),
  p('Logitech MX Ergo Trackball', 'Logitech', 'Assistive tech', 9995, 11495, 9, 4.6, 157,
    'Trackball mouse you control with your thumb, so the arm stays still and relaxed.',
    ['Adjustable hinge (0° or 20°)', 'Thumb-operated trackball', 'Precision mode button']),
  p('Microsoft Adaptive Mouse', 'Microsoft', 'Assistive tech', 4499, 4999, 6, 4.3, 38,
    'Customisable mouse designed for people with limited mobility, with optional 3D-printable tails.',
    ['Adaptable shape', 'Works with Adaptive Hub buttons', 'Customisable with 3D-printed parts']),
  p('Kinesis Advantage360', 'Kinesis', 'Assistive tech', 44999, 49999, 2, 4.5, 29,
    'Split, contoured keyboard that reduces reaching and wrist strain for heavy typists.',
    ['Split and contoured design', 'Thumb key clusters', 'Adjustable tenting']),
];
