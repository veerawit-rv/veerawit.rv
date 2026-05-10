export type CountryCode = 'IN' | 'NP' | 'MM' | 'TH' | 'BT'

export interface Country {
  code: CountryCode
  name: string
  nativeName: string
  tagline: string
  description: string
  accent: string
  traditions: string[]
}

export const COUNTRIES: Country[] = [
  {
    code: 'IN',
    name: 'India',
    nativeName: 'भारत',
    tagline: 'The Cosmic Origin',
    description: 'Where gods were born and sacred art first breathed life into stone and bronze.',
    accent: '#FF6B35',
    traditions: ['Hindu', 'Buddhist', 'Jain'],
  },
  {
    code: 'NP',
    name: 'Nepal',
    nativeName: 'नेपाल',
    tagline: 'The Himalayan Sanctum',
    description: 'Where earth meets heaven and ancient Newari craftsmen gilded the divine in gold.',
    accent: '#C0392B',
    traditions: ['Vajrayana', 'Newari', 'Hindu'],
  },
  {
    code: 'MM',
    name: 'Myanmar',
    nativeName: 'မြန်မာ',
    tagline: 'The Golden Land',
    description: 'A thousand pagodas reaching skyward, each a vessel for the compassion of the Buddha.',
    accent: '#F39C12',
    traditions: ['Theravada', 'Mandalay', 'Bagan'],
  },
  {
    code: 'TH',
    name: 'Thailand',
    nativeName: 'ไทย',
    tagline: 'The Kingdom of Grace',
    description: 'Where royal patronage elevated Buddhist art to an expression of sovereign devotion.',
    accent: '#27AE60',
    traditions: ['Theravada', 'Sukhothai', 'Ayutthaya'],
  },
  {
    code: 'BT',
    name: 'Bhutan',
    nativeName: 'འབྲུག་ཡུལ',
    tagline: 'The Thunder Dragon Realm',
    description: 'The last Himalayan kingdom where sacred art remains inseparable from daily life.',
    accent: '#8E44AD',
    traditions: ['Drukpa Kagyu', 'Dzong', 'Thangka'],
  },
]

export const COUNTRY_MAP: Record<CountryCode, Country> = Object.fromEntries(
  COUNTRIES.map((c) => [c.code, c])
) as Record<CountryCode, Country>
