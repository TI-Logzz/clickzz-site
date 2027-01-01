import { Trophy } from 'lucide-react';
import { CinemaPage } from './demos';
import { media } from './film';
import { brl, Fit, Title, useCount, useLoop, wrap } from './kit';

/** Números de exemplo. Somados, batem com o painel da seção de resultados. */
const SIDES = [
  { key: 'A', name: 'A página atual', buys: 58, rate: '2,4%', revenue: 11014.2 },
  { key: 'B', name: 'A versão cinematográfica', buys: 85, rate: '3,5%', revenue: 16141.5 },
];
const VISITS = 2406;

function Side({ i, t }: { i: number; t: number }) {
  const s = SIDES[i]!;
  const k = [0, 0.25, 0.55, 0.8, 1][Math.min(t, 4)]!;
  const visits = useCount(Math.round(VISITS * k));
  const buys = useCount(Math.round(s.buys * k));
  const win = i === 1 && t >= 5;
  return (
    <div className={`overflow-hidden rounded-3xl border transition-colors duration-700 ${win ? 'border-lilac bg-white text-pen' : 'border-white/15 bg-white/[.06]'}`}>
      <Fit width={1280} height={720} className="bg-white">
        {i ? (
          <CinemaPage y={0} />
        ) : (
          <div className="absolute inset-0 grid grid-cols-[1fr_1.1fr] items-center gap-14 px-16 text-pen">
            <div>
              <p className="text-[66px] font-extrabold leading-[1.03] tracking-tight">Tire uma camada. Ajuste a altura.</p>
              <span className="mt-10 inline-flex h-[68px] items-center rounded-2xl bg-[#6a22d8] px-9 text-[23px] font-bold text-white">Quero o meu</span>
            </div>
            <img src={media('camada.webp')} alt="" loading="lazy" className="w-full rounded-[36px]" />
          </div>
        )}
      </Fit>
      <div className="p-5 sm:p-7">
        <p className="flex min-h-8 flex-wrap items-center gap-x-3 gap-y-1.5 text-lg font-bold sm:text-xl">
          <span className={`grid size-7 place-items-center rounded-lg text-sm ${win ? 'bg-[#6a22d8] text-white' : 'bg-white/20'}`}>{s.key}</span>
          {s.name}
          <span className={`flex items-center gap-1.5 text-base text-[#6a22d8] transition-opacity duration-500 ${win ? '' : 'opacity-0'}`}>
            <Trophy className="size-4" /> Vencendo
          </span>
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
          {[
            ['Visitas', visits.toLocaleString('pt-BR')],
            ['Compras', String(buys)],
            ['Conversão', t ? s.rate : '0%'],
            ['Receita', brl(Math.round(s.revenue * k))],
          ].map(([l, v]) => (
            <div key={l}>
              <dt className={win ? 'text-pensoft' : 'text-soft'}>{l}</dt>
              <dd className="mt-0.5 text-xl font-bold tabular-nums sm:text-[1.45rem]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function AbTest() {
  const [ref, t] = useLoop(9, 1300, 8);
  return (
    <section id="teste-ab" className="glow py-24 md:py-32">
      <div className={wrap}>
        <Title sub="Achismo não aumenta conversão. Coloque duas versões para disputar no mesmo link e fique com a que transforma mais visita em compra.">Teste A/B: quem escolhe a melhor página é o seu cliente.</Title>
        <div ref={ref} role="img" aria-label="Exemplo de teste A/B: com 2.406 visitas cada, a página atual fez 58 compras e a versão nova fez 85. A versão nova está vencendo." className="mt-12">
          <div aria-hidden>
            <div className="mx-auto flex w-fit items-center gap-3 rounded-full bg-ink px-5 py-3 text-[15px] font-bold text-pen sm:text-base">lojabomsono.com.br/ab/travesseiro</div>
            <svg viewBox="0 0 1000 90" preserveAspectRatio="none" className="block h-14 w-full sm:h-[72px]">
              {['M500 0 C500 60 250 20 250 90', 'M500 0 C500 60 750 20 750 90'].map((d) => (
                <path key={d} d={d} fill="none" stroke="#cdaeff" strokeWidth="2.5" vectorEffect="non-scaling-stroke" className="flow-line" />
              ))}
            </svg>
            <div className="grid grid-cols-2 pb-3 text-center text-soft">
              <span>metade das visitas</span>
              <span>metade das visitas</span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Side i={0} t={t} />
              <Side i={1} t={t} />
            </div>
          </div>
        </div>
        <ul className="mt-10 grid gap-x-12 gap-y-6 text-lg leading-relaxed text-soft md:grid-cols-3">
          <li>
            <b className="block text-ink">Você define a divisão</b>Metade para cada uma, ou só uma parte das visitas para a versão que ainda é aposta.
          </li>
          <li>
            <b className="block text-ink">A pessoa vê sempre a mesma</b>Quem caiu na versão B continua na B quando volta. O resultado não se mistura.
          </li>
          <li>
            <b className="block text-ink">Não gasta moedas</b>Teste títulos, ofertas, páginas e quizzes inteiros quantas vezes quiser.
          </li>
        </ul>
      </div>
    </section>
  );
}
