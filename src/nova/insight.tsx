import { Check, Sparkles } from 'lucide-react';
import { Analytics } from './analytics';
import { FilmHead } from './build';
import { media } from './film';
import { useLoop, wrap } from './kit';

/** Partes da página e quantas pessoas chegaram a cada uma. */
const PARTS: [string, string, number][] = [
  ['manha', 'Topo', 100],
  ['camada', 'Como é feito', 74],
  ['costas', 'Qual é a sua altura', 39],
  ['travesseiro', '30 noites para testar', 33],
];
const WEAK = 1;
const LAST = 8;

export function Insight() {
  // Os passos a mais seguram o resultado na tela antes de recomeçar.
  const [ref, step] = useLoop(LAST + 5, 1500, LAST);
  const tick = Math.min(step, LAST);
  const show = (n: number) => `transition duration-700 ${tick >= n ? '' : 'translate-y-3 opacity-0'}`;
  return (
    <section id="dados" className="glow-flip">
      <FilmHead film="dados" title="De manhã, você vê onde cada clique parou." sub="A Marina comprou. Outras pessoas foram embora no meio. A Clickzz mostra em que ponto, explica o motivo e já deixa a correção pronta." />
      <div className={`${wrap} relative pb-24 lg:-mt-16 lg:pb-32`}>
      <div
        ref={ref}
        role="img"
        aria-label="Exemplo: de 100 visitantes, 74 chegam à parte Como é feito e só 39 seguem adiante. A IA explica o motivo, propõe a mudança e, com a sua aprovação, coloca a versão nova para disputar com a atual."
      >
        <div aria-hidden className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div className="glass rounded-3xl p-5 sm:p-7">
            <p className="text-xl font-bold">De cada 100 visitantes, quantos chegaram até aqui</p>
            <ul className="mt-6 grid gap-2.5">
              {PARTS.map(([img, name, n], i) => {
                const weak = i === WEAK && tick >= 2;
                return (
                  <li key={name} className={`relative grid grid-cols-[92px_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl p-2.5 pr-4 transition-colors duration-500 sm:grid-cols-[132px_minmax(0,1fr)_auto] ${weak ? 'bg-white text-pen' : 'bg-white/[.07]'}`}>
                    <span className="relative overflow-hidden rounded-xl">
                      <img src={media(`${img}.webp`)} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                      <i className="absolute inset-0 mix-blend-hard-light" style={{ background: `radial-gradient(60% 80% at ${40 + i * 9}% 55%, rgb(255 60 120 / ${n / 125}), rgb(255 190 60 / ${n / 260}) 55%, transparent)` }} />
                    </span>
                    <span className="min-w-0">
                      <b className="block text-[17px] leading-tight">{name}</b>
                      <span className={`mt-2.5 block h-2 overflow-hidden rounded-full ${weak ? 'bg-pen/10' : 'bg-white/15'}`}>
                        <i className={`block h-full rounded-full transition-[width] duration-1000 ${weak ? 'bg-[#c42a6b]' : 'bg-lilac'}`} style={{ width: tick >= 1 ? `${n}%` : '0%' }} />
                      </span>
                    </span>
                    <b className="w-11 text-right text-2xl tabular-nums">{n}</b>
                  </li>
                );
              })}
            </ul>
            <p className={`mt-5 text-lg leading-snug ${show(2)}`}>
              <b>35 pessoas</b> desistem logo depois de “Como é feito”.
            </p>
          </div>
          <div className="flex min-h-[520px] flex-col gap-4 rounded-3xl bg-white p-6 text-pen sm:p-8">
            <p className="flex items-center gap-2.5 text-xl font-bold">
              <Sparkles className="size-5 text-[#6a22d8]" />
              Diagnóstico da IA
            </p>
            <p className={`text-2xl font-extrabold leading-[1.18] tracking-tight sm:text-[1.8rem] ${show(3)}`}>O texto fala da espuma. Quem veio do anúncio quer saber da altura.</p>
            <div className={`rounded-2xl bg-[#f4edff] p-5 ${show(4)}`}>
              <p className="font-bold text-[#6a22d8]">O que mudar</p>
              <p className="mt-1.5 text-[17px] leading-relaxed">Abrir essa parte com a pergunta “como você dorme?” e mostrar, na foto, a camada saindo.</p>
              <span className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl px-5 font-bold text-white transition-colors duration-500 ${tick >= 6 ? 'bg-[#137a3f]' : 'bg-[#6a22d8]'}`}>
                {tick >= 6 ? (
                  <>
                    <Check className="size-5" /> Aprovado
                  </>
                ) : (
                  'Aprovar mudança'
                )}
              </span>
            </div>
            <div className={`mt-auto border-t border-pen/10 pt-5 ${show(7)}`}>
              <p className="text-[17px] font-bold">As duas versões no ar, com metade das visitas para cada uma</p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {[['camada', 'A atual'], ['lado', 'A nova']].map(([img, t]) => (
                  <figure key={t} className="flex items-center gap-3 rounded-2xl border border-pen/12 p-2 pr-3">
                    <img src={media(`${img}.webp`)} alt="" loading="lazy" className="size-14 rounded-xl object-cover" />
                    <figcaption className="leading-tight">
                      <b>{t}</b>
                      <br />
                      <span className="text-pensoft">50%</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
        <p className="mt-9 max-w-3xl text-pretty text-lg leading-relaxed text-soft">A sua página atual continua como está. A mudança nasce em uma cópia, e o teste só começa quando você publica.</p>
        <Analytics />
      </div>
    </section>
  );
}
