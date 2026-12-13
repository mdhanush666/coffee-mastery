import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import {
  EXTRA_SHOT_PRICE,
  MILK_PRICES,
  SIZE_PRICES,
  type MenuItem,
  type MilkOption,
  type SizeOption,
  type TempOption,
} from '../data/menu';
import { calculateDrinkPrice, useCartStore } from '../store/useCartStore';

interface CustomizeModalProps {
  drink: MenuItem | null;
  onClose: () => void;
}

const TEMPS: TempOption[] = ['Hot', 'Iced'];
const SIZES: SizeOption[] = ['Small', 'Medium', 'Large'];
const MILKS: MilkOption[] = ['Black', 'Whole', 'Oat', 'Almond'];

export function CustomizeModal({ drink, onClose }: CustomizeModalProps) {
  const addItem = useCartStore((s) => s.addItem);

  const [temp, setTemp] = useState<TempOption>('Hot');
  const [size, setSize] = useState<SizeOption>('Medium');
  const [milk, setMilk] = useState<MilkOption>('Oat');
  const [extraShots, setExtraShots] = useState(0);

  useEffect(() => {
    if (!drink) return;
    setTemp(drink.category === 'Cold Brew' ? 'Iced' : 'Hot');
    setSize('Medium');
    setMilk(drink.category === 'Espresso' ? 'Black' : 'Oat');
    setExtraShots(0);
  }, [drink]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!drink) return null;

  const totalPrice = calculateDrinkPrice(drink.price, {
    temp,
    size,
    milk,
    extraShots,
  });

  const handleAdd = () => {
    addItem(drink, { temp, size, milk, extraShots });
    onClose();
  };

  return (
    <div className="backdrop" onClick={onClose}>
      <div
        className="modal-box"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="eyebrow" style={{ marginBottom: '0.35rem' }}>
              {drink.category}
            </span>
            <h3 className="drink-name" style={{ fontSize: '2rem' }}>
              {drink.name}
            </h3>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="option-group">
          <span className="option-label">Temperature</span>
          <div className="option-grid">
            {TEMPS.map((t) => (
              <button
                key={t}
                className={`option-pill ${temp === t ? 'selected' : ''}`}
                onClick={() => setTemp(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="option-group">
          <span className="option-label">Cup Size</span>
          <div className="option-grid">
            {SIZES.map((s) => (
              <button
                key={s}
                className={`option-pill ${size === s ? 'selected' : ''}`}
                onClick={() => setSize(s)}
              >
                {s}
                {SIZE_PRICES[s] > 0 ? ` (+$${SIZE_PRICES[s].toFixed(2)})` : ''}
              </button>
            ))}
          </div>
        </div>

        <div className="option-group">
          <span className="option-label">Milk Selection</span>
          <div className="option-grid">
            {MILKS.map((m) => (
              <button
                key={m}
                className={`option-pill ${milk === m ? 'selected' : ''}`}
                onClick={() => setMilk(m)}
              >
                {m}
                {MILK_PRICES[m] > 0 ? ` (+$${MILK_PRICES[m].toFixed(2)})` : ''}
              </button>
            ))}
          </div>
        </div>

        <div className="option-group">
          <span className="option-label">Espresso Boost</span>
          <div className="shots-row">
            <div>
              <div style={{ fontSize: '0.92rem', fontWeight: 500 }}>Extra Shot</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                +${EXTRA_SHOT_PRICE.toFixed(2)} per shot
              </div>
            </div>
            <div className="qty-controls">
              <button
                className="qty-btn"
                onClick={() => setExtraShots((prev) => Math.max(0, prev - 1))}
              >
                <Minus size={14} />
              </button>
              <span style={{ minWidth: '18px', textAlign: 'center' }}>
                {extraShots}
              </span>
              <button
                className="qty-btn"
                onClick={() => setExtraShots((prev) => Math.min(3, prev + 1))}
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>

        <button className="modal-submit" onClick={handleAdd}>
          Add to Order — ${totalPrice.toFixed(2)}
        </button>
      </div>
    </div>
  );
}