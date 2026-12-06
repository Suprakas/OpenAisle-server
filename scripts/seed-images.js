// Product title → Cloudinary image + alt text, used by seed-data.js.
// - Titles must match the titles in seed-data.js exactly.
// - URLs are the uploaded Cloudinary images; BASE adds f_auto,q_auto so each browser gets the smallest format.
// - A product with no entry (or an empty image) shows the placeholder.

const BASE = 'https://res.cloudinary.com/suprakash-dev/image/upload/f_auto,q_auto';

export const IMAGES = {
  'Sony WH-1000XM5': {
    image: `${BASE}/v1796570147/sony-wh-1000xm5_f4n0lw.webp`,
    alt: 'Black over-ear wireless headphones with soft round earcups, three-quarter view',
  },
  'Bose QuietComfort Ultra Headphones': {
    image: `${BASE}/v1796570388/bose-quietcomfort-ultra-headphones_eioof4.webp`,
    alt: 'Cream over-ear headphones with plush earcups and metal slider arms',
  },
  'Sennheiser Momentum 4 Wireless': {
    image: `${BASE}/v1796572131/sennheiser-momentum-4-wireless_cfjopj.webp`,
    alt: 'Black over-ear headphones with a fabric-covered headband',
  },
  'JBL Tune 770NC': {
    image: `${BASE}/v1796572130/jbl-tune-770nc_uu9skp.webp`,
    alt: 'Blue foldable over-ear headphones with a cushioned headband',
  },
  'boAt Rockerz 450': {
    image: `${BASE}/v1796572129/boat-rockerz-450_ioujdn.webp`,
    alt: 'Black on-ear wireless headphones with padded earcups and red accents',
  },
  'Apple AirPods Pro (2nd generation)': {
    image: `${BASE}/v1796572128/apple-airpods-pro-2nd-generation_ntbr9m.webp`,
    alt: 'White wireless earbuds with short stems beside an open white charging case',
  },
  'Samsung Galaxy Buds3 Pro': {
    image: `${BASE}/v1796572127/samsung-galaxy-buds3-pro_wep4ge.webp`,
    alt: 'Silver earbuds with blade-style stems beside a clear-lid charging case',
  },
  'OnePlus Buds 3': {
    image: `${BASE}/v1796572126/oneplus-buds-3_ng1vfo.webp`,
    alt: 'Black matte earbuds beside a pebble-shaped charging case',
  },
  'Nothing Ear (a)': {
    image: `${BASE}/v1796572126/nothing-ear-a_bb6fxd.webp`,
    alt: 'Yellow and black earbuds with transparent stems beside a transparent charging case',
  },
  'boAt Airdopes 141': {
    image: `${BASE}/v1796572125/boat-airdopes-141_nt4uso.webp`,
    alt: 'Black earbuds beside a rounded rectangular charging case',
  },
  'JBL Flip 6': {
    image: `${BASE}/v1796572124/jbl-flip-6_p0hyjg.webp`,
    alt: 'Teal fabric-covered cylindrical portable speaker lying on its side',
  },
  'Bose SoundLink Flex': {
    image: `${BASE}/v1796572123/bose-soundlink-flex_ldm03y.webp`,
    alt: 'Blue rugged portable speaker with a metal grille and silicone strap',
  },
  'Sony SRS-XB100': {
    image: `${BASE}/v1796572122/sony-srs-xb100_uycu0m.webp`,
    alt: 'Small round black portable speaker with a short carry strap',
  },
  'Marshall Emberton II': {
    image: `${BASE}/v1796572121/marshall-emberton-ii_z0wnmc.webp`,
    alt: 'Black and brass vintage-style compact speaker with a textured body',
  },
  'Ultimate Ears BOOM 4': {
    image: `${BASE}/v1796572120/ultimate-ears-boom-4_gnqm0y.webp`,
    alt: 'Orange cylindrical waterproof speaker standing upright',
  },
  'Sony HT-S20R 5.1 Soundbar': {
    image: `${BASE}/v1796572119/sony-ht-s20r-5-1-soundbar_h7iukx.webp`,
    alt: 'Black slim soundbar with a small subwoofer beside it',
  },
  'Samsung HW-Q600C': {
    image: `${BASE}/v1796572118/samsung-hw-q600c_ntjfio.webp`,
    alt: 'Dark grey soundbar with a separate wireless subwoofer',
  },
  'JBL Bar 500': {
    image: `${BASE}/v1796572117/jbl-bar-500_gygd4j.webp`,
    alt: 'Long black soundbar with a fabric grille, front view',
  },
  'Bose Smart Soundbar': {
    image: `${BASE}/v1796572116/bose-smart-soundbar_xxbjhx.webp`,
    alt: 'Compact black soundbar with a wraparound metal grille',
  },
  'Apple Watch Series 10 (GPS, 42 mm)': {
    image: `${BASE}/v1796572114/apple-watch-series-10-gps-42-mm_cry7cx.webp`,
    alt: 'Rectangular smartwatch with rounded corners and a black sport band',
  },
  'Samsung Galaxy Watch7 (44 mm)': {
    image: `${BASE}/v1796572113/samsung-galaxy-watch7-44-mm_pbhkvn.webp`,
    alt: 'Round smartwatch with a silver case and grey silicone band',
  },
  'Garmin Venu 3': {
    image: `${BASE}/v1796572112/garmin-venu-3_nxim4p.webp`,
    alt: 'Round fitness smartwatch with a stainless bezel and black band',
  },
  'Amazfit GTR 4': {
    image: `${BASE}/v1796572112/amazfit-gtr-4_gpeksg.webp`,
    alt: 'Round black smartwatch with a bright AMOLED display and black band',
  },
  'Noise ColorFit Pro 6': {
    image: `${BASE}/v1796572110/noise-colorfit-pro-6_ihghr1.webp`,
    alt: 'Rectangular smartwatch with a black strap',
  },
  'Logitech MX Keys S': {
    image: `${BASE}/v1796572109/logitech-mx-keys-s_y72lbd.webp`,
    alt: 'Slim graphite low-profile wireless keyboard, angled top view',
  },
  'Logitech MX Master 3S': {
    image: `${BASE}/v1796572108/logitech-mx-master-3s_nxfuam.webp`,
    alt: 'Graphite ergonomic wireless mouse with a thumb rest and side scroll wheel',
  },
  'Keychron K2 Wireless Mechanical Keyboard': {
    image: `${BASE}/v1796572107/keychron-k2-wireless-mechanical-keyboard_c2ngcr.webp`,
    alt: 'Compact mechanical keyboard with dark grey keys and an orange Escape key',
  },
  'Razer DeathAdder V3': {
    image: `${BASE}/v1796572106/razer-deathadder-v3_nebf7m.webp`,
    alt: 'Black right-handed ergonomic gaming mouse with a matte finish',
  },
  'Anker 737 Power Bank (24,000 mAh)': {
    image: `${BASE}/v1796572106/anker-737-power-bank-24000-mah_mietj9.webp`,
    alt: 'Large black power bank with a small display and USB-C ports',
  },
  'UGREEN Nexode 65W GaN Charger': {
    image: `${BASE}/v1796572105/ugreen-nexode-65w-gan-charger_qrhbor.webp`,
    alt: 'Compact grey wall charger with three USB-C ports and folding pins',
  },
  'Belkin BoostCharge Pro 3-in-1 with MagSafe': {
    image: `${BASE}/v1796572103/belkin-boostcharge-pro-3-in-1-with-magsafe_pmaula.webp`,
    alt: 'White 3-in-1 wireless charging stand for a phone, earbuds and watch',
  },
  'Logitech Lift Vertical Ergonomic Mouse': {
    image: `${BASE}/v1796572102/logitech-lift-vertical-ergonomic-mouse_hkztin.webp`,
    alt: 'Graphite vertical ergonomic mouse with a handshake-angle grip',
  },
  'Logitech MX Ergo Trackball': {
    image: `${BASE}/v1796572102/logitech-mx-ergo-trackball_k35emo.webp`,
    alt: 'Black trackball mouse with a large blue thumb ball on a tilted base',
  },
  'Microsoft Adaptive Mouse': {
    image: `${BASE}/v1796572102/microsoft-adaptive-mouse_vvzvuo.webp`,
    alt: 'Small white modular adaptive mouse with a separate grip and button pad',
  },
  'Kinesis Advantage360': {
    image: `${BASE}/v1796572101/kinesis-advantage360_opizno.webp`,
    alt: 'Black split ergonomic keyboard with two curved key wells, top view',
  },
};
