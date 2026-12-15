// Public 2nd Nature Greens product page.
export const PRODUCT_URL = 'https://www.2ntr.com/product/2nd-nature-greens-skateboard-bearings/TBUVN2BZY6A3QIIOU7VYYHIC?cp=true&sa=false&sbp=false&q=true';

export const openProductPage = () => {
  if (!PRODUCT_URL.startsWith('https://')) {
    window.alert('Add your product URL in src/config/store.ts first.');
    return;
  }
  window.open(PRODUCT_URL, '_blank', 'noopener,noreferrer');
};