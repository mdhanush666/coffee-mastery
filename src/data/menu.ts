export type DrinkCategory = 'Espresso' | 'Signature' | 'Cold Brew';
export type TempOption = 'Hot' | 'Iced';
export type SizeOption = 'Small' | 'Medium' | 'Large';
export type MilkOption = 'Whole' | 'Oat' | 'Almond' | 'Black';

export interface MenuItem {
  id: string;
  name: string;
  category: DrinkCategory;
  price: number;
  tag: string;
  description: string;
  notes: string[];
  accentFrom: string;
  accentTo: string;
  cremaColor: string;
}

export interface DrinkCustomization {
  temp: TempOption;
  size: SizeOption;
  milk: MilkOption;
  extraShots: number;
}

export interface CartItem {
  cartKey: string;
  drink: MenuItem;
  customization: DrinkCustomization;
  unitPrice: number;
  quantity: number;
}

export const SIZE_PRICES: Record<SizeOption, number> = {
  Small: 0,
  Medium: 0.8,
  Large: 1.5,
};

export const MILK_PRICES: Record<MilkOption, number> = {
  Black: 0,
  Whole: 0,
  Oat: 0.75,
  Almond: 0.75,
};

export const EXTRA_SHOT_PRICE = 1.2;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'md-gold-espresso',
    name: 'MD Gold Espresso',
    category: 'Espresso',
    price: 4.5,
    tag: 'House Flagship',
    description:
      'Double ristretto pulled at 9 bars from Ethiopian Yirgacheffe micro-lot beans with thick tiger-striped crema.',
    notes: ['Dark Cacao', 'Bergamot', 'Molasses'],
    accentFrom: '#2d1a10',
    accentTo: '#120b08',
    cremaColor: '#d49a5a',
  },
  {
    id: 'velvet-oat-latte',
    name: 'Velvet Smoked Oat Latte',
    category: 'Signature',
    price: 6.2,
    tag: 'Bestseller',
    description:
      'Silky micro-foamed barista oat milk poured over a double espresso infused with Madagascar vanilla bean.',
    notes: ['Toasted Oat', 'Vanilla Bean', 'Caramel'],
    accentFrom: '#3a2518',
    accentTo: '#17100c',
    cremaColor: '#e5c199',
  },
  {
    id: 'kyoto-amber-coldbrew',
    name: 'Kyoto 18-Hour Cold Brew',
    category: 'Cold Brew',
    price: 5.8,
    tag: 'Slow Drip',
    description:
      'Single-drop ice extraction steeped for 18 hours for wine-like clarity, zero bitterness, and crisp finish.',
    notes: ['Black Cherry', 'Amber Honey', 'Smooth'],
    accentFrom: '#261712',
    accentTo: '#0e0908',
    cremaColor: '#b9783f',
  },
  {
    id: 'brown-butter-cortado',
    name: 'Brown Butter Cortado',
    category: 'Espresso',
    price: 5.2,
    tag: 'Barista Pick',
    description:
      'Equal parts rich espresso and warm textured milk finished with a whisper of toasted brown-butter caramel.',
    notes: ['Hazelnut', 'Toffee', 'Velvet'],
    accentFrom: '#382214',
    accentTo: '#140c08',
    cremaColor: '#dfad78',
  },
  {
    id: 'citrus-espresso-tonic',
    name: 'Yuzu Espresso Tonic',
    category: 'Cold Brew',
    price: 6.4,
    tag: 'Refreshing',
    description:
      'Bright floral espresso layered over chilled botanical tonic water and fresh Japanese yuzu peel.',
    notes: ['Yuzu Zest', 'Jasmine', 'Crisp'],
    accentFrom: '#332515',
    accentTo: '#130e08',
    cremaColor: '#e2b66c',
  },
  {
    id: 'spiced-cardamom-mocha',
    name: 'Cardamom Dark Mocha',
    category: 'Signature',
    price: 6.5,
    tag: 'Limited Roast',
    description:
      '70% single-origin dark chocolate melted directly into fresh espresso with crushed green cardamom.',
    notes: ['70% Cacao', 'Cardamom', 'Warm Spice'],
    accentFrom: '#2c1816',
    accentTo: '#120a09',
    cremaColor: '#c78a59',
  },
];