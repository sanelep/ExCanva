import { TemplateItem } from '../types/editor';

export const TEMPLATES: TemplateItem[] = [
  {
    id: 'tpl-tech-summit',
    title: 'Future Tech Summit 2026',
    category: 'Events & Conferences',
    width: 1080,
    height: 1080,
    backgroundColor: '#0f172a',
    thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&auto=format&fit=crop&q=80',
    elements: [
      {
        type: 'rect',
        options: {
          left: 60,
          top: 60,
          width: 960,
          height: 960,
          fill: 'transparent',
          stroke: '#6366f1',
          strokeWidth: 4,
          rx: 24,
          ry: 24
        }
      },
      {
        type: 'circle',
        options: {
          left: 700,
          top: 150,
          radius: 140,
          fill: '#8b5cf6',
          opacity: 0.3
        }
      },
      {
        type: 'text',
        options: {
          text: 'ANNUAL TECH SUMMIT',
          left: 100,
          top: 180,
          fontSize: 28,
          fill: '#38bdf8',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 'bold',
          charSpacing: 200
        }
      },
      {
        type: 'text',
        options: {
          text: 'AI & NEXT GEN\nWEB SYSTEMS',
          left: 100,
          top: 240,
          fontSize: 72,
          fill: '#ffffff',
          fontFamily: 'Impact, Haettenschweiler, sans-serif',
          lineHeight: 1.1
        }
      },
      {
        type: 'rect',
        options: {
          left: 100,
          top: 450,
          width: 240,
          height: 8,
          fill: '#ec4899'
        }
      },
      {
        type: 'text',
        options: {
          text: 'Keynote speakers from top global labs & open source maintainers.\nJoin us for 3 days of workshops, live coding, and networking.',
          left: 100,
          top: 500,
          fontSize: 26,
          fill: '#cbd5e1',
          fontFamily: 'Inter, sans-serif',
          width: 800
        }
      },
      {
        type: 'rect',
        options: {
          left: 100,
          top: 800,
          width: 280,
          height: 70,
          fill: '#6366f1',
          rx: 35,
          ry: 35
        }
      },
      {
        type: 'text',
        options: {
          text: 'REGISTER NOW →',
          left: 135,
          top: 822,
          fontSize: 22,
          fill: '#ffffff',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 'bold'
        }
      }
    ]
  },
  {
    id: 'tpl-coffee-promo',
    title: 'Artisan Coffee Roasters Sale',
    category: 'Food & Retail',
    width: 1080,
    height: 1080,
    backgroundColor: '#271c19',
    thumbnail: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&auto=format&fit=crop&q=80',
    elements: [
      {
        type: 'rect',
        options: {
          left: 0,
          top: 540,
          width: 1080,
          height: 540,
          fill: '#3e2723'
        }
      },
      {
        type: 'text',
        options: {
          text: 'FRESH ROASTED',
          left: 120,
          top: 160,
          fontSize: 32,
          fill: '#d7ccc8',
          fontFamily: 'Georgia, serif',
          charSpacing: 400
        }
      },
      {
        type: 'text',
        options: {
          text: 'MORNING\nBREW 30% OFF',
          left: 120,
          top: 230,
          fontSize: 80,
          fill: '#ffb74d',
          fontFamily: 'Georgia, serif',
          fontWeight: 'bold',
          lineHeight: 1.05
        }
      },
      {
        type: 'text',
        options: {
          text: 'Use online promo code: BREW2026\nAvailable for all single-origin Ethiopian and Colombian beans.',
          left: 120,
          top: 650,
          fontSize: 30,
          fill: '#efebe9',
          fontFamily: 'Inter, sans-serif'
        }
      },
      {
        type: 'circle',
        options: {
          left: 780,
          top: 720,
          radius: 110,
          fill: '#ffb74d'
        }
      },
      {
        type: 'text',
        options: {
          text: 'LIMITED\nTIME',
          left: 830,
          top: 790,
          fontSize: 30,
          fill: '#3e2723',
          fontWeight: 'bold',
          textAlign: 'center'
        }
      }
    ]
  },
  {
    id: 'tpl-synthwave-music',
    title: 'Neon Synthwave Live Party',
    category: 'Music & Art',
    width: 1080,
    height: 1350,
    backgroundColor: '#0b0c10',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    elements: [
      {
        type: 'circle',
        options: {
          left: 290,
          top: 250,
          radius: 250,
          fill: '#ff007f',
          opacity: 0.85
        }
      },
      {
        type: 'rect',
        options: {
          left: 0,
          top: 700,
          width: 1080,
          height: 650,
          fill: '#1f2833'
        }
      },
      {
        type: 'text',
        options: {
          text: 'MIDNIGHT RETRO',
          left: 100,
          top: 780,
          fontSize: 36,
          fill: '#00ffff',
          fontFamily: 'Courier New, monospace',
          fontWeight: 'bold',
          charSpacing: 300
        }
      },
      {
        type: 'text',
        options: {
          text: 'SYNTHWAVE\nNIGHTS',
          left: 100,
          top: 850,
          fontSize: 90,
          fill: '#ffffff',
          fontFamily: 'Impact, sans-serif',
          lineHeight: 1.0,
          shadow: '0px 4px 20px #ff007f'
        }
      },
      {
        type: 'text',
        options: {
          text: 'FRIDAY • OCTOBER 31 • DOWNTOWN ARENA',
          left: 100,
          top: 1150,
          fontSize: 28,
          fill: '#66fcf1',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 'bold'
        }
      }
    ]
  },
  {
    id: 'tpl-youtube-gaming',
    title: 'Epic Gaming Montage Cover',
    category: 'Social Media',
    width: 1280,
    height: 720,
    backgroundColor: '#111827',
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500&auto=format&fit=crop&q=80',
    elements: [
      {
        type: 'rect',
        options: {
          left: 40,
          top: 40,
          width: 1200,
          height: 640,
          fill: 'transparent',
          stroke: '#e11d48',
          strokeWidth: 8
        }
      },
      {
        type: 'rect',
        options: {
          left: 80,
          top: 140,
          width: 320,
          height: 60,
          fill: '#e11d48',
          rx: 8,
          ry: 8
        }
      },
      {
        type: 'text',
        options: {
          text: 'TOP 10 BEST PLAYS',
          left: 105,
          top: 153,
          fontSize: 28,
          fill: '#ffffff',
          fontFamily: 'Impact, sans-serif'
        }
      },
      {
        type: 'text',
        options: {
          text: 'UNSTOPPABLE\nCHAMPION',
          left: 80,
          top: 230,
          fontSize: 100,
          fill: '#fbbf24',
          fontFamily: 'Impact, sans-serif',
          lineHeight: 0.95,
          stroke: '#000000',
          strokeWidth: 3
        }
      },
      {
        type: 'text',
        options: {
          text: 'PRO TIPS & TRICKS FOR SEASON 12',
          left: 80,
          top: 470,
          fontSize: 32,
          fill: '#f3f4f6',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 'bold'
        }
      }
    ]
  },
  {
    id: 'tpl-quote-minimal',
    title: 'Daily Inspiration Quote',
    category: 'Quotes',
    width: 1080,
    height: 1080,
    backgroundColor: '#f8fafc',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=80',
    elements: [
      {
        type: 'circle',
        options: {
          left: 140,
          top: 140,
          radius: 80,
          fill: '#e0f2fe'
        }
      },
      {
        type: 'text',
        options: {
          text: '“',
          left: 180,
          top: 130,
          fontSize: 180,
          fill: '#0284c7',
          fontFamily: 'Georgia, serif'
        }
      },
      {
        type: 'text',
        options: {
          text: 'Simplicity is about subtracting the obvious and adding the meaningful.',
          left: 140,
          top: 360,
          fontSize: 64,
          fill: '#0f172a',
          fontFamily: 'Georgia, serif',
          lineHeight: 1.3,
          width: 800
        }
      },
      {
        type: 'rect',
        options: {
          left: 140,
          top: 760,
          width: 120,
          height: 6,
          fill: '#0284c7'
        }
      },
      {
        type: 'text',
        options: {
          text: 'JOHN MAEDA — THE LAWS OF SIMPLICITY',
          left: 140,
          top: 800,
          fontSize: 22,
          fill: '#64748b',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 'bold',
          charSpacing: 200
        }
      }
    ]
  }
];
