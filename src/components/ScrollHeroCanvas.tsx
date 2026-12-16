import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Match this number to the exact number of .webp files in public/frames/
const TOTAL_FRAMES = 180;

function getFrameUrl(index: number): string {
  const num = String(index + 1).padStart(4, '0');
  return `${import.meta.env.BASE_URL}frames/frame_${num}.webp`;
}

// Draws any 16:9 frame cleanly across both desktop & mobile screens (like CSS object-fit: cover)
function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawW = canvasWidth;
  let drawH = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawH = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawH) / 2;
  } else {
    drawW = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawW) / 2;
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

export function ScrollHeroCanvas() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);

  const [hudProgress, setHudProgress] = useState(0);
  const [loadPercent, setLoadPercent] = useState(0);
  const [missingAssets, setMissingAssets] = useState(false);

  const renderFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[frameIndex];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawImageCover(ctx, img, width, height);
  };

  // Preload all WebP frames into memory
  useEffect(() => {
    let loaded = 0;
    let failed = 0;
    const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);

      img.onload = () => {
        loaded++;
        setLoadPercent(Math.round(((loaded + failed) / TOTAL_FRAMES) * 100));
        if (i === 0) {
          renderFrame(0);
        }
      };

      img.onerror = () => {
        failed++;
        setLoadPercent(Math.round(((loaded + failed) / TOTAL_FRAMES) * 100));
        if (failed === TOTAL_FRAMES) {
          setMissingAssets(true);
        }
      };

      imgs[i] = img;
    }

    imagesRef.current = imgs;

    const handleResize = () => renderFrame(currentFrameRef.current);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // GSAP Pinned Scroll Runway synced to frame index
  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=5200',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            setHudProgress(self.progress);
            const targetFrame = Math.min(
              TOTAL_FRAMES - 1,
              Math.floor(self.progress * (TOTAL_FRAMES - 1))
            );
            if (targetFrame !== currentFrameRef.current) {
              currentFrameRef.current = targetFrame;
              renderFrame(targetFrame);
            }
          },
        },
      });

      tl.to({}, { duration: 1 }, 0);

      // Step 1: Whole Beans
      tl.to('.step-1', { autoAlpha: 0, y: -45, duration: 0.12, ease: 'power2.in' }, 0.1);

      // Step 2: Precision Grind
      tl.fromTo(
        '.step-2',
        { autoAlpha: 0, y: 45 },
        { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out' },
        0.18
      );
      tl.to('.step-2', { autoAlpha: 0, y: -45, duration: 0.08, ease: 'power2.in' }, 0.34);

      // Step 3: Gather & Tamp
      tl.fromTo(
        '.step-3',
        { autoAlpha: 0, y: 45 },
        { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out' },
        0.38
      );
      tl.to('.step-3', { autoAlpha: 0, y: -45, duration: 0.08, ease: 'power2.in' }, 0.54);

      // Step 4: Extraction
      tl.fromTo(
        '.step-4',
        { autoAlpha: 0, y: 45 },
        { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out' },
        0.58
      );
      tl.to('.step-4', { autoAlpha: 0, y: -45, duration: 0.08, ease: 'power2.in' }, 0.74);

      // Step 5: Final Pour CTA
      tl.fromTo(
        '.step-5',
        { autoAlpha: 0, y: 45 },
        { autoAlpha: 1, y: 0, duration: 0.1, ease: 'power2.out' },
        0.78
      );
    },
    { scope: sectionRef }
  );

  // const currentFrame = Math.min(
  //   TOTAL_FRAMES,
  //   Math.floor(hudProgress * (TOTAL_FRAMES - 1)) + 1
  // );

  const jumpToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  let currentStageNum = '01';
  let currentStageName = 'WHOLE BEAN';
  let telemetryLabel = 'Roast: 204°C • Single-Origin';

  if (hudProgress > 0.18 && hudProgress <= 0.38) {
    currentStageNum = '02';
    currentStageName = 'BURR GRIND';
    telemetryLabel = 'Size: 240μm • Conical Steel';
  } else if (hudProgress > 0.38 && hudProgress <= 0.58) {
    currentStageNum = '03';
    currentStageName = 'GATHER & TAMP';
    telemetryLabel = 'Dose: 18.5g • Tamp: 30 lbs';
  } else if (hudProgress > 0.58 && hudProgress <= 0.78) {
    currentStageNum = '04';
    currentStageName = 'EXTRACTION';
    telemetryLabel = 'Pressure: 9.0 Bars • 93.5°C';
  } else if (hudProgress > 0.78) {
    currentStageNum = '05';
    currentStageName = 'THE POUR';
    telemetryLabel = 'Yield: 38g • Double Ristretto';
  }

  return (
    <section id="story" ref={sectionRef} className="hero-runway">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-vignette" />

      {/* Subtle preloader indicator while frames stream in */}
      {loadPercent < 100 && !missingAssets && (
        <div
          style={{
            position: 'fixed',
            bottom: '4.5rem',
            right: '2rem',
            zIndex: 40,
            padding: '0.45rem 0.9rem',
            borderRadius: '999px',
            background: 'rgba(11, 8, 7, 0.75)',
            border: '1px solid rgba(212, 163, 115, 0.3)',
            fontSize: '0.72rem',
            letterSpacing: '0.12em',
            color: '#e8be92',
          }}
        >
          LOADING FRAMES • {loadPercent}%
        </div>
      )}

      {/* Helpful notice if public/frames hasn't been populated yet */}
      {missingAssets && (
        <div
          style={{
            position: 'absolute',
            top: '5.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 30,
            padding: '0.7rem 1.25rem',
            borderRadius: '12px',
            background: 'rgba(212, 163, 115, 0.14)',
            border: '1px solid rgba(212, 163, 115, 0.4)',
            fontSize: '0.8rem',
            color: '#f5efe6',
          }}
        >
          Add extracted frames to <code>public/frames/frame_0001.webp</code> to see photorealistic scrubbing.
        </div>
      )}

      <div className="story-layer">
        <div className="story-beat beat-center step-1">
          <span className="eyebrow">Stage 01 • The Origin</span>
          <h1 className="hero-title">
            Wake The <em>Beans.</em>
          </h1>
          <p className="beat-copy">
            High-altitude Ethiopian micro-lot beans roasted to order to unlock
            natural wild berry and dark cacao aromatics.
          </p>
          <div className="scroll-cue">
            <span>Scroll to pour</span>
            <ArrowDown size={14} />
          </div>
        </div>

        <div className="story-beat beat-left step-2" style={{ opacity: 0, visibility: 'hidden' }}>
          <span className="eyebrow">Stage 02 • Shattered</span>
          <h2 className="beat-title">Precision Grind.</h2>
          <p className="beat-copy">
            64mm conical steel burrs shatter roasted beans into uniform
            240-micron crystals without scorching delicate oils.
          </p>
        </div>

        <div className="story-beat beat-right step-3" style={{ opacity: 0, visibility: 'hidden' }}>
          <span className="eyebrow">Stage 03 • The Basket</span>
          <h2 className="beat-title">Gathered &amp; Tamped.</h2>
          <p className="beat-copy">
            18.5 grams of fresh grounds leveled and compressed under 30 pounds
            of calibrated pressure for an even extraction bed.
          </p>
        </div>

        <div className="story-beat beat-left step-4" style={{ opacity: 0, visibility: 'hidden' }}>
          <span className="eyebrow">Stage 04 • The Pressure</span>
          <h2 className="beat-title">9 Bars of Silk.</h2>
          <p className="beat-copy">
            93.5°C water driven through the compacted puck, extracting thick,
            tiger-striped golden crema.
          </p>
        </div>

        <div className="story-beat beat-center step-5" style={{ opacity: 0, visibility: 'hidden' }}>
          <span className="eyebrow">Stage 05 • The Result</span>
          <h2 className="hero-title">
            Poured to <em>Perfection.</em>
          </h2>
          <p className="beat-copy">
            Freshly pulled double ristretto cascading into crystal glass—ready
            to customize and order.
          </p>
          <button className="primary-btn" onClick={jumpToMenu}>
            <span>Explore The Menu</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="hero-hud">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span>
            Stage {currentStageNum} • {currentStageName}
          </span>
          <span style={{ fontSize: '0.64rem', color: '#d4a373' }}>
            {telemetryLabel}
          </span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ transform: `scaleX(${Math.max(0.02, hudProgress)})` }}
          />
        </div>
        {/* <span>
          Frame {String(currentFrame).padStart(3, '0')} / {TOTAL_FRAMES}
        </span> */}
      </div>
    </section>
  );
}