import { useState } from 'react';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { Navbar } from './components/Navbar';
import { ScrollHeroCanvas } from './components/ScrollHeroCanvas';
import { CraftSection } from './components/CraftSection';
import { MenuSection } from './components/MenuSection';
import { CustomizeModal } from './components/CustomizeModal';
import { CartDrawer } from './components/CartDrawer';
import type { MenuItem } from './data/menu';

function App() {
  const [selectedDrink, setSelectedDrink] = useState<MenuItem | null>(null);

  return (
    <SmoothScrollProvider>
      <Navbar />
      <main>
        <ScrollHeroCanvas />
        <CraftSection />
        <MenuSection onSelectDrink={setSelectedDrink} />
      </main>
      <footer className="footer">
        <div className="nav-brand" style={{ fontSize: '1.15rem' }}>
          MD<span>.</span> ROAST
        </div>
        <span>Crafted with React 19, GSAP ScrollTrigger &amp; Lenis</span>
      </footer>

      <CustomizeModal
        drink={selectedDrink}
        onClose={() => setSelectedDrink(null)}
      />
      <CartDrawer />
    </SmoothScrollProvider>
  );
}

export default App;