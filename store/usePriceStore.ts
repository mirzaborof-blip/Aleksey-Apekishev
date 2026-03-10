import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ProfnastilOption {
  id: string;
  name: string;
  priceSq: number;
}

export const defaultProfnastilOptions: ProfnastilOption[] = [
  { id: 'polimer_0_35', name: 'С полимерным покр. толщина 0,35мм', priceSq: 1300 },
  { id: 'tu_0_4', name: 'С покрытиями по ТУ толщина 0,4мм', priceSq: 1400 },
  { id: 'polimer_0_4', name: 'С полимерным покр. толщина 0,4мм', priceSq: 1491 },
  { id: 'polimer_0_5', name: 'С полимерным покр. толщина 0,5мм', priceSq: 1600 },
  { id: 'double_0_5', name: 'Двустороннее покр. толщина 0,5мм', priceSq: 1700 },
  { id: 'double_0_4', name: 'Двустороннее покр. толщина 0,4мм', priceSq: 1600 },
  { id: 'zinc_0_5', name: 'Без покрытия (оцинковка) толщина 0,5мм', priceSq: 1200 },
  { id: 'zinc_0_4', name: 'Без покрытия (оцинковка) толщина 0,4мм', priceSq: 1100 },
];

export interface Prices {
  materials: {
    evroshtaketnik: number;
    rabitza: number;
    '3d': number;
    zhaluzi: number;
  };
  profnastilOptions: ProfnastilOption[];
  components: {
    pillar60x60_2mm: number;
    pillar60x60_1_5mm: number;
    pillar80x80: number;
    lag: number;
    painting: number;
    gateBase: number;
    gatePerMeter: number;
    wicket: number;
    screw: number;
  };
  works: {
    fence: number;
    gateWicket: number;
  };
}

interface PriceStore {
  prices: Prices;
  updatePrices: (newPrices: Prices) => void;
}

const defaultPrices: Prices = {
  materials: {
    evroshtaketnik: 1399,
    rabitza: 739,
    '3d': 1100,
    zhaluzi: 4417,
  },
  profnastilOptions: defaultProfnastilOptions,
  components: {
    pillar60x60_2mm: 1253,
    pillar60x60_1_5mm: 950,
    pillar80x80: 1850,
    lag: 176,
    painting: 31,
    gateBase: 9622,
    gatePerMeter: 2000,
    wicket: 4669,
    screw: 3,
  },
  works: {
    fence: 810,
    gateWicket: 8370,
  }
};

export const usePriceStore = create<PriceStore>()(
  persist(
    (set) => ({
      prices: defaultPrices,
      updatePrices: (newPrices) => set({ prices: newPrices }),
    }),
    {
      name: 'price-storage',
      merge: (persistedState: any, currentState) => {
        // Deep merge to ensure new properties like profnastilOptions exist
        return {
          ...currentState,
          ...persistedState,
          prices: {
            ...currentState.prices,
            ...(persistedState?.prices || {}),
            materials: {
              ...currentState.prices.materials,
              ...(persistedState?.prices?.materials || {})
            },
            components: {
              ...currentState.prices.components,
              ...(persistedState?.prices?.components || {})
            },
            works: {
              ...currentState.prices.works,
              ...(persistedState?.prices?.works || {})
            },
            profnastilOptions: persistedState?.prices?.profnastilOptions || currentState.prices.profnastilOptions
          }
        };
      }
    }
  )
);
