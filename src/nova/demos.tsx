import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, MousePointer2, X } from 'lucide-react';
import { media } from './film';

/** O que cada projeto mostra dentro da tela da cena. `t` é o passo da animação. */
type Demo = { t: number };
const show = (on: boolean) => `transition duration-700 ${on ? '' : 'pointer-events-none translate-y-5 opacity-0'}`;
const Layer = ({ on, children, className = '' }: { on: boolean; children: ReactNode; className?: string }) => (
  <div className={`absolute inset-0 transition-opacity duration-700 ${on ? '' : 'pointer-events-none opacity-0'} ${className}`}>{children}</div>
);

/** Vídeo por cima da imagem de mesmo nome: só baixa e toca enquanto está na tela. */
function Loop({ name }: { name: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    const el = ref.current;
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!el || save || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e!.isIntersecting) return el.pause();
      setSrc(media(`${name}.mp4`));
      el.play().catch(() => {});
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [name]);
  return <video ref={ref} src={src} autoPlay muted loop playsInline tabIndex={-1} className="absolute inset-0 -z-10 h-full w-full object-cover" />;
}

/** Página de venda com acabamento cinematográfico. Rola sozinha e, no fim, acende o mapa de calor. */
const HEAT: [number, number, number, number][] = [
  [24, 9, 330, 1],
  [16, 17.4, 250, 0.95],
  [72, 12, 300, 0.6],
  [50, 37, 360, 0.75],
  [74, 43, 220, 0.5],
];
export function CinemaPage({ y, heat = false, live = false, headline = 'A noite inteira na altura certa.' }: { headline?: string; /** Quanto já rolou, em telas. */ y: number; heat?: boolean; live?: boolean }) {
  return (
    <div className="absolute inset-0 bg-[#0d0720] text-white">
      <div className="absolute inset-x-0 top-0 transition-transform duration-[1700ms] ease-in-out" style={{ transform: `translateY(${-y * 720}px)` }}>
        <section className="relative isolate h-[738px] overflow-hidden">
          <img src={media('flutua.webp')} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          {live && <Loop name="flutua" />}
          <p className="px-16 pt-10 text-xl font-bold">Loja Bom Sono</p>
          <div className="mt-28 max-w-[600px] px-16">
            <p key={headline} className="swap text-[84px] font-extrabold leading-[.98] tracking-[-0.035em]">{headline}</p>
            <p className="mt-7 text-[25px] leading-snug text-white/80">O travesseiro que se ajusta ao seu jeito de dormir. Camada por camada.</p>
            <span className="mt-9 inline-flex h-[68px] items-center rounded-2xl bg-white px-9 text-[23px] font-bold text-[#2a1361]">Descobrir a minha altura</span>
          </div>
        </section>
        <section className="relative isolate h-[720px] overflow-hidden">
          <img src={media('camadas.webp')} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <p className="absolute left-16 top-[270px] w-[270px] text-[46px] font-extrabold leading-[1.02] tracking-tight">Três camadas. Uma é a sua.</p>
          <div className="absolute right-14 top-[190px] grid w-[290px] gap-6 text-[22px] leading-snug">
            {['De lado: use as três', 'De barriga para cima: use duas', 'De bruços: use só uma'].map((s) => (
              <p key={s} className="border-t border-white/35 pt-4">{s}</p>
            ))}
          </div>
        </section>
        <section className="relative isolate h-[720px] overflow-hidden">
          <img src={media('nuvens.webp')} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <p className="absolute left-16 top-24 max-w-[560px] text-[72px] font-extrabold leading-[1] tracking-tight">Às três da manhã, você nem lembra dele.</p>
        </section>
        <section className="flex h-[738px] items-center gap-16 bg-[radial-gradient(60%_90%_at_80%_50%,#7a2bd6,transparent),#0d0720] px-16">
          <img src={media('travesseiro.webp')} alt="" loading="lazy" className="w-[520px] rounded-[36px]" />
          <div>
            <p className="text-[64px] font-extrabold leading-[1.02] tracking-tight">Durma 30 noites. Depois você decide.</p>
            <p className="mt-6 text-[25px] text-white/80">Frete grátis e pagamento na entrega.</p>
            <span className="mt-9 inline-flex h-[68px] items-center rounded-2xl bg-white px-9 text-[23px] font-bold text-[#2a1361]">Quero o meu</span>
          </div>
        </section>
        <div className={`absolute inset-0 bg-[#0d0720]/25 transition-opacity duration-1000 ${heat ? '' : 'opacity-0'}`}>
          {HEAT.map(([x, top, size, a], i) => (
            <i key={i} className="absolute rounded-full" style={{ left: `${x}%`, top: `${top}%`, width: size, height: size, margin: -size / 2, opacity: a, background: 'radial-gradient(closest-side, #ff2d2de6, #ff8a1fcc 32%, #ffe14a99 54%, #2fd6c366 76%, transparent)' }} />
          ))}
        </div>
      </div>
    </div>
  );
}
export const PageDemo = ({ t }: Demo) => (
  <>
    <CinemaPage live y={[0, 0, 1, 2, 3, 0, 0, 0][t] ?? 0} heat={t === 5 || t === 6} />
    <div className={`absolute inset-x-10 bottom-10 rounded-[32px] bg-white p-9 text-pen shadow-2xl transition duration-700 ${t === 7 ? '' : 'translate-y-[130%]'}`}>
      <div className="grid grid-cols-4 gap-6">
        {[['Visitas', '4.812'], ['Interações', '61%'], ['Compras', '143'], ['Receita', 'R$ 27.155']].map(([l, v]) => (
          <p key={l} className="text-[22px] text-pensoft">
            {l}
            <b className="mt-1 block text-[46px] leading-none tracking-tight text-pen">{v}</b>
          </p>
        ))}
      </div>
      <div className="mt-8 flex h-[150px] items-end gap-2.5">
        {[38, 44, 41, 52, 60, 55, 48, 58, 69, 64, 72, 78, 74, 68, 80, 88, 84, 92, 82, 90, 100].map((h, i) => (
          <i key={i} className="flex-1 rounded-t-md bg-[linear-gradient(to_top,#8a4dff,#dc4bff)] transition-[height] duration-700" style={{ height: t === 7 ? `${h}%` : '4%', transitionDelay: `${300 + i * 25}ms` }} />
        ))}
      </div>
    </div>
  </>
);

const Head = ({ n }: { n: number }) => (
  <div className="px-7 pt-12">
    <p className="text-[17px] font-bold">Loja Bom Sono</p>
    <div className="mt-4 h-2 rounded-full bg-[#ebe3f9]">
      <div className="h-full rounded-full bg-[#6a22d8] transition-[width] duration-700" style={{ width: `${n}%` }} />
    </div>
  </div>
);
const Option = ({ on, children, img }: { on: boolean; children: ReactNode; img?: string }) => (
  <div className={`flex items-center gap-4 overflow-hidden rounded-3xl border-[3px] pr-5 text-[21px] font-bold leading-tight transition-colors duration-500 ${on ? 'border-[#6a22d8] bg-[#f4edff]' : 'border-pen/10'} ${img ? '' : 'min-h-[76px] pl-6'}`}>
    {img && <img src={media(`${img}.webp`)} alt="" loading="lazy" className="h-[164px] w-[176px] object-cover" />}
    <span className="flex-1">{children}</span>
    {on && !img && <Check className="size-6 text-[#6a22d8]" />}
  </div>
);
export function QuizDemo({ t }: Demo) {
  return (
    <div className="absolute inset-0 bg-white">
      <Layer on={t < 2}>
        <Head n={25} />
        <p className="px-7 pt-8 text-[33px] font-extrabold leading-[1.08] tracking-tight">Como você dorme?</p>
        <div className="mt-6 grid gap-3.5 px-7">
          <Option img="lado" on={t === 1}>De lado</Option>
          <Option img="costas" on={false}>De barriga para cima</Option>
          <Option img="brucos" on={false}>De bruços</Option>
        </div>
      </Layer>
      <Layer on={t === 2 || t === 3}>
        <Head n={60} />
        <p className="px-7 pt-8 text-[33px] font-extrabold leading-[1.08] tracking-tight">E como você acorda?</p>
        <div className="mt-6 grid gap-3.5 px-7">
          <Option on={t === 3}>Com o pescoço duro</Option>
          <Option on={false}>Com dor nos ombros</Option>
          <Option on={false}>Mais cansado do que deitei</Option>
          <Option on={false}>Bem, só quero trocar</Option>
        </div>
      </Layer>
      <Layer on={t === 4} className="grid place-items-center">
        <div className="grid justify-items-center gap-6 px-10 text-center">
          <i className="size-20 animate-spin rounded-full border-[7px] border-[#e4d8f8] border-t-[#6a22d8]" />
          <p className="text-[27px] font-extrabold leading-tight tracking-tight">Medindo a sua altura ideal</p>
        </div>
      </Layer>
      <Layer on={t >= 5}>
        <img src={media('lado.webp')} alt="" loading="lazy" className="h-[330px] w-full object-cover" />
        <div className="px-7 pt-7">
          <p className="text-[18px] font-bold text-[#6a22d8]">O seu resultado</p>
          <p className="mt-2 text-[34px] font-extrabold leading-[1.06] tracking-tight">Perfil alto, com as três camadas.</p>
          <div className="mt-6 grid gap-2.5">
            {[1, 2, 3].map((i) => (
              <i key={i} className={`block h-6 rounded-xl bg-[linear-gradient(90deg,#8a4dff,#dc4bff)] ${show(t >= 5)}`} style={{ transitionDelay: `${i * 180}ms` }} />
            ))}
          </div>
          <span className="mt-8 flex h-[70px] items-center justify-center rounded-2xl bg-[#6a22d8] text-[21px] font-bold text-white">Ver o meu travesseiro</span>
        </div>
      </Layer>
    </div>
  );
}

export function PopupDemo({ t }: Demo) {
  const spot = [[520, 470], [700, 300], [1130, 24], [1130, 24], [700, 560], [700, 560], [700, 560]][t] ?? [520, 470];
  return (
    <div className="absolute inset-0 bg-white">
      <div className="flex h-[70px] items-center justify-between border-b border-pen/10 px-12 text-[20px] font-bold">
        Loja Bom Sono <span className="text-[17px] font-medium text-pensoft">Entrega em todo o Brasil</span>
      </div>
      <div className="grid grid-cols-2 items-center gap-12 px-12 pt-12">
        <div>
          <p className="text-[58px] font-extrabold leading-[1.02] tracking-tight">Tire uma camada. Ajuste a altura.</p>
          <p className="mt-6 text-[22px] leading-snug text-pensoft">São três, e saem pelo zíper em segundos.</p>
          <span className="mt-8 inline-flex h-[64px] items-center rounded-2xl bg-[#6a22d8] px-8 text-[21px] font-bold text-white">Quero o meu</span>
        </div>
        <img src={media('camada.webp')} alt="" loading="lazy" className="rounded-[32px]" />
      </div>
      <div className={`absolute inset-0 grid place-items-center bg-[#140b26bf] transition-opacity duration-500 ${t >= 3 ? '' : 'opacity-0'}`}>
        <div className={`relative grid w-[860px] grid-cols-[1fr_1.1fr] overflow-hidden rounded-[36px] bg-white transition duration-500 ${t >= 3 ? '' : 'translate-y-10 scale-95'}`}>
          <img src={media('manha-m.webp')} alt="" loading="lazy" className="h-[440px] w-full object-cover" />
          <div className="flex flex-col justify-center p-10">
            <p className="text-[42px] font-extrabold leading-[1.04] tracking-tight">Leve para casa. Durma 30 noites.</p>
            <p className="mt-4 text-[20px] leading-snug text-pensoft">Não se adaptou? A gente busca e devolve o dinheiro.</p>
            <span className={`mt-7 flex h-[62px] items-center justify-center rounded-2xl text-[20px] font-bold text-white transition-colors ${t >= 5 ? 'bg-[#137a3f]' : 'bg-[#6a22d8]'}`}>{t >= 5 ? 'Combinado!' : 'Quero testar'}</span>
          </div>
          <X className="absolute right-6 top-6 size-7 text-pensoft" />
        </div>
      </div>
      <MousePointer2 className="absolute left-0 top-0 size-12 fill-pen stroke-white transition-transform duration-1000 ease-in-out" style={{ transform: `translate(${spot[0]}px,${spot[1]}px)` }} />
    </div>
  );
}

const ASK: [string, string][] = [
  ['Qual é o seu nome?', 'Joana Ribeiro'],
  ['Em que cidade você quer revender?', 'Feira de Santana, BA'],
  ['Você já vende alguma coisa hoje?', 'Sim, cosméticos'],
];
export function FormDemo({ t }: Demo) {
  const at = Math.min(3, Math.floor(t / 2));
  return (
    <div className="absolute inset-0 bg-[linear-gradient(160deg,#fdf6e6,#f3ebff)]">
      <div className="h-2 bg-[#6a22d8] transition-[width] duration-700" style={{ width: `${(at / 3) * 100}%` }} />
      {ASK.map(([q, a], i) => (
        <div key={q} className={`absolute inset-x-8 top-[250px] transition duration-700 ${i === at ? '' : `opacity-0 ${i < at ? '-translate-y-24' : 'translate-y-24'}`}`}>
          <p className="text-[36px] font-extrabold leading-[1.08] tracking-tight">{q}</p>
          <p className="mt-9 border-b-[3px] border-[#6a22d8] pb-3 text-[25px]">
            <span className={`caret transition-opacity duration-500 ${i < at || (i === at && t % 2) ? '' : 'text-pen/0'}`}>{a}</span>
          </p>
          <span className="mt-8 inline-flex h-[62px] items-center gap-3 rounded-2xl bg-[#6a22d8] px-8 text-[21px] font-bold text-white">
            Ok <Check className="size-6" />
          </span>
        </div>
      ))}
      <Layer on={at === 3} className="grid place-items-center px-9 text-center">
        <div>
          <span className="mx-auto grid size-24 place-items-center rounded-full bg-[#6a22d8] text-white">
            <Check className="size-12" />
          </span>
          <p className="mt-7 text-[36px] font-extrabold leading-[1.08] tracking-tight">Recebemos, Joana!</p>
          <p className="mt-4 text-[21px] leading-snug text-pensoft">A gente chama você ainda hoje.</p>
        </div>
      </Layer>
    </div>
  );
}

const Num = ({ n }: { n: number }) => <span className="absolute bottom-7 right-9 text-[15px] text-pensoft">{n}</span>;
const PAGES: ReactNode[] = [
  <div key="c" className="absolute inset-0 bg-[#1d0f45] text-white">
    <img src={media('nuvens.webp')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[86%_50%]" />
    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#1d0f45d9,transparent_60%)]" />
    <p className="absolute left-10 right-8 top-12 text-[52px] font-extrabold leading-[.98] tracking-tight">Sete noites para dormir melhor</p>
    <p className="absolute bottom-9 left-10 text-[17px] font-bold">Loja Bom Sono</p>
  </div>,
  <div key="s" className="absolute inset-0 bg-white p-11">
    <p className="text-[34px] font-extrabold tracking-tight">Sumário</p>
    {['A altura do travesseiro', 'A luz do quarto', 'A última hora do dia', 'O que comer à noite', 'O celular fora da cama', 'O horário de acordar', 'A sua rotina'].map((x, i) => (
      <p key={x} className="flex justify-between border-b border-pen/12 py-[17px] text-[18px]">
        <span>
          <b className="mr-3 text-[#6a22d8]">{i + 1}</b>
          {x}
        </span>
        <span className="text-pensoft">{4 + i * 3}</span>
      </p>
    ))}
    <Num n={2} />
  </div>,
  <div key="1" className="absolute inset-0 bg-white">
    <img src={media('costas.webp')} alt="" loading="lazy" className="h-[300px] w-full object-cover" />
    <div className="p-10">
      <p className="text-[18px] font-bold text-[#6a22d8]">Primeira noite</p>
      <p className="mt-2 text-[36px] font-extrabold leading-[1.04] tracking-tight">Comece pela altura</p>
      <p className="mt-4 text-[17px] leading-relaxed text-pensoft">Deite do jeito que você dorme e peça para alguém olhar de lado. O nariz deve ficar na linha do peito. Se o queixo sobe ou desce, a altura está errada.</p>
    </div>
    <Num n={4} />
  </div>,
  <div key="2" className="absolute inset-0 bg-[#f6f0ff] p-11">
    <p className="text-[27px] font-extrabold leading-tight tracking-tight">Descubra a sua em um minuto</p>
    {[['lado', 'De lado', 'Três camadas'], ['costas', 'De barriga para cima', 'Duas camadas'], ['brucos', 'De bruços', 'Uma camada']].map(([f, a, b]) => (
      <div key={f} className="mt-5 flex items-center gap-5 rounded-2xl bg-white p-3">
        <img src={media(`${f}.webp`)} alt="" loading="lazy" className="h-[118px] w-[150px] rounded-xl object-cover" />
        <p className="text-[18px] leading-snug">
          <b>{a}</b>
          <br />
          <span className="text-pensoft">{b}</span>
        </p>
      </div>
    ))}
    <Num n={5} />
  </div>,
  <div key="3" className="absolute inset-0 bg-white">
    <img src={media('toque-m.webp')} alt="" loading="lazy" className="h-[340px] w-full object-cover object-[50%_20%]" />
    <div className="p-10">
      <p className="text-[18px] font-bold text-[#6a22d8]">Quinta noite</p>
      <p className="mt-2 text-[36px] font-extrabold leading-[1.04] tracking-tight">O celular dorme na sala</p>
      <p className="mt-4 text-[17px] leading-relaxed text-pensoft">Uma hora antes de deitar, deixe o aparelho para carregar em outro cômodo.</p>
    </div>
    <Num n={16} />
  </div>,
  <div key="4" className="absolute inset-0 bg-[#2a1361] p-11 text-white">
    <p className="text-[44px] font-extrabold leading-[1.02] tracking-tight">A sua lista para hoje</p>
    {['Travesseiro na altura certa', 'Quarto escuro', 'Celular na sala', 'Alarme no horário de sempre'].map((x) => (
      <p key={x} className="mt-7 flex items-center gap-4 text-[21px]">
        <i className="size-7 rounded-lg border-2 border-lilac" />
        {x}
      </p>
    ))}
  </div>,
];
/** Vira uma folha por vez, como um livro aberto. */
export function EbookDemo({ t }: Demo) {
  const at = Math.floor(t / 2) % 3;
  const from = (at + 2) % 3;
  const page = 'absolute top-0 h-full w-1/2 overflow-hidden';
  return (
    <div className="absolute inset-0 grid place-items-center bg-[#e9e0f6]">
      <div className="relative h-[707px] w-[1000px] shadow-[0_24px_60px_-20px_#21153b8c] [perspective:2600px]">
        <div className={`${page} left-0`}>{PAGES[from * 2]}</div>
        <div className={`${page} right-0`}>{PAGES[at * 2 + 1]}</div>
        <div key={at} className="leaf absolute right-0 top-0 h-full w-1/2 origin-left [transform-style:preserve-3d]">
          <div className="absolute inset-0 overflow-hidden [backface-visibility:hidden]">{PAGES[from * 2 + 1]}</div>
          <div className="absolute inset-0 overflow-hidden [backface-visibility:hidden] [transform:rotateY(180deg)]">{PAGES[at * 2]}</div>
        </div>
        <i className="absolute inset-y-0 left-1/2 w-16 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,#21153b33_50%,transparent)]" />
      </div>
    </div>
  );
}

export function DeckDemo({ t }: Demo) {
  const at = Math.floor(t / 2) % 4;
  const slide = (i: number) => `absolute inset-0 overflow-hidden bg-[#0d0720] text-white transition duration-1000 ${i === at ? '' : 'scale-105 opacity-0'}`;
  return (
    <div className="absolute inset-0 bg-[#0d0720]">
      <div className={slide(0)}>
        <img src={media('flutua.webp')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <p className="absolute left-20 top-40 max-w-[620px] text-[92px] font-extrabold leading-[.98] tracking-[-0.035em]">Por que você acorda cansado?</p>
      </div>
      <div className={slide(1)}>
        <img src={media('quase.webp')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0d0720e6,transparent_70%)]" />
        <p className="absolute left-20 top-44 max-w-[680px] text-[80px] font-extrabold leading-[1] tracking-tight">Não é o seu sono. É a altura.</p>
      </div>
      <div className={slide(2)}>
        <img src={media('camadas.webp')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <p className="absolute left-16 top-[230px] w-[300px] text-[54px] font-extrabold leading-[1.02] tracking-tight">Três camadas</p>
        <p className="absolute right-14 top-[250px] w-[270px] text-[30px] leading-snug">Tire ou ponha até o pescoço ficar reto.</p>
      </div>
      <div className={slide(3)}>
        <div className="flex h-full items-center gap-16 bg-[radial-gradient(60%_90%_at_80%_50%,#8a2be0,transparent)] px-20">
          <p className="flex-1 text-[80px] font-extrabold leading-[1] tracking-tight">Só hoje, na live: leve dois.</p>
          <img src={media('travesseiro.webp')} alt="" loading="lazy" className="w-[480px] rounded-[36px]" />
        </div>
      </div>
    </div>
  );
}
