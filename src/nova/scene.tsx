import { useEffect, useRef, useState, type ReactNode } from 'react';
import { media } from './film';

/** Fotos com a tela do aparelho transparente, em 1600 x 893. `screen`: x, y, largura e altura da tela. `frame`: o que não pode sair do quadro, quando é mais do que a tela. */
type Box = [number, number, number, number];
const SCENES = {
  pagina: { screen: [416, 169, 768, 443], native: 1280, alt: 'Monitor em um estúdio à noite, mostrando uma página de venda' },
  quiz: { screen: [663, 134, 274, 618], native: 390, alt: 'Mão segurando o celular na cama, com um quiz aberto' },
  popup: { screen: [536, 246, 612, 402], native: 1200, alt: 'Homem em um café, com o notebook aberto na loja' },
  form: { screen: [677, 124, 266, 586], native: 390, alt: 'Revendedora no estoque, mostrando o formulário aberto no celular' },
  ebook: { screen: [486, 194, 629, 460], native: 1060, alt: 'Mãos segurando um tablet com um e-book aberto' },
  palco: { screen: [348, 172, 822, 452], frame: [348, 172, 985, 452], native: 1280, alt: 'Palestrante no palco, ao lado de um telão com os slides' },
} satisfies Record<string, { screen: Box; frame?: Box; native: number; alt: string }>;
export type SceneId = keyof typeof SCENES;
const W = 1600;
const H = 893;

/** A foto cobre a moldura sem cortar a tela; o conteúdo vivo fica atrás dela e aparece pelo recorte. */
export function Scene({ id, children }: { id: SceneId; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState([0, 0]);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize([e!.contentRect.width, e!.contentRect.height]));
    ro.observe(el);
    // A foto começa a baixar bem antes de a cena chegar à tela.
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && setNear(true), { rootMargin: '1500px 0px' });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);
  const { screen, native, alt, ...rest } = SCENES[id];
  const [x, y, w, h] = screen;
  const [fx, fy, fw, fh] = 'frame' in rest && rest.frame ? rest.frame : screen;
  const [bw = 0, bh = 0] = size;
  const cover = Math.max(bw / W, bh / H);
  // Em moldura larga, aproxima um pouco para a tela ficar grande.
  const side = bw > 560 && bh > 480 ? 0.13 : 0.02; // faixa esquerda que dissolve no texto
  const room = bw * (1 - side);
  const zoom = Math.min((room * 0.96) / (fw + 40), (bh * 0.94) / (fh + 60));
  // Se cobrir a moldura cortaria a tela, a foto fica menor: encosta embaixo e dissolve em cima.
  const loose = zoom < cover * 0.98;
  const k = loose ? zoom : Math.max(cover, zoom);
  const clamp = (v: number, min: number) => (min > 0 ? min / 2 : Math.min(0, Math.max(min, v)));
  const left = clamp(bw * side + room / 2 - (fx + fw / 2) * k, bw - W * k);
  const top = loose ? bh - H * k : clamp(bh / 2 - (fy + fh / 2) * k, bh - H * k);
  const s = (w + 6) / native;
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden">
      <div className={`absolute left-0 top-0 origin-top-left transition-opacity duration-500 ${loose ? 'scene-top' : ''}`} style={{ width: W, height: H, transform: `translate(${left}px,${top}px) scale(${k || 1})`, opacity: k && ready ? 1 : 0 }}>
        <div aria-hidden className="absolute overflow-hidden bg-white" style={{ left: x - 3, top: y - 3, width: w + 6, height: h + 6 }}>
          <div className="absolute left-0 top-0 origin-top-left overflow-hidden text-pen" style={{ width: native, height: (h + 6) / s, transform: `scale(${s})` }}>
            {children}
          </div>
        </div>
        <img src={near ? media(`cena-${id}.webp`) : undefined} alt={alt} onLoad={() => setReady(true)} decoding="async" className="pointer-events-none absolute inset-0 h-full w-full" />
      </div>
    </div>
  );
}
