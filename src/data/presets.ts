import { PresetDimension } from '../types/editor';

export const PRESET_DIMENSIONS: PresetDimension[] = [
  {
    id: 'insta-sq',
    name: 'Instagram Post (Square)',
    width: 1080,
    height: 1080,
    category: 'Social',
    iconName: 'Instagram',
    description: 'Standard 1:1 square post for Instagram and Facebook'
  },
  {
    id: 'insta-story',
    name: 'Instagram Story / Reel',
    width: 1080,
    height: 1920,
    category: 'Social',
    iconName: 'Smartphone',
    description: 'Vertical 9:16 screen format for stories and TikTok'
  },
  {
    id: 'yt-thumb',
    name: 'YouTube Thumbnail',
    width: 1280,
    height: 720,
    category: 'Social',
    iconName: 'Youtube',
    description: '16:9 widescreen video cover graphic'
  },
  {
    id: 'twitter-header',
    name: 'X (Twitter) Banner',
    width: 1500,
    height: 500,
    category: 'Social',
    iconName: 'Twitter',
    description: '3:1 wide profile banner illustration'
  },
  {
    id: 'facebook-cover',
    name: 'Facebook Cover Photo',
    width: 820,
    height: 360,
    category: 'Social',
    iconName: 'Facebook',
    description: 'Standard cover photo for business or personal page'
  },
  {
    id: 'blog-banner',
    name: 'Blog Featured Image',
    width: 1200,
    height: 630,
    category: 'Marketing',
    iconName: 'Layout',
    description: 'Optimized OpenGraph preview card for web articles'
  },
  {
    id: 'poster-a4',
    name: 'Poster (A4 Print)',
    width: 1240,
    height: 1754,
    category: 'Print',
    iconName: 'FileText',
    description: '150 DPI high resolution poster & flyer format'
  },
  {
    id: 'business-card',
    name: 'Business Card',
    width: 1050,
    height: 600,
    category: 'Print',
    iconName: 'CreditCard',
    description: '3.5 x 2 inch standard professional business card'
  }
];

export const FONT_FAMILIES = [
  { name: 'Inter', family: 'Inter, sans-serif' },
  { name: 'System Sans', family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' },
  { name: 'Georgia / Serif', family: 'Georgia, Cambria, "Times New Roman", Times, serif' },
  { name: 'Courier Monospaced', family: '"Courier New", Courier, monospace' },
  { name: 'Impact Headline', family: 'Impact, Haettenschweiler, "Franklin Gothic Bold", Charcoal, sans-serif' },
  { name: 'Trebuchet Clean', family: '"Trebuchet MS", "Lucida Grande", "Lucida Sans Unicode", sans-serif' },
  { name: 'Arial Black', family: '"Arial Black", Gadget, sans-serif' },
  { name: 'Palatino Refined', family: '"Palatino Linotype", "Book Antiqua", Palatino, serif' },
  { name: 'Comic Casual', family: '"Comic Sans MS", cursive, sans-serif' }
];

export const COLOR_PALETTES = [
  { name: 'Adobe Express Classic', colors: ['#6366F1', '#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#111827', '#F3F4F6'] },
  { name: 'Neon Cyberpunk', colors: ['#00FF66', '#00FFFF', '#FF00FF', '#FF0055', '#7F00FF', '#FFFF00', '#050510', '#1F1F3A'] },
  { name: 'Warm Sunset', colors: ['#FF5E62', '#FF9966', '#FFD166', '#06D6A0', '#118AB2', '#073B4C', '#FFF8F0', '#2E294E'] },
  { name: 'Modern Minimalist', colors: ['#000000', '#222222', '#555555', '#888888', '#CCCCCC', '#EEEEEE', '#FFFFFF', '#D946EF', '#0EA5E9'] }
];
