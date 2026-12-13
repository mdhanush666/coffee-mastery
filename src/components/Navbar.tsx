import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

export function Navbar() {
  const items = useCartStore((s) => s.items);
  const openCart = useCartStore((s) => s.openCart);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="navbar">
      <button className="nav-brand" onClick={() => scrollTo('story')}>
        MD<span>.</span>
      </button>

      <nav className="nav-links">
        <button className="nav-link" onClick={() => scrollTo('story')}>
          Story
        </button>
        <button className="nav-link" onClick={() => scrollTo('craft')}>
          The Craft
        </button>
        <button className="nav-link" onClick={() => scrollTo('menu')}>
          Menu
        </button>
      </nav>

      <button className="cart-btn" onClick={openCart}>
        <ShoppingBag size={16} />
        <span>Order</span>
        {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
      </button>
    </header>
  );
}