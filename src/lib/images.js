export const HERO_IMAGES = [
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/40c4829a5_generated_deaa11bb.png',
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/14aa9b1cf_generated_5d212cdd.png',
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/a8b937264_generated_5dba8cc7.png',
];

export const CATEGORY_IMAGES = {
  accessories: 'https://media.base44.com/images/public/6a3c20363532234322c91ac1/57d9d1ba4_generated_b23d56bc.png',
  'bags-leather': 'https://media.base44.com/images/public/6a3c20363532234322c91ac1/8508341e7_generated_63f87dde.png',
  'fine-jewelry': 'https://media.base44.com/images/public/6a3c20363532234322c91ac1/becfbe794_generated_bb5a57e0.png',
  'ready-to-wear': 'https://media.base44.com/images/public/6a3c20363532234322c91ac1/f4b852caa_generated_3de346e9.png',
  timepieces: 'https://media.base44.com/images/public/6a3c20363532234322c91ac1/83abd6d0f_generated_900a2d75.png',
  'home-living': 'https://media.base44.com/images/public/6a3c20363532234322c91ac1/4f2881abd_generated_64627061.png',
};

export const PRODUCT_IMAGES = [
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/6b4607a6a_generated_9008f043.png',
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/afa3c7e11_generated_202f3c61.png',
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/f0746dcd4_generated_ee5d91ea.png',
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/44fbcaa87_generated_46adfef8.png',
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/36af86b27_generated_4af50e68.png',
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/4f22d37ad_generated_b451cdc8.png',
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/ac5079d81_generated_18ca4120.png',
  'https://media.base44.com/images/public/6a3c20363532234322c91ac1/ae84a6e07_generated_ce116d96.png',
];

export function getProductImage(index) {
  return PRODUCT_IMAGES[index % PRODUCT_IMAGES.length];
}