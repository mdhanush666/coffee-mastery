import { useState } from 'react';
import { MENU_ITEMS, type DrinkCategory, type MenuItem } from '../data/menu';

interface MenuSectionProps {
  onSelectDrink: (drink: MenuItem) => void;
}

const CATEGORIES: Array<'All' | DrinkCategory> = [
  'All',
  'Espresso',
  'Signature',
  'Cold Brew',
];

export function MenuSection({ onSelectDrink }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | DrinkCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="menu-section">
      <div className="section-inner">
        <div className="menu-top">
          <div>
            <span className="eyebrow">Signature Bar Menu</span>
            <h2 className="section-heading">Craft Your Cup</h2>
          </div>

          <div className="category-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`pill-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-grid">
          {filtered.map((drink) => (
            <article key={drink.id} className="drink-card">
              <div
                className="drink-visual"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${drink.accentFrom}, ${drink.accentTo})`,
                }}
              >
                <span className="drink-tag">{drink.tag}</span>

                {/* Stylized Top-Down Cup Illustration */}
                <svg width="116" height="116" viewBox="0 0 120 120" fill="none">
                  <circle cx="60" cy="60" r="46" fill="#1b1411" stroke="#d4a373" strokeOpacity="0.45" strokeWidth="1.5" />
                  <circle cx="60" cy="60" r="37" fill="#261208" />
                  <circle cx="60" cy="60" r="32" fill={drink.cremaColor} fillOpacity="0.22" />
                  <path
                    d="M42 56C47 46 65 44 74 52C82 60 76 76 62 77C50 78 44 68 50 61"
                    stroke={drink.cremaColor}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeOpacity="0.85"
                  />
                  <circle cx="48" cy="48" r="5" fill="#fff3e0" fillOpacity="0.16" />
                </svg>
              </div>

              <div className="drink-body">
                <div className="drink-row">
                  <h3 className="drink-name">{drink.name}</h3>
                  <span className="drink-price">${drink.price.toFixed(2)}</span>
                </div>
                <p className="drink-desc">{drink.description}</p>

                <div className="drink-notes">
                  {drink.notes.map((note) => (
                    <span key={note} className="note-chip">
                      {note}
                    </span>
                  ))}
                </div>

                <button
                  className="order-card-btn"
                  onClick={() => onSelectDrink(drink)}
                >
                  Customize &amp; Order
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}