import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const CRAFT_PILLARS = [
  {
    num: '01',
    title: 'Direct-Trade Origin',
    text: 'Harvested by hand at 2,100 meters in Yirgacheffe and Huila, washed in cold mountain spring water and sun-dried on raised beds.',
    meta: 'Elevation • 2,100M',
  },
  {
    num: '02',
    title: 'Precision Roast Curve',
    text: 'Small 12kg drum roasts monitored in real time so every bean hits first crack cleanly—maximizing sweetness and body.',
    meta: 'Profile • Medium-Light',
  },
  {
    num: '03',
    title: 'Calibrated Extraction',
    text: 'Dialed in every morning for humidity and grind distribution, delivering balanced acidity and a syrupy golden finish.',
    meta: 'Pressure • 9.0 Bars',
  },
];

export function CraftSection() {
  const craftRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.craft-card',
        { y: 55, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.craft-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    },
    { scope: craftRef }
  );

  return (
    <section id="craft" ref={craftRef} className="craft-section">
      <div className="section-inner">
        <div className="craft-header">
          <div>
            <span className="eyebrow" style={{ color: '#8f5f32' }}>
              The Roasting Philosophy
            </span>
            <h2 className="section-heading">
              Wake The Beans.
              <br />
              Taste Every Layer.
            </h2>
          </div>
          <p className="craft-intro">
            Great coffee is physics and patience working together. From farm
            fermentation to the final pour, we treat every cup like a small
            piece of culinary architecture.
          </p>
        </div>

        <div className="craft-grid">
          {CRAFT_PILLARS.map((item) => (
            <article key={item.num} className="craft-card">
              <div>
                <div className="craft-num">{item.num}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <div className="craft-meta">{item.meta}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}