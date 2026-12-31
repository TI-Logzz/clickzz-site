import { Check, LoaderCircle, SendHorizontal } from 'lucide-react';
import { Film, media } from './film';
import { useLoop, wrap } from './kit';

/** Título sobre uma cena, com o conteúdo da seção subindo por cima dela. */
export function FilmHead({ film, title, sub }: { film: 'dono' | 'dados'; title: string; sub: string }) {
  return (
    <div className="relative isolate flex min-h-[78svh] flex-col justify-end overflow-hidden lg:min-h-[86vh] lg:justify-center">
      {/* A máscara dissolve a cena no fundo da seção, sem emenda. */}
      <div className={`absolute inset-0 -z-10 ${film === 'dados' ? 'scene-both' : 'scene-down'}`}>
        <Film id={film} motion className="absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_22%,#190e30f2_72%)] lg:bg-[linear-gradient(90deg,#190e30_16%,#190e30cc_36%,transparent_60%),radial-gradient(40%_60%_at_0%_70%,#8a4dff66,transparent)]" />
      </div>
      <div className={`${wrap} pb-10 pt-[46svh] lg:pb-24 lg:pt-24`}>
        <h2 className="max-w-xl text-[2.05rem] font-bold leading-[1.08] sm:text-5xl lg:text-[3.3rem]">{title}</h2>
        <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-[#d9cfec]">{sub}</p>
      </div>
    </div>
  );
}

const STEPS = [
  ['Conte o que você vende', 'Escreva do seu jeito ou importe a oferta pronta da Brainzz.', 0],
  ['Escolha o acabamento', 'Limpo, rico ou cinematográfico. A IA cuida de cores, fontes e fotos.', 1],
  ['Veja a página nascer', 'As seções aparecem uma a uma, já com texto e imagem.', 2],
  ['Peça o que quiser mudar', 'Converse com a IA ou clique no texto e escreva por cima.', 6],
] as const;
const FINISH = ['Limpo', 'Rico', 'Cinematográfico'];
const LAST = 9;

function PageBuild({ tick }: { tick: number }) {
  const has = (n: number) => tick >= n;
  const swapped = tick >= 7;
  const box = (n: number) => `transition duration-700 ${has(n) ? '' : 'translate-y-4 opacity-0'}`;
  return (
    <div className="relative h-[440px] overflow-hidden bg-white text-pen sm:h-[520px] lg:h-[600px]">
      <div className={`absolute inset-x-0 top-0 transition-transform duration-[1400ms] ease-in-out ${tick === 4 || tick === 5 ? '-translate-y-[34%]' : ''}`}>
        <div className={`relative isolate flex h-[250px] items-end overflow-hidden p-5 text-white sm:h-[310px] sm:p-8 ${box(2)}`}>
          <img src={media('manha.webp')} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <img src={media('lado.webp')} alt="" className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-700 ${swapped ? '' : 'opacity-0'}`} />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#21153be6,#21153b80_50%,transparent)]" />
          <div className="max-w-[17rem] sm:max-w-sm">
            <p className="text-2xl font-extrabold leading-[1.08] tracking-tight sm:text-[2.3rem]">O pescoço também merece dormir.</p>
            <span className="mt-4 inline-flex rounded-lg bg-[#8232e6] px-4 py-2.5 text-sm font-bold">Descobrir a minha altura</span>
          </div>
        </div>
        <div className={`grid grid-cols-[1fr_1.1fr] items-center gap-5 p-5 sm:gap-8 sm:p-8 ${box(3)}`}>
          <img src={media('camada.webp')} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <div>
            <p className="text-lg font-extrabold leading-tight tracking-tight sm:text-2xl">Tire uma camada. Ajuste a altura.</p>
            <p className="mt-2 text-sm text-pensoft sm:text-base">São três, e saem pelo zíper em segundos.</p>
          </div>
        </div>
        <div className={`grid grid-cols-3 gap-3 px-5 sm:px-8 ${box(4)}`}>
          {[['lado', 'De lado'], ['costas', 'De costas'], ['brucos', 'De bruços']].map(([f, t]) => (
            <figure key={f}>
              <img src={media(`${f}.webp`)} alt="" className="aspect-[4/3] w-full rounded-xl object-cover" />
              <figcaption className="mt-2 text-sm font-bold">{t}</figcaption>
            </figure>
          ))}
        </div>
        <div className={`m-5 flex items-center gap-5 rounded-2xl bg-[#f3ecff] p-4 sm:m-8 ${box(5)}`}>
          <img src={media('travesseiro.webp')} alt="" className="w-24 rounded-xl sm:w-32" />
          <p className="text-base font-extrabold leading-tight tracking-tight sm:text-xl">
            Durma 30 noites.
            <br />
            Depois você decide.
          </p>
        </div>
      </div>
      <p className={`absolute inset-0 grid place-content-center justify-items-center gap-3 bg-[#f7f2ff] text-pensoft transition-opacity duration-500 ${tick < 2 ? '' : 'pointer-events-none opacity-0'}`}>
        <LoaderCircle className="size-7 animate-spin text-[#8232e6]" />
        Preparando a sua página
      </p>
    </div>
  );
}

export function Build() {
  // Os passos a mais seguram o resultado na tela antes de recomeçar.
  const [ref, step] = useLoop(LAST + 3, 1700, LAST);
  const tick = Math.min(step, LAST);
  const now = STEPS.reduce((acc, s, i) => (tick >= s[2] ? i : acc), 0);
  return (
    <section id="criacao" className="glow">
      <FilmHead film="dono" title="Você conta o que vende. A IA monta enquanto você assiste." sub="O caminho da Marina parece trabalho de uma equipe. É de uma pessoa só, no notebook, depois do expediente." />
      <div ref={ref} className={`${wrap} grid gap-10 relative pb-24 lg:-mt-16 lg:grid-cols-[minmax(0,.72fr)_minmax(0,1.6fr)] lg:items-center lg:gap-14 lg:pb-32`}>
        <ol className="grid gap-1">
          {STEPS.map(([t, d], i) => (
            <li key={t} className={`grid grid-cols-[34px_minmax(0,1fr)] gap-3 py-3.5 transition-opacity duration-500 ${i <= now ? '' : 'opacity-55'}`}>
              <span className={`grid size-7 place-items-center rounded-full text-sm font-bold ${i < now ? 'bg-lilac text-pen' : i === now ? 'bg-ink text-pen' : 'border border-white/35'}`}>{i < now ? <Check className="size-4" /> : i + 1}</span>
              <div>
                <h3 className="text-xl font-bold leading-snug">{t}</h3>
                <p className="mt-1 leading-relaxed text-soft">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div role="img" aria-label="Demonstração: a partir de uma descrição, a IA monta a página de um travesseiro seção por seção e depois troca a foto do topo a pedido." className="overflow-hidden rounded-3xl border border-white/15 bg-[#1f1339] shadow-[0_50px_100px_-30px_#05010f]">
          <div aria-hidden className="grid md:grid-cols-[250px_minmax(0,1fr)]">
            <div className="flex min-h-[300px] flex-col gap-3 p-4 text-[15px] leading-snug md:min-h-0 md:p-5">
              <p className="flex items-center gap-2.5 border-b border-white/10 pb-3.5 font-bold">
                <img src={media('marca.webp')} alt="" className="size-7 rounded-md" />
                Estúdio
              </p>
              {tick < 7 ? (
                <>
                  <p className="rounded-2xl bg-white px-3.5 py-3 text-pen">Travesseiro com altura ajustável, para quem acorda com o pescoço duro. Tem três camadas que saem.</p>
                  <p className={`mt-1 text-soft transition-opacity ${tick >= 1 ? '' : 'opacity-0'}`}>Acabamento</p>
                  <div className={`grid gap-1.5 transition-opacity duration-500 ${tick >= 1 ? '' : 'opacity-0'}`}>
                    {FINISH.map((f, i) => (
                      <span key={f} className={`rounded-xl border px-3.5 py-2 ${i === 1 ? 'border-lilac bg-violet/35 font-bold' : 'border-white/15 text-soft'}`}>{f}</span>
                    ))}
                  </div>
                  <p className="mt-auto text-soft">{tick < 2 ? 'Lendo o que você contou' : tick < 6 ? `Seção ${tick - 1} de 4` : 'Página pronta'}</p>
                </>
              ) : (
                <div className="swap flex flex-1 flex-col gap-3">
                  <p className="max-w-[92%] self-end rounded-2xl bg-white px-3.5 py-3 text-pen">Troca a foto do topo por alguém dormindo de lado.</p>
                  <p className={`max-w-[92%] rounded-2xl bg-violet/35 px-3.5 py-3 transition-opacity duration-500 ${tick >= 8 ? '' : 'opacity-0'}`}>Pronto. Usei a foto da mulher de lado e mantive o texto legível por cima.</p>
                  <p className="mt-auto flex items-center justify-between rounded-xl border border-white/20 px-3.5 py-3 text-soft">
                    Peça uma mudança <SendHorizontal className="size-4" />
                  </p>
                </div>
              )}
            </div>
            <PageBuild tick={tick} />
          </div>
        </div>
      </div>
    </section>
  );
}
