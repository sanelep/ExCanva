import { StickerItem } from '../types/editor';

export const STICKERS: StickerItem[] = [
  {
    id: 'st-sale-badge',
    name: 'Sale 50% Off Badge',
    category: 'Badges',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="90" fill="#EF4444" stroke="#FEE2E2" stroke-width="8"/><path d="M100 20 L120 70 L175 75 L135 110 L145 165 L100 140 L55 165 L65 110 L25 75 L80 70 Z" fill="#FBBF24" opacity="0.3"/><text x="100" y="95" font-family="Arial, sans-serif" font-weight="900" font-size="34" fill="#FFFFFF" text-anchor="middle">SALE</text><text x="100" y="140" font-family="Arial, sans-serif" font-weight="bold" font-size="36" fill="#FEF08A" text-anchor="middle">50% OFF</text></svg>`
  },
  {
    id: 'st-new-arrival',
    name: 'New Arrival Star',
    category: 'Badges',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><polygon points="100,10 120,70 180,80 135,120 150,180 100,145 50,180 65,120 20,80 80,70" fill="#8B5CF6" stroke="#DDD6FE" stroke-width="6"/><text x="100" y="95" font-family="Impact, sans-serif" font-size="36" fill="#FFFFFF" text-anchor="middle">NEW!</text><text x="100" y="130" font-family="Arial, sans-serif" font-weight="bold" font-size="20" fill="#F3F4F6" text-anchor="middle">ARRIVAL</text></svg>`
  },
  {
    id: 'st-arrow-right',
    name: 'Curved Arrow Right',
    category: 'Arrows',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><path d="M30 150 Q80 40 160 80" fill="none" stroke="#10B981" stroke-width="16" stroke-linecap="round"/><polygon points="175,85 140,55 145,105" fill="#10B981"/></svg>`
  },
  {
    id: 'st-speech-bubble',
    name: 'Comic Speech Bubble',
    category: 'Abstract',
    svg: `<svg viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg"><path d="M20 20 H180 A20 20 0 0 1 200 40 V120 A20 20 0 0 1 180 140 H80 L40 175 V140 H20 A20 20 0 0 1 0 120 V40 A20 20 0 0 1 20 20 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="8"/><text x="100" y="95" font-family="Arial, sans-serif" font-weight="bold" font-size="28" fill="#1E293B" text-anchor="middle">WOW!</text></svg>`
  },
  {
    id: 'st-heart-icon',
    name: 'Gradient Heart',
    category: 'Icons',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#EC4899"/><stop offset="100%" stop-color="#F43F5E"/></linearGradient></defs><path d="M100 170 C100 170 20 120 20 65 A40 40 0 0 1 100 50 A40 40 0 0 1 180 65 C180 120 100 170 100 170 Z" fill="url(#g1)" stroke="#FFF" stroke-width="4"/></svg>`
  },
  {
    id: 'st-check-verified',
    name: 'Verified Badge',
    category: 'Icons',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="80" fill="#3B82F6"/><path d="M65 100 L90 125 L135 75" fill="none" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'st-emoji-fire',
    name: 'Fire Flame',
    category: 'Emojis',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><path d="M100 20 C100 20 150 70 150 120 C150 155 125 180 95 180 C65 180 40 155 40 120 C40 100 55 75 75 50 C70 80 85 100 85 100 C110 80 100 20 100 20 Z" fill="#F59E0B"/><path d="M95 180 C115 180 130 165 130 140 C130 115 105 85 105 85 C105 85 85 115 85 140 C85 165 95 180 95 180 Z" fill="#EF4444"/><path d="M95 180 C105 180 115 170 115 155 C115 135 100 115 100 115 C100 115 85 135 85 155 C85 170 90 180 95 180 Z" fill="#FEF08A"/></svg>`
  },
  {
    id: 'st-ribbon-banner',
    name: 'Gold Ribbon Banner',
    category: 'Banners',
    svg: `<svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg"><polygon points="10,30 50,60 10,90 40,60" fill="#B45309"/><polygon points="290,30 250,60 290,90 260,60" fill="#B45309"/><path d="M30 40 H270 V80 H30 Z" fill="#F59E0B" stroke="#D97706" stroke-width="4"/><text x="150" y="68" font-family="Arial, sans-serif" font-weight="bold" font-size="24" fill="#FFFFFF" text-anchor="middle">PREMIUM QUALITY</text></svg>`
  }
];
