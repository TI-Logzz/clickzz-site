import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';

export const brl = (v: number, d = 0) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: d, maximumFractionDigits: d });
export const wrap = 'mx-auto w-full max-w-7xl px-5 md:px-8';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Avança em laço enquanto o bloco está visível. Com movimento reduzido, para em `rest`. */
export function useLoop(count: number, ms: number, rest: number, on = true) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(() => (calm() ? rest : 0));
  useEffect(() => {
    const el = ref.current;
    if (!el || !on || calm()) return;
    let timer = 0;
    const obs = new IntersectionObserver(
      ([e]) => {
        clearInterval(timer);
        if (e?.isIntersecting) timer = window.setInterval(() => setStep((s) => (s + 1) % count), ms);
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => {
      clearInterval(timer);
      obs.disconnect();
    };
  }, [count, ms, on]);
  return [ref, step, setStep] as const;
}

/** Índice da cena conforme a rolagem dentro de uma trilha alta com conteúdo fixo. */
export function useScene(track: RefObject<HTMLElement | null>, count: number) {
  const [scene, setScene] = useState(0);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = track.current;
      if (!el || !el.offsetHeight) return;
      const p = -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight);
      setScene(Math.min(count - 1, Math.max(0, Math.floor(p * count))));
    };
    const ask = () => {
      raf ||= requestAnimationFrame(read);
    };
    read();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', ask);
      removeEventListener('resize', ask);
    };
  }, [track, count]);
  return scene;
}

export function Title({ children, sub, dark = true }: { children: ReactNode; sub?: ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-[2.05rem] font-bold leading-[1.08] sm:text-5xl">{children}</h2>
      {sub && <p className={`mt-5 max-w-2xl text-pretty text-lg leading-relaxed ${dark ? 'text-soft' : 'text-pensoft'}`}>{sub}</p>}
    </div>
  );
}

/** Leva o número exibido até o alvo, contando. */
export function useCount(to: number) {
  const [shown, setShown] = useState(to),
    now = useRef(to);
  useEffect(() => {
    const from = now.current,
      start = performance.now();
    if (from === to) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      now.current = to;
      setShown(to);
      return;
    }
    let raf = requestAnimationFrame(function tick(t) {
      const k = Math.min(1, (t - start) / 800);
      now.current = from + (to - from) * (1 - (1 - k) ** 3);
      setShown(now.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return Math.round(shown);
}

/** Desenha o conteúdo em `width` x `height` e encolhe até caber na largura disponível. */
export function Fit({ width, height, children, className = '' }: { width: number; height: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setK(e!.contentRect.width / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <div className="absolute left-0 top-0 origin-top-left overflow-hidden" style={{ width, height, transform: `scale(${k || 1})`, opacity: k ? 1 : 0 }}>
        {children}
      </div>
    </div>
  );
}
