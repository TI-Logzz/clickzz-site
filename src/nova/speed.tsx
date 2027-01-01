import { Check } from 'lucide-react';
import { useLoop, wrap } from './kit';
import { Phone } from './phone';
import { media } from './film';

const STAGES = ['Ela toca no anúncio', 'A página aparece', 'As imagens de baixo carregam', 'Os pixels disparam'];

/** O que acontece, e em que ordem, quando alguém abre um projeto publicado. */
export function Speed() {
  const [ref, step] = useLoop(7, 1100, 4);
  const t = Math.min(step, 4);
  return (
    <section id="velocidade" className="wash overflow-x-clip py-24 text-pen md:py-32">
      <div ref={ref} className={`${wrap} grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:items-center lg:gap-20`}>
        <div>
          <h2 className="text-[2.05rem] font-bold leading-[1.08] sm:text-5xl md:text-[3.4rem]">Carregamento fantástico, até nas páginas de cinema.</h2>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-pensoft">Clique pago não espera bolinha girando. Os projetos da Clickzz mostram primeiro o que a pessoa veio ver e deixam o resto para depois.</p>
          <ul className="mt-9 grid gap-4 text-lg leading-snug">
            {['Sem tela de carregando: a primeira coisa que aparece já é a sua oferta', 'Pixels e popup só entram em cena depois que a página está visível', 'Quem volta abre ainda mais rápido, porque a página já ficou guardada no aparelho'].map((x) => (
              <li key={x} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-[#6a22d8]" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div role="img" aria-label="Ordem de carregamento: a página aparece primeiro, depois as imagens de baixo e, por último, os pixels." className="flex items-center justify-center gap-6 sm:gap-10">
          <div aria-hidden className="[zoom:.7] sm:[zoom:.95]">
            <Phone>
              <div className={`absolute inset-0 bg-[#0d0720] text-white transition-opacity duration-300 ${t >= 1 ? '' : 'opacity-0'}`}>
                <img src={media('flutua.webp')} alt="" className="absolute inset-0 h-full w-full object-cover object-[86%_50%]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,#0d0720_18%,transparent_66%)]" />
                <div className="absolute inset-x-5 bottom-6">
                  <p className="text-[29px] font-extrabold leading-[1.02] tracking-tight">A noite inteira na altura certa.</p>
                  <span className="mt-4 flex h-12 items-center justify-center rounded-xl bg-white font-bold text-[#2a1361]">Descobrir a minha altura</span>
                </div>
              </div>
            </Phone>
          </div>
          <ol aria-hidden className="grid max-w-[190px] gap-0">
            {STAGES.map((s, i) => (
              <li key={s} className={`relative grid grid-cols-[16px_minmax(0,1fr)] gap-3.5 pb-8 transition-opacity duration-500 last:pb-0 ${i <= t ? '' : 'opacity-35'}`}>
                {i < STAGES.length - 1 && <i className={`absolute bottom-0 left-[7px] top-5 w-0.5 transition-colors duration-500 ${i < t ? 'bg-[#6a22d8]' : 'bg-pen/15'}`} />}
                <i className={`mt-1 size-4 rounded-full border-2 transition-colors duration-500 ${i <= t ? 'border-[#6a22d8] bg-[#6a22d8]' : 'border-pen/30'}`} />
                <b className="leading-snug sm:text-lg">{s}</b>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
