import { useEffect, useRef, useState, type PointerEvent } from 'react';
import shield from '@/assets/art/shield.webp';
import bolt from '@/assets/art/bolt.webp';
import lock from '@/assets/art/lock.webp';
import chart from '@/assets/art/chart.webp';
import cloud from '@/assets/art/cloud.webp';
import crown from '@/assets/art/crown.webp';

export function useCountUp(target: number) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(target);
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 1400);
      setV(target * (1 - (1 - k) ** 3));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return v;
}

export const Ambient = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0;
    const move = (e: globalThis.PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--px', `${e.clientX / innerWidth - 0.5}`);
        ref.current?.style.setProperty('--py', `${e.clientY / innerHeight - 0.5}`);
      });
    };
    addEventListener('pointermove', move, { passive: true });
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div className="ambient" aria-hidden="true" ref={ref}>
      <span className="glow a" /><span className="glow b" /><span className="glow c" />
      {[0, 1].map((layer) => (
        <div className={`depth d${layer}`} key={layer}>
          {Array.from({ length: 12 }, (_, i) => {
            const n = i * 2 + layer;
            return <i key={n} style={{ left: `${(n * 37) % 100}%`, top: `${(n * 53) % 100}%`, animationDelay: `${-n * 1.3}s`, animationDuration: `${9 + (n % 5) * 2}s` }} />;
          })}
        </div>
      ))}
    </div>
  );
};

const tilt = (e: PointerEvent<HTMLDivElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${(e.clientX - r.left) / r.width - 0.5}`);
  e.currentTarget.style.setProperty('--y', `${(e.clientY - r.top) / r.height - 0.5}`);
};

export const ShieldScene = () => (
  <div className="art" aria-hidden="true" onPointerMove={tilt}>
    <img className="cl a" src={cloud} alt="" /><img className="cl b" src={cloud} alt="" />
    <img className="hero-shield" src={shield} alt="" />
    <img className="fl f1" src={bolt} alt="" /><img className="fl f2" src={chart} alt="" /><img className="fl f3" src={lock} alt="" />
  </div>
);

export const CrownArt = () => <img className="trophy" src={crown} alt="" />;
