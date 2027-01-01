import { useLoop } from './kit';

const DAYS = [118, 131, 126, 149, 172, 158, 141, 163, 188, 179, 196, 214, 203, 187, 209, 231, 224, 240, 219, 236, 252, 247, 262, 249, 218];
const KPIS = [
  ['Visitas', '4.812'],
  ['Interações', '61%'],
  ['Compras', '143'],
  ['Receita', 'R$ 27.155,70'],
];
const CLICKS: [string, number][] = [
  ['Descobrir a minha altura', 1684],
  ['Quero o meu', 702],
  ['Quero testar', 218],
];

/** Painel de dados da página, com as mesmas medidas da tela Dados do app. */
export function Analytics() {
  const [ref, t] = useLoop(8, 1200, 7);
  const on = t >= 1;
  const max = Math.max(...DAYS);
  const pts = DAYS.map((d, i) => `${(i / (DAYS.length - 1)) * 600},${150 - (d / max) * 135}`);
  return (
    <div ref={ref} className="mt-16 border-t border-white/15 pt-14 md:mt-20 md:pt-16">
      <h3 className="max-w-2xl text-3xl font-bold leading-[1.1] sm:text-4xl">Analytics completo, sem instalar nada.</h3>
      <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-soft">Cada página publicada já nasce medindo. Filtre por campanha, por anúncio ou por aparelho e saiba de onde vem a venda.</p>
      <div role="img" aria-label="Exemplo do painel: 4.812 visitas, 61% de interação, 143 compras e R$ 27.155,70 de receita, com visitas por dia e cliques por botão." className="mt-9">
        <div aria-hidden className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <dl className="glass grid grid-cols-2 gap-y-7 rounded-3xl p-6 sm:grid-cols-4 sm:p-8 lg:col-span-2">
            {KPIS.map(([l, v]) => (
              <div key={l}>
                <dt className="text-soft">{l}</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums sm:text-[2rem]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="glass rounded-3xl p-6 sm:p-8">
            <p className="text-lg font-bold">Visitas por dia</p>
            <svg viewBox="0 0 600 160" className="mt-5 block w-full overflow-visible">
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#b48aff" stopOpacity=".55" />
                  <stop offset="1" stopColor="#b48aff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={`0,160 ${pts.join(' ')} 600,160`} fill="url(#area)" className={`transition-opacity duration-1000 ${on ? '' : 'opacity-0'}`} />
              <polyline points={pts.join(' ')} pathLength={1} fill="none" stroke="#cdaeff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={on ? 0 : 1} className="transition-[stroke-dashoffset] duration-[1600ms]" />
            </svg>
          </div>
          <div className="glass rounded-3xl p-6 sm:p-8">
            <p className="text-lg font-bold">Cliques por botão</p>
            <ul className="mt-5 grid gap-5">
              {CLICKS.map(([l, n], i) => (
                <li key={l}>
                  <p className="flex justify-between gap-4">
                    <span>{l}</span>
                    <b className="tabular-nums">{n.toLocaleString('pt-BR')}</b>
                  </p>
                  <span className="mt-2 block h-2 overflow-hidden rounded-full bg-white/15">
                    <i className="block h-full rounded-full bg-lilac transition-[width] duration-1000" style={{ width: on ? `${(n / CLICKS[0]![1]) * 100}%` : '0%', transitionDelay: `${i * 150}ms` }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
