import { useEffect, useRef, useState } from 'react';
import type { FilmId } from './data';

const files = import.meta.glob<string>('./media/*.{webp,mp4,svg}', { eager: true, query: '?url', import: 'default' });
/** Endereço de um arquivo de src/nova/media. */
export const media = (name: string) => files[`./media/${name}`] ?? '';

const ALT: Record<FilmId, string> = {
  clique: 'Mulher sem sono, na cama, com a mão no pescoço e o rosto iluminado pelo celular',
  toque: 'A mesma mulher, agora interessada, tocando na tela do celular',
  quase: 'Ela baixa o celular e olha para a janela, quase desistindo',
  manha: 'De manhã, ela acorda descansada, abraçada ao travesseiro novo',
  dono: 'Dono da loja trabalhando sozinho no notebook, à noite, com o travesseiro na mesa',
  dados: 'De manhã, o dono da loja toma café e lê os resultados no notebook',
  moeda: 'Moeda roxa com o símbolo da Clickzz, girando',
};

/**
 * A imagem aparece na hora e o vídeo entra por cima quando começa a tocar. Fora da tela, inativa,
 * com economia de dados ou com movimento reduzido, fica só a imagem.
 */
export function Film({ id, motion, active = true, priority, className = '' }: { id: FilmId; motion?: boolean; active?: boolean; priority?: boolean; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [on, setOn] = useState(false);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const square = id === 'moeda';
  useEffect(() => {
    const el = box.current;
    if (!el || !motion) return;
    const obs = new IntersectionObserver(([e]) => setOn(!!e?.isIntersecting), { rootMargin: '120px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, [motion]);
  // Só baixa o vídeo quando a cena entra em uso pela primeira vez.
  useEffect(() => {
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (on && active && !save && !matchMedia('(prefers-reduced-motion: reduce)').matches) setNear(true);
  }, [on, active]);
  useEffect(() => {
    if (!near) return;
    const small = matchMedia('(max-width: 1023px)');
    const pick = () => setSrc(media(`${id}${!square && small.matches ? '-m' : ''}.mp4`));
    pick();
    small.addEventListener('change', pick);
    return () => small.removeEventListener('change', pick);
  }, [near, id, square]);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    // O navegador pode recusar (economia de bateria no iPhone): a imagem continua lá.
    if (on && active) el.play().catch(() => setPlaying(false));
    else el.pause();
  }, [on, active, src]);
  const fit = 'absolute inset-0 h-full w-full object-cover';
  return (
    <div ref={box} className={`overflow-hidden ${className}`}>
      <picture>
        {!square && <source media="(max-width: 1023px)" srcSet={media(`${id}-m.webp`)} />}
        <img src={media(`${id}.webp`)} alt={ALT[id]} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" className={fit} />
      </picture>
      {src && (
        <video ref={video} src={src} muted loop playsInline preload="auto" aria-hidden tabIndex={-1} onPlaying={() => setPlaying(true)} className={`${fit} transition-opacity duration-500 ${playing ? '' : 'opacity-0'}`} />
      )}
    </div>
  );
}
