import { useRef } from 'react';
import { SCENES } from './data';
import { Film } from './film';
import { Title, useScene, wrap } from './kit';
import { Phone, Screen } from './phone';

/** As cenas ficam presas na tela e trocam com a rolagem. Só em telas largas. */
function Pinned() {
  const track = useRef<HTMLDivElement>(null);
  const at = useScene(track, SCENES.length);
  const go = (i: number) => {
    const el = track.current;
    if (el) scrollTo({ top: el.offsetTop + ((i + 0.3) / SCENES.length) * (el.offsetHeight - innerHeight), behavior: 'smooth' });
  };
  // A mesma cena de cinema serve ao quiz e à página: o vídeo não recomeça entre as duas.
  const films = [...new Set(SCENES.map((s) => s.film))];
  return (
    <div ref={track} className="relative hidden h-[520vh] lg:block">
      <div className="sticky top-0 isolate flex h-screen min-h-[640px] flex-col overflow-hidden">
        {films.map((f) => (
          <Film key={f} id={f} motion active={SCENES[at]!.film === f} className={`absolute inset-y-0 -left-[17%] right-0 -z-20 transition-opacity duration-1000 ${SCENES[at]!.film === f ? '' : 'opacity-0'}`} />
        ))}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#140b26f2_8%,#140b26b3_34%,transparent_58%),linear-gradient(to_top,#140b26e6,transparent_34%),radial-gradient(44%_60%_at_0%_100%,#8a4dff59,transparent)]" />
        <div className={`${wrap} relative grid flex-1 grid-cols-[minmax(0,30rem)_auto] items-center justify-between pt-16`}>
          <div className="grid">
            {SCENES.map((s, i) => (
              <div key={s.when} aria-hidden={i !== at} className={`col-start-1 row-start-1 self-center transition duration-500 ${i === at ? 'delay-200' : `opacity-0 ${i < at ? '-translate-y-5' : 'translate-y-5'}`}`}>
                <p className="flex items-baseline gap-4 text-lg">
                  <b className="tabular-nums text-lilac">{s.when}</b>
                  <span className="text-ink/80">{s.tool}</span>
                </p>
                <h3 className="mt-4 text-[2.7rem] font-bold leading-[1.06] xl:text-[3.2rem]">{s.title}</h3>
                <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-[#ded5ef]">{s.body}</p>
              </div>
            ))}
          </div>
          <div aria-hidden className="relative [zoom:.86] xl:[zoom:1] [@media(max-height:760px)]:[zoom:.84]">
            <Phone>
              {SCENES.map((s, i) => (
                <div key={s.when} className={`absolute inset-0 bg-white transition duration-500 ${i === at ? '' : i < at ? 'pointer-events-none opacity-0' : 'pointer-events-none translate-y-6 opacity-0'}`}>
                  <Screen id={s.screen} />
                </div>
              ))}
            </Phone>
          </div>
        </div>
        <div className={`${wrap} grid grid-cols-5 gap-3 pb-7`}>
          {SCENES.map((s, i) => (
            <button key={s.when} type="button" aria-current={i === at ? 'step' : undefined} onClick={() => go(i)} className="group min-h-11 cursor-pointer text-left">
              <i className={`block h-[3px] rounded-full transition-colors duration-500 ${i <= at ? 'bg-lilac' : 'bg-white/25'}`} />
              <span className={`mt-2.5 block text-[15px] font-medium ${i === at ? 'text-ink' : 'text-ink/65 group-hover:text-ink'}`}>{s.tool}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** No celular, uma cena embaixo da outra. */
function Stacked() {
  return (
    <ol className="grid gap-16 px-5 pb-24 md:px-8 lg:hidden">
      {SCENES.map((s) => (
        <li key={s.when} className="mx-auto w-full max-w-xl">
          <div className="relative isolate flex aspect-[4/5] max-h-[70svh] w-full flex-col justify-end overflow-hidden rounded-3xl p-6">
            <Film id={s.film} motion className="absolute inset-0 -z-20" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_38%,#140b26e6_82%,#140b26)]" />
            <p className="flex items-baseline gap-3">
              <b className="tabular-nums text-lilac">{s.when}</b>
              <span className="text-ink/85">{s.tool}</span>
            </p>
            <h3 className="mt-2 text-[1.75rem] font-bold leading-[1.1]">{s.title}</h3>
          </div>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-soft">{s.body}</p>
          {(s.screen === 'quiz' || s.screen === 'page' || s.screen === 'popup') && (
            <div aria-hidden className="mt-7 flex justify-center">
              <Phone>
                <Screen id={s.screen} />
              </Phone>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Journey() {
  return (
    <section id="caminho" className="bg-night">
      <div className="bg-[radial-gradient(50%_80%_at_0%_100%,#8a4dff52,transparent),radial-gradient(40%_70%_at_90%_60%,#dc4bff2e,transparent)]">
        <div className={`${wrap} pb-14 pt-24 md:pb-20 md:pt-32`}>
          <Title sub="Marina não consegue dormir. Aparece um anúncio de travesseiro no celular e ela toca nele. Acompanhe esse clique e veja onde cada parte da Clickzz entra em cena.">
            São 23h47. Siga este clique.
          </Title>
        </div>
      </div>
      <Pinned />
      <Stacked />
    </section>
  );
}
