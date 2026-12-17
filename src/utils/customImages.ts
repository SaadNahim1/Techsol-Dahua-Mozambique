/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Allows store admins and users to customize / upload real photos for any SKU, Hero, or Logo
 */

const STORAGE_KEY = 'techsol_custom_product_images_v1';
const HERO_STORAGE_KEY = 'techsol_custom_hero_image_v1';
const LOGO_STORAGE_KEY = 'techsol_custom_logo_image_v1';

export function getCustomProductImages(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Error reading custom product images', e);
  }
  return {};
}

export function saveCustomProductImage(productId: string, imageUrl: string): void {
  if (typeof window === 'undefined' || !productId) return;
  try {
    const current = getCustomProductImages();
    current[productId] = imageUrl;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    window.dispatchEvent(new Event('techsol_images_updated'));
  } catch (e) {
    console.error('Error saving custom product image', e);
  }
}

export function removeCustomProductImage(productId: string): void {
  if (typeof window === 'undefined' || !productId) return;
  try {
    const current = getCustomProductImages();
    delete current[productId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    window.dispatchEvent(new Event('techsol_images_updated'));
  } catch (e) {
    console.error('Error removing custom product image', e);
  }
}

export function getCustomHeroImage(): string {
  if (typeof window === 'undefined') return '/images/hero_dahua_security_1791138982019.jpg';
  try {
    const saved = localStorage.getItem(HERO_STORAGE_KEY);
    if (saved) return saved;
  } catch (e) {
    console.warn('Error reading custom hero image', e);
  }
  return '/images/hero_dahua_security_1791138982019.jpg';
}

export function saveCustomHeroImage(imageUrl: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(HERO_STORAGE_KEY, imageUrl);
    window.dispatchEvent(new Event('techsol_images_updated'));
  } catch (e) {
    console.error('Error saving hero image', e);
  }
}

export function getCustomLogoImage(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(LOGO_STORAGE_KEY);
  } catch (e) {
    console.warn('Error reading custom logo image', e);
  }
  return null;
}

export function saveCustomLogoImage(imageUrl: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOGO_STORAGE_KEY, imageUrl);
    window.dispatchEvent(new Event('techsol_images_updated'));
  } catch (e) {
    console.error('Error saving logo image', e);
  }
}
