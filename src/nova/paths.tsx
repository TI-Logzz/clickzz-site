import { useState } from 'react';
import { ANSWERS, PRODUCT, QUESTION } from './data';
import { media } from './film';
import { brl, Title, useLoop, wrap } from './kit';

/** O visitante responde e a página muda. Roda sozinho até alguém escolher. */
export function Paths() {
  const [mine, setMine] = useState<number | null>(null);
  const [ref, step] = useLoop(ANSWERS.length, 3200, 0, mine === null);
  const at = mine ?? step;
  const a = ANSWERS[at]!;
  return (
    <section id="respostas" className="glow-flip py-24 md:py-32">
      <div className={wrap}>
        <Title sub="O quiz guarda o que a pessoa contou e usa isso no resto do caminho. Responda como se fosse o visitante e veja a página se refazer.">
          Uma pergunta. Três páginas diferentes.
        </Title>
        <div ref={ref} className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.5fr)] lg:gap-10">
          <div>
            <p className="text-xl font-bold">{QUESTION}</p>
            <div role="group" aria-label={QUESTION} className="mt-4 grid grid-cols-3 gap-2.5 lg:grid-cols-1 lg:gap-3">
              {ANSWERS.map((x, i) => (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={i === at}
                  onClick={() => setMine(i)}
                  className={`flex cursor-pointer flex-col overflow-hidden rounded-2xl border-2 text-left transition-colors duration-300 lg:flex-row lg:items-center ${i === at ? 'border-lilac bg-white text-pen' : 'glass border-transparent hover:border-white/40'}`}
                >
                  <img src={media(`${x.id}.webp`)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover lg:h-28 lg:w-40" />
                  <span className="p-3 text-[15px] font-bold leading-tight sm:text-lg lg:px-5">{x.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl bg-white text-pen shadow-[0_50px_100px_-30px_#05010f]">
            <div aria-hidden className="flex h-11 items-center gap-3 border-b border-pen/10 bg-[#f3eefb] px-4 text-[13px] text-pensoft">
              <span className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <i key={i} className="size-2.5 rounded-full bg-pen/15" />
                ))}
              </span>
              <span className="truncate rounded-md bg-white px-3 py-1">lojabomsono.com.br/travesseiro</span>
            </div>
            <div key={a.id} className="swap grid md:min-h-[430px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" aria-live={mine === null ? 'off' : 'polite'}>
              <img src={media(`${a.id}.webp`)} alt={`Pessoa dormindo ${a.label.toLowerCase()} no travesseiro`} className="aspect-[16/10] h-full w-full object-cover md:order-2 md:aspect-auto" />
              <div className="flex min-h-[330px] flex-col p-6 md:p-9">
                <p className="font-bold text-[#6a22d8]">Para quem dorme {a.label.toLowerCase()}</p>
                <h3 className="mt-3 text-[1.75rem] font-extrabold leading-[1.1] md:text-[2.1rem]">{a.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-pensoft">{a.text}</p>
                <div className="mt-auto pt-6">
                  <p className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-pen/10 pt-4">
                    <span>
                      {PRODUCT.name}
                      <br />
                      <span className="text-[15px] text-pensoft">{a.fit}</span>
                    </span>
                    <b className="text-xl">{brl(PRODUCT.price, 2)}</b>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
