import { create } from 'zustand'

export type Currency = 'USD' | 'EUR' | 'THB' | 'SGD'

export const CURRENCIES: { code: Currency; symbol: string; label: string }[] = [
  { code: 'USD', symbol: '$',   label: 'US Dollar'         },
  { code: 'EUR', symbol: '€',   label: 'Euro'              },
  { code: 'THB', symbol: '฿',   label: 'Thai Baht'         },
  { code: 'SGD', symbol: 'S$',  label: 'Singapore Dollar'  },
]

interface CurrencyState {
  currency: Currency
  setCurrency: (c: Currency) => void
}

export const useCurrencyStore = create<CurrencyState>((set) => ({
  currency: 'USD',
  setCurrency: (currency) => set({ currency }),
}))
