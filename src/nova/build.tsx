import type { ReactNode } from 'react';
import { Check, LoaderCircle, SendHorizontal } from 'lucide-react';
import { CinemaPage } from './demos';
import { Film, media } from './film';
import { Fit, useLoop, wrap } from './kit';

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
  ['Aprove a ideia', 'Limpo, rico ou cinematográfico: a IA propõe as cenas antes de criar.', 1],
  ['Veja a página nascer', 'Texto, imagem e animação aparecem seção por seção.', 2],
  ['Peça o que quiser mudar', 'Continue a conversa ou clique no texto e escreva por cima.', 7],
] as const;
const MAKING = ['Lendo o que você contou', 'Lendo o que você contou', 'Criando a cena de abertura', 'Separando as camadas', 'Levando a cama para as nuvens', 'Fechando a oferta', 'Página pronta'];
const LAST = 9;

const Me = ({ children }: { children: ReactNode }) => <p className="swap max-w-[92%] self-end rounded-2xl bg-white px-3.5 py-3 text-pen">{children}</p>;
const Ai = ({ children }: { children: ReactNode }) => <div className="swap max-w-[94%] rounded-2xl bg-violet/35 px-3.5 py-3">{children}</div>;

export function Build() {
  // Os passos a mais seguram o resultado na tela antes de recomeçar.
  const [ref, step] = useLoop(LAST + 3, 1900, LAST);
  const tick = Math.min(step, LAST);
  const now = STEPS.reduce((acc, s, i) => (tick >= s[2] ? i : acc), 0);
  return (
    <section id="criacao" className="glow">
      <FilmHead film="dono" title="Você conversa. A página de cinema nasce na sua frente." sub="O caminho da Marina parece trabalho de uma produtora. É de uma pessoa só, no notebook, depois do expediente." />
      <div ref={ref} className={`${wrap} relative grid gap-10 pb-24 lg:-mt-16 lg:pb-32`}>
        <div role="img" aria-label="Demonstração: a pessoa pede uma página com cara de cinema, a IA propõe as cenas, monta a página seção por seção e depois troca o título a pedido." className="overflow-hidden rounded-3xl border border-white/15 bg-[#1f1339] shadow-[0_50px_100px_-30px_#05010f]">
          <div aria-hidden className="grid lg:grid-cols-[320px_minmax(0,1fr)]">
            <div className="flex h-[400px] flex-col gap-3 overflow-hidden p-4 text-[15px] leading-snug lg:h-auto lg:p-5">
              <p className="flex items-center gap-2.5 border-b border-white/10 pb-3.5 font-bold">
                <img src={media('marca.webp')} alt="" className="size-7 rounded-md" />
                Estúdio
              </p>
              {tick < 7 ? (
                <>
                  <Me>Quero uma página com cara de cinema para o meu travesseiro ajustável. Ele tem três camadas que saem.</Me>
                  {tick >= 1 && (
                    <Ai>
                      Pensei em quatro cenas:
                      <ul className="mt-2 grid gap-1.5">
                        {['Ele flutuando à noite', 'As camadas se abrindo', 'A cama sobre as nuvens', 'A oferta com 30 noites'].map((c, i) => (
                          <li key={c} className={`flex items-center gap-2 transition-opacity duration-500 ${tick >= i + 3 ? '' : 'opacity-60'}`}>
                            {tick >= i + 3 ? <Check className="size-4 text-lilac" /> : <i className="mx-[3px] size-2.5 rounded-full border border-white/60" />}
                            {c}
                          </li>
                        ))}
                      </ul>
                    </Ai>
                  )}
                </>
              ) : (
                <>
                  <Me>Ficou lindo! Deixa o título mais curto.</Me>
                  {tick >= 9 && <Ai>Pronto. Troquei por “Durma nas nuvens.” e mantive o resto.</Ai>}
                </>
              )}
              <p className="mt-auto flex items-center justify-between rounded-xl border border-white/20 px-3.5 py-3 text-soft">
                Peça uma mudança <SendHorizontal className="size-4" />
              </p>
            </div>
            <div className="relative">
              <Fit width={1280} height={738}>
                <CinemaPage live y={[0, 0, 0, 1, 2, 3, 0, 0, 0, 0][tick] ?? 0} headline={tick >= 8 ? 'Durma nas nuvens.' : undefined} />
              </Fit>
              <div className={`absolute inset-0 grid place-items-center bg-[#0d0720] transition-opacity duration-700 ${tick < 2 ? '' : 'pointer-events-none opacity-0'}`}>
                <LoaderCircle className="size-9 animate-spin text-lilac" />
              </div>
              <p className={`absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-night/85 px-4 py-2 text-[13px] font-medium transition-opacity duration-500 sm:bottom-5 sm:left-5 sm:text-[15px] ${tick < 7 ? '' : 'opacity-0'}`}>
                {tick < 6 ? <LoaderCircle className="size-4 animate-spin text-lilac" /> : <Check className="size-4 text-lilac" />}
                {MAKING[Math.min(tick, 6)]}
              </p>
            </div>
          </div>
        </div>
        <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className={`border-t-2 pt-4 transition-colors duration-500 ${i <= now ? 'border-lilac' : 'border-white/20'}`}>
              <h3 className="text-xl font-bold leading-snug">{t}</h3>
              <p className="mt-1.5 leading-relaxed text-soft">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
